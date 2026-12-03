import { AchievementBadge, UserProgress } from '../types';

export const ACHIEVEMENTS_LIST: AchievementBadge[] = [
  {
    id: 'prog_novice',
    titleBn: 'প্রোগ্রামিং নবীন',
    titleEn: 'Programming Novice',
    category: 'coding',
    icon: 'Code',
    descriptionBn: 'প্রথম সি প্রোগ্রাম পাঠ সম্পন্ন করে প্রোগ্রামিং যাত্রার শুভ সূচনা।',
    requirementBn: 'কমপক্ষে ১টি সি প্রোগ্রাম সম্পন্ন করো',
    xp: 50,
    tier: 'bronze',
    target: 1,
  },
  {
    id: 'code_explorer',
    titleBn: 'কোড অভিযাত্রী',
    titleEn: 'Code Explorer',
    category: 'coding',
    icon: 'Flame',
    descriptionBn: 'ধৈর্য্যের সাথে ৫টি ভিন্ন ভিন্ন সি প্রোগ্রামিং সমস্যার সমাধান আয়ত্ত করা।',
    requirementBn: '৫টি সি প্রোগ্রাম সম্পন্ন করো',
    xp: 120,
    tier: 'bronze',
    target: 5,
  },
  {
    id: 'syntax_specialist',
    titleBn: 'সিনট্যাক্স স্পেশালিস্ট',
    titleEn: 'Syntax Specialist',
    category: 'coding',
    icon: 'Zap',
    descriptionBn: '১০টি সি প্রোগ্রাম সম্পন্ন করে বিভিন্ন অপারেটর, ডেটা টাইপ ও কন্ডিশনের ওপর দক্ষতা অর্জন।',
    requirementBn: '১০টি সি প্রোগ্রাম সম্পন্ন করো',
    xp: 250,
    tier: 'silver',
    target: 10,
  },
  {
    id: 'c_master',
    titleBn: 'সি প্রোগ্রামিং মাস্টার',
    titleEn: 'C Programming Master',
    category: 'coding',
    icon: 'Award',
    descriptionBn: '২০টি বা তার বেশি প্রোগ্রাম অধ্যয়ন করে বোর্ড পরীক্ষার প্রায় সকল প্রোগ্রামিং সমস্যার জন্য নিজেকে প্রস্তুত করা।',
    requirementBn: '২০টি সি প্রোগ্রাম সম্পন্ন করো',
    xp: 500,
    tier: 'gold',
    target: 20,
  },
  {
    id: 'algo_master',
    titleBn: 'অ্যালগরিদম মাস্টার',
    titleEn: 'Algorithm Master',
    category: 'logic',
    icon: 'Brain',
    descriptionBn: 'ধাপে ধাপে সমস্যা সমাধানের নিখুঁত কৌশল ও অ্যালগরিদম নিয়মাবলী আত্মস্থ করা।',
    requirementBn: 'মডিউল ২ এর অ্যালগরিদম ও ৩টি প্রোগ্রাম অধ্যয়ন করো',
    xp: 150,
    tier: 'silver',
    target: 3,
  },
  {
    id: 'flowchart_architect',
    titleBn: 'ফ্লোচার্ট নকশাকার',
    titleEn: 'Flowchart Architect',
    category: 'visual',
    icon: 'Layers',
    descriptionBn: 'ইন্টারেক্টিভ বিল্ডারে নিজস্ব ফ্লোচার্ট সাজিয়ে সফলভাবে ভ্যালিডেট ও পরীক্ষা করা।',
    requirementBn: 'ফ্লোচার্ট বিল্ডারে ফ্লোচার্ট তৈরি বা ভ্যালিডেট করো',
    xp: 150,
    tier: 'silver',
    target: 1,
  },
  {
    id: 'output_oracle',
    titleBn: 'আউটপুট ভবিষ্যৎবক্তা',
    titleEn: 'Output Oracle',
    category: 'logic',
    icon: 'Target',
    descriptionBn: 'জটিল কোডের ড্রাই-রান করে সঠিক আউটপুট সফলভাবে পূর্বানুমান করা।',
    requirementBn: 'আউটপুট প্রেডিকশন ল্যাবে সঠিক অনুমান সম্পন্ন করো',
    xp: 180,
    tier: 'silver',
    target: 1,
  },
  {
    id: 'quiz_champion',
    titleBn: 'কুইজ চ্যাম্পিয়ন',
    titleEn: 'Quiz Champion',
    category: 'quiz',
    icon: 'Trophy',
    descriptionBn: 'আইসিটি অধ্যায় ৫ এর কুইজে ৮০% বা তার বেশি নম্বর অর্জন করে মেধার স্বাক্ষর রাখা।',
    requirementBn: 'কুইজে ৮০% বা তার বেশি স্কোর অর্জন করো',
    xp: 300,
    tier: 'gold',
    target: 80,
  },
  {
    id: 'board_exam_ready',
    titleBn: 'বোর্ড পরীক্ষার যোদ্ধা',
    titleEn: 'Board Exam Ready',
    category: 'quiz',
    icon: 'ShieldCheck',
    descriptionBn: '১০ মিনিটের পূর্ণাঙ্গ সময়সীমাবদ্ধ বোর্ড পরীক্ষা সিমুলেশন সফলভাবে সম্পন্ন করা।',
    requirementBn: '১টি টাইমড বোর্ড মক টেস্ট সাবমিট করো',
    xp: 250,
    tier: 'silver',
    target: 1,
  },
  {
    id: 'study_scholar',
    titleBn: 'স্টাডি গাইড স্কলার',
    titleEn: 'Study Guide Scholar',
    category: 'explorer',
    icon: 'FileCheck',
    descriptionBn: 'সম্পূর্ণ অধ্যায়ের নোটবুক ও রিভিশন শিট পিডিএফ আকারে সংরক্ষণ করা।',
    requirementBn: 'অধ্যায় ৫ এর PDF স্টাডি শিট ডাউনলোড বা প্রিন্ট করো',
    xp: 100,
    tier: 'bronze',
    target: 1,
  },
  {
    id: 'curious_mind',
    titleBn: 'অনুসন্ধিৎসু শিক্ষার্থী',
    titleEn: 'Curious Mind',
    category: 'explorer',
    icon: 'Bot',
    descriptionBn: 'কোনো অস্পষ্টতা এড়াতে বাংলা এআই আইসিটি শিক্ষকের শরণাপন্ন হওয়া।',
    requirementBn: 'এআই শিক্ষককে কোড বিশ্লেষণ বা কোনো প্রশ্ন জিজ্ঞাসা করো',
    xp: 100,
    tier: 'bronze',
    target: 1,
  },
  {
    id: 'smart_collector',
    titleBn: 'স্মার্ট সংগ্রাহক',
    titleEn: 'Smart Collector',
    category: 'explorer',
    icon: 'Bookmark',
    descriptionBn: 'গুরুত্বপূর্ণ প্রোগ্রামগুলোকে ভবিষ্যতে দ্রুত রিভিশনের জন্য বুকমার্ক তালিকায় রাখা।',
    requirementBn: 'কমপক্ষে ৩টি প্রোগ্রাম বুকমার্ক করো',
    xp: 80,
    tier: 'bronze',
    target: 3,
  },
];

