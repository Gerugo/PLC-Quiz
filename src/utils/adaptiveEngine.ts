import { SKILLS, SKILL_BY_ID } from '../data/skills';
import type {
  AdaptiveDeckResult,
  Question,
  SkillId,
  SkillMastery,
  UserProgress,
} from '../types/game';

/**
 * Evaluates live mastery (0..100%) per engineering competency based on question stats.
 */
export function computeSkillMastery(
  allQuestions: Question[],
  progress: UserProgress,
  filterModuleId?: string
): SkillMastery[] {
  const skillsToScore = filterModuleId
    ? SKILLS.filter((s) => s.moduleId === filterModuleId)
    : SKILLS;

  const questionsBySkill = new Map<SkillId, Question[]>();
  for (const q of allQuestions) {
    const arr = questionsBySkill.get(q.skillId) ?? [];
    arr.push(q);
    questionsBySkill.set(q.skillId, arr);
  }

  return skillsToScore.map((skill) => {
    const qs = questionsBySkill.get(skill.id) ?? [];
    let attempts = 0;
    let correct = 0;
    let weightedSum = 0;
    let weightedTotal = 0;

    for (const q of qs) {
      const stat = progress.questionStats[q.id];
      if (!stat || stat.attempts === 0) continue;
      attempts += stat.attempts;
      correct += stat.correct;

      // Blend historical accuracy with most recent outcome + streak for responsive adaptation
      const baseAcc = stat.correct / stat.attempts;
      const recentSignal = stat.lastCorrect ? 1 : 0;
      const streakBonus = Math.min(0.15, stat.consecutiveCorrect * 0.05);
      const qScore = Math.max(0, Math.min(1, baseAcc * 0.6 + recentSignal * 0.4 + streakBonus));
      const weight = Math.min(3, stat.attempts);
      weightedSum += qScore * weight;
      weightedTotal += weight;
    }

    if (attempts === 0) {
      return {
        skill,
        attempts: 0,
        correct: 0,
        masteryPct: -1,
        status: 'new',
      };
    }

    const masteryPct = Math.round((weightedSum / weightedTotal) * 100);
    const status: SkillMastery['status'] =
      masteryPct < 60 ? 'weak' : masteryPct < 85 ? 'developing' : 'mastered';

    return {
      skill,
      attempts,
      correct,
      masteryPct,
      status,
    };
  });
}

/**
 * Counts how many distinct questions in a module pool the student has already explored.
 */
export function countExploredQuestions(questions: Question[], progress: UserProgress): number {
  let explored = 0;
  for (const q of questions) {
    if ((progress.questionStats[q.id]?.attempts ?? 0) > 0) {
      explored++;
    }
  }
  return explored;
}

/**
 * Smart Adaptive Deck Builder:
 * - Minimizes repetition across consecutive runs (cooldown on recentQuestionIds)
 * - Prioritizes unseen questions so replaying a module brings fresh content
 * - Targets weak subtopics with BOTH fresh questions from those skills and spaced retries of missed concepts
 */
