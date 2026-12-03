import React, { useState } from 'react';
import {
  Trophy,
  Award,
  Sparkles,
  Zap,
  Code,
  CheckCircle2,
  Lock,
  ArrowRight,
  Target,
  Brain,
  ShieldCheck,
  Star
} from 'lucide-react';
import { UserProgress } from '../types';
import { evaluateBadges } from '../data/achievementsData';
import { AchievementBadgeCard } from './AchievementBadgeCard';

interface AchievementsArenaProps {
  progress: UserProgress;
  onNavigateTab: (tabId: string) => void;
  onSelectProgram?: (progId: number) => void;
}

export const AchievementsArena: React.FC<AchievementsArenaProps> = ({
  progress,
  onNavigateTab,
  onSelectProgram,
}) => {
  const [filter, setFilter] = useState<string>('ALL');

  const { evaluatedBadges, unlockedCount, totalXp, levelInfo } = evaluateBadges(progress);

  const filteredBadges = evaluatedBadges.filter(b => {
    if (filter === 'ALL') return true;
    if (filter === 'UNLOCKED') return b.isUnlocked;
    if (filter === 'LOCKED') return !b.isUnlocked;
    return b.badge.category === filter;
  });

  return (
    <div className="space-y-8">
      {/* Level & XP Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-700/50 rounded-3xl p-6 sm:p-8 text-white shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-400/40 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span>মাইলস্টোন ও সম্মাননা ব্যাজ</span>
              </span>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 rounded-full text-xs font-semibold">
                লেভেল {levelInfo.levelNumber}: {levelInfo.titleBn}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white">
              শিক্ষার্থী অর্জন ও রিওয়ার্ড সেন্টার
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              এইচএসসি ও আলিম প্রোগ্রামিং অনুশীলনের ধারাবাহিক অগ্রগতির স্বীকৃতি। প্রোগ্রাম সম্পন্ন করুন, কুইজে অংশ নিন এবং প্রতিটি ধাপে নতুন ব্যাজ ও সম্মাননা অর্জন করুন!
            </p>
          </div>

          {/* XP & Level Status Card */}
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl flex flex-col justify-center min-w-[260px] shadow-inner space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-semibold">বর্তমান অভিজ্ঞতা (XP):</span>
              <span className="text-lg font-black text-cyan-400 font-mono">
                {totalXp} XP
              </span>
            </div>

            {/* Level Progress Bar */}
            <div className="space-y-1">
              <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden border border-slate-700/60">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-700"
                  style={{ width: `${levelInfo.progressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>পরবর্তী লেভেল: {levelInfo.nextLevelXp} XP</span>
                <span>{levelInfo.progressPercent}%</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">মোট অর্জিত ব্যাজ:</span>
              <span className="font-bold text-amber-400 font-mono">
                {unlockedCount} / {evaluatedBadges.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex items-center gap-2 overflow-x-auto text-xs font-medium">
        {[
          { key: 'ALL', label: 'সকল ব্যাজ', count: evaluatedBadges.length },
          { key: 'UNLOCKED', label: 'অর্জিত ব্যাজ', count: unlockedCount },
          { key: 'LOCKED', label: 'চলমান অগ্রগতি', count: evaluatedBadges.length - unlockedCount },
          { key: 'coding', label: 'প্রোগ্রামিং (Coding)', count: evaluatedBadges.filter(b => b.badge.category === 'coding').length },
          { key: 'logic', label: 'অ্যালগরিদম ও লজিক', count: evaluatedBadges.filter(b => b.badge.category === 'logic').length },
          { key: 'quiz', label: 'কুইজ ও পরীক্ষা', count: evaluatedBadges.filter(b => b.badge.category === 'quiz').length },
          { key: 'explorer', label: 'অভিযান ও গবেষণা', count: evaluatedBadges.filter(b => b.badge.category === 'explorer').length },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-2 rounded-xl shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
              filter === tab.key
                ? 'bg-cyan-600 text-white font-bold shadow-md shadow-cyan-900/40'
                : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                filter === tab.key ? 'bg-cyan-700 text-white' : 'bg-slate-700 text-slate-400'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Grid of Badges */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBadges.map(badgeData => (
          <AchievementBadgeCard
            key={badgeData.badge.id}
            badgeData={badgeData}
            onActionClick={() => {
              if (badgeData.badge.category === 'coding') onNavigateTab('programs');
              else if (badgeData.badge.category === 'quiz') onNavigateTab('quiz');
              else if (badgeData.badge.id === 'flowchart_architect') onNavigateTab('flowchart_builder');
              else if (badgeData.badge.id === 'output_oracle') onNavigateTab('predict');
              else if (badgeData.badge.id === 'study_scholar') onNavigateTab('pdf');
            }}
          />
        ))}
      </div>

      {/* Fast Milestone Unlock Guides */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span>পরবর্তী ব্যাজগুলো দ্রুত অর্জনের সহজ টিপস:</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div
            onClick={() => onNavigateTab('programs')}
            className="p-4 bg-slate-950 border border-slate-800 hover:border-cyan-500 rounded-xl space-y-2 cursor-pointer transition-colors"
          >
            <span className="font-bold text-cyan-400 block">সি প্রোগ্রামিং মাস্টার হবেন কীভাবে?</span>
            <p className="text-slate-300 leading-relaxed">
              প্রতিদিন অন্তত ৩টি করে সি প্রোগ্রাম পড়ুন ও লাইন বাই লাইন ব্যাখ্যা পর্যালোচনা করুন। ২০টি প্রোগ্রাম শেষ করলেই গোল্ড মাস্টার ব্যাজ আনলক হবে!
            </p>
            <div className="flex items-center gap-1 text-cyan-400 font-bold pt-1">
              <span>প্রোগ্রাম পড়তে যান</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div
            onClick={() => onNavigateTab('quiz')}
            className="p-4 bg-slate-950 border border-slate-800 hover:border-emerald-500 rounded-xl space-y-2 cursor-pointer transition-colors"
          >
            <span className="font-bold text-emerald-400 block">কুইজ চ্যাম্পিয়ন ব্যাজ কীভাবে পাবেন?</span>
            <p className="text-slate-300 leading-relaxed">
              অনুশীলন মোডে প্রশ্নগুলো বুঝে সমাধান করার পর ১০ মিনিটের টাইমড বোর্ড মক টেস্টে ৮০%+ স্কোর তুলুন।
            </p>
            <div className="flex items-center gap-1 text-emerald-400 font-bold pt-1">
              <span>মক টেস্ট দিন</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div
            onClick={() => onNavigateTab('flowchart_builder')}
            className="p-4 bg-slate-950 border border-slate-800 hover:border-purple-500 rounded-xl space-y-2 cursor-pointer transition-colors"
          >
            <span className="font-bold text-purple-400 block">ফ্লোচার্ট নকশাকার ব্যাজ আনলক করুন</span>
            <p className="text-slate-300 leading-relaxed">
              ইন্টারেক্টিভ ল্যাবে যান, প্রতীক সাজিয়ে 'যাচাই করো' বাটনে ক্লিক করে সঠিক লজিক নিশ্চিত করুন।
            </p>
            <div className="flex items-center gap-1 text-purple-400 font-bold pt-1">
              <span>ল্যাবে যান</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