export interface StudentLevelInfo {
  levelNumber: number;
  titleBn: string;
  currentXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

const LEVEL_THRESHOLDS = [
  { level: 1, title: 'প্রোগ্রামিং শিক্ষানবিশ (Novice)', xpRequired: 0 },
  { level: 2, title: 'কোডিং শিক্ষার্থী (Apprentice)', xpRequired: 150 },
  { level: 3, title: 'লজিক এক্সপ্লোরার (Explorer)', xpRequired: 350 },
  { level: 4, title: 'অ্যালগরিদম স্কলার (Scholar)', xpRequired: 650 },
  { level: 5, title: 'আইসিটি চ্যাম্পিয়ন (Champion)', xpRequired: 1100 },
  { level: 6, title: 'বোর্ড টপার মাস্টার (Grandmaster)', xpRequired: 1800 },
];

export function calculateStudentLevel(totalXp: number): StudentLevelInfo {
  let currentTier = LEVEL_THRESHOLDS[0];
  let nextTier = LEVEL_THRESHOLDS[1];

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (totalXp >= LEVEL_THRESHOLDS[i].xpRequired) {
      currentTier = LEVEL_THRESHOLDS[i];
      nextTier = LEVEL_THRESHOLDS[i + 1] || { level: currentTier.level + 1, title: 'সর্বোচ্চ স্তর', xpRequired: currentTier.xpRequired + 1000 };
    }
  }