export function selectAdaptiveDeck(
  pool: Question[],
  progress: UserProgress,
  count: number,
  allQuestionsForSkills: Question[]
): AdaptiveDeckResult {
  if (pool.length <= count) {
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return {
      questions: shuffled,
      freshCount: shuffled.filter((q) => (progress.questionStats[q.id]?.attempts ?? 0) === 0).length,
      reinforceCount: 0,
      reviewCount: shuffled.filter((q) => (progress.questionStats[q.id]?.attempts ?? 0) > 0).length,
      targetedSkills: [],
    };
  }

  const skillMasteries = computeSkillMastery(allQuestionsForSkills, progress);
  const masteryBySkill = new Map<SkillId, SkillMastery>(
    skillMasteries.map((m) => [m.skill.id, m])
  );

  // Recent cooldown sets (last 10 questions asked get strong cooldown; last 22 get mild cooldown)
  const veryRecent = new Set(progress.recentQuestionIds.slice(-10));
  const somewhatRecent = new Set(progress.recentQuestionIds.slice(-22));
  const now = Date.now();

  const scored = pool.map((q) => {
    const stat = progress.questionStats[q.id];
    const sm = masteryBySkill.get(q.skillId);
    const isWeakSkill = sm?.status === 'weak';
    const isDevelopingSkill = sm?.status === 'developing';
    const isUnseen = !stat || stat.attempts === 0;

    let priority = 0;
    let bucket: 'fresh' | 'reinforce' | 'review' = 'review';

    if (isUnseen) {
      priority += 105;
      bucket = 'fresh';
      if (isWeakSkill) {
        // Best pedagogical move: test weak subtopic with a FRESH angle/question!
        priority += 48;
        bucket = 'reinforce';
      } else if (isDevelopingSkill) {
        priority += 18;
      }
    } else {
      const errorRate = stat.wrong / stat.attempts;
      const hoursSinceSeen = Math.max(0, (now - stat.lastSeenAt) / 3_600_000);
      const decayBoost = Math.min(28, hoursSinceSeen * 1.4);

      if (!stat.lastCorrect) {
        priority += 92 + errorRate * 25 + decayBoost;
        bucket = 'reinforce';
      } else if (isWeakSkill) {
        priority += 68 + errorRate * 20 + decayBoost;
        bucket = 'reinforce';
      } else if (stat.consecutiveCorrect >= 2) {
        // Mastered question: yield floor to unseen/weak items
        priority += 12 + decayBoost * 0.5;
        bucket = 'review';
      } else {
        priority += 42 + decayBoost;
        bucket = 'review';
      }
    }

    // Strong anti-repetition cooldown so repeating a topic feels genuinely new
    if (veryRecent.has(q.id)) {
      priority -= 140;
    } else if (somewhatRecent.has(q.id)) {
      priority -= 45;
    }

    // Controlled tie-breaking jitter so no two runs feel scripted
    priority += Math.random() * 18;

    return { q, priority, bucket, isWeakSkill };
  });

  scored.sort((a, b) => b.priority - a.priority);

  // Pick top `count` while capping exact same visualId repetition within one session (max 2)
  const picked: typeof scored = [];
  const visualCounts = new Map<string, number>();

  for (const item of scored) {
    if (picked.length >= count) break;
    const vid = item.q.type === 'visual-quiz' ? item.q.visualId : item.q.type === 'cabinet-hotspot' ? item.q.targetId : item.q.id;
    const currentVis = visualCounts.get(vid) ?? 0;
    if (currentVis >= 2 && scored.length - picked.length > count - picked.length) {
      continue;
    }
    picked.push(item);
    visualCounts.set(vid, currentVis + 1);
  }

  // Fallback fill if visual diversity cap skipped too many
  if (picked.length < count) {
    const pickedIds = new Set(picked.map((p) => p.q.id));
    for (const item of scored) {
      if (picked.length >= count) break;
      if (!pickedIds.has(item.q.id)) {
        picked.push(item);
      }
    }
  }

  // Shuffle final presentation order slightly so easy/hard & mechanics interleave nicely
  const finalOrdered = [...picked].sort(() => Math.random() - 0.5);

  const targetedSkillSet = new Set<string>();
  let freshCount = 0;
  let reinforceCount = 0;
  let reviewCount = 0;

  for (const item of finalOrdered) {
    if (item.bucket === 'fresh') freshCount++;
    else if (item.bucket === 'reinforce') {
      reinforceCount++;
      targetedSkillSet.add(SKILL_BY_ID[item.q.skillId].shortLabel);
    } else {
      reviewCount++;
    }
  }

  return {
    questions: finalOrdered.map((p) => p.q),
    freshCount,
    reinforceCount,
    reviewCount,
    targetedSkills: Array.from(targetedSkillSet),
  };
}

/**
 * Cross-module Smart Workout ("Educación Inteligente"):
 * Automatically focuses on the user's lowest-mastery skills across the entire curriculum.
 */
export function selectSmartWorkoutDeck(
  allQuestions: Question[],
  progress: UserProgress,
  count = 10
): AdaptiveDeckResult {
  const masteries = computeSkillMastery(allQuestions, progress);
  const weakSkillIds = new Set(
    masteries
      .filter((m) => m.status === 'weak' || m.status === 'developing')
      .sort((a, b) => a.masteryPct - b.masteryPct)
      .slice(0, 4)
      .map((m) => m.skill.id)
  );

  // If user has weak/developing skills, focus primarily on those pools; otherwise blend unseen skills
  const prioritizedPool =
    weakSkillIds.size > 0
      ? allQuestions.filter((q) => weakSkillIds.has(q.skillId))
      : allQuestions;

  const workingPool = prioritizedPool.length >= count ? prioritizedPool : allQuestions;
  return selectAdaptiveDeck(workingPool, progress, count, allQuestions);
}