  const range = nextTier.xpRequired - currentTier.xpRequired;
  const progressInLevel = Math.max(0, totalXp - currentTier.xpRequired);
  const progressPercent = Math.min(100, Math.round((progressInLevel / range) * 100));

  return {
    levelNumber: currentTier.level,
    titleBn: currentTier.title,
    currentXp: totalXp,
    nextLevelXp: nextTier.xpRequired,
    progressPercent,
  };
}

export interface EvaluatedBadge {
  badge: AchievementBadge;
  isUnlocked: boolean;
  currentProgress: number;
  target: number;
  progressPercent: number;
  unlockedAt?: number;
}

export function evaluateBadges(progress: UserProgress): {
  evaluatedBadges: EvaluatedBadge[];
  unlockedCount: number;
  totalXp: number;
  levelInfo: StudentLevelInfo;
  newBadgesToUnlock: string[];
} {
  const completedProgCount = progress.completedProgramIds.length;
  const bookmarkedCount = progress.bookmarkedProgramIds.length;
  const examSubmissions = progress.quizHistory.filter(q => q.mode === 'exam').length;
  const hasHighQuizScore = progress.quizHistory.some(q => q.percentage >= 80);
  const aiCount = progress.activityCounts.aiQueriesCount || 0;
  const flowchartCount = progress.activityCounts.flowchartBuiltCount || 0;
  const pdfCount = progress.activityCounts.pdfExportCount || 0;
  const outputPredCount = progress.activityCounts.outputPredictionsCorrect || 0;

  const newBadgesToUnlock: string[] = [];

  const evaluatedBadges: EvaluatedBadge[] = ACHIEVEMENTS_LIST.map(badge => {
    let current = 0;

    switch (badge.id) {
      case 'prog_novice':
        current = completedProgCount;
        break;
      case 'code_explorer':
        current = completedProgCount;
        break;
      case 'syntax_specialist':
        current = completedProgCount;
        break;
      case 'c_master':
        current = completedProgCount;
        break;
      case 'algo_master':
        current = Math.min(completedProgCount, 3);
        break;
      case 'flowchart_architect':
        current = flowchartCount;
        break;
      case 'output_oracle':
        current = outputPredCount;
        break;
      case 'quiz_champion':
        current = hasHighQuizScore ? 80 : Math.max(0, ...progress.quizHistory.map(q => q.percentage), 0);
        break;
      case 'board_exam_ready':
        current = examSubmissions;
        break;
      case 'study_scholar':
        current = pdfCount;
        break;
      case 'curious_mind':
        current = aiCount;
        break;
      case 'smart_collector':
        current = bookmarkedCount;
        break;
      default:
        current = 0;
        break;
    }

    const alreadyStored = progress.unlockedBadgeIds.includes(badge.id);
    const meetsCriteria = current >= badge.target;
    const isUnlocked = alreadyStored || meetsCriteria;

    if (meetsCriteria && !alreadyStored) {
      newBadgesToUnlock.push(badge.id);
    }

    const progressPercent = Math.min(100, Math.round((current / badge.target) * 100));

    return {
      badge,
      isUnlocked,
      currentProgress: current,
      target: badge.target,
      progressPercent,
      unlockedAt: progress.unlockedBadgeTimestamps[badge.id],
    };
  });

  const unlockedBadges = evaluatedBadges.filter(b => b.isUnlocked);
  const totalXp = unlockedBadges.reduce((sum, b) => sum + b.badge.xp, 0);
  const levelInfo = calculateStudentLevel(totalXp);

  return {
    evaluatedBadges,
    unlockedCount: unlockedBadges.length,
    totalXp,
    levelInfo,
    newBadgesToUnlock,
  };
}
