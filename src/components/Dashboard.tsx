import React from 'react';
import {
  BookOpen,
  Code,
  GitBranch,
  Play,
  Award,
  Zap,
  Download,
  CheckCircle2,
  Bookmark,
  Sparkles,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Layers,
  Trophy
} from 'lucide-react';
import { UserProgress } from '../types';
import { PROGRAMS_LIBRARY } from '../data/programsData';
import { SYLLABUS_TOPICS } from '../data/syllabus';
import { evaluateBadges } from '../data/achievementsData';

interface DashboardProps {
  progress: UserProgress;
  onNavigateTab: (tabId: string) => void;
  onSelectProgram: (id: number) => void;
  onOpenPdfGenerator: () => void;
  onOpenAiTutor: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  onNavigateTab,
  onSelectProgram,
  onOpenPdfGenerator,
  onOpenAiTutor,
}) => {
  const totalPrograms = PROGRAMS_LIBRARY.length;
  const completedCount = progress.completedProgramIds.length;
  const completionPercent = Math.min(100, Math.round((completedCount / totalPrograms) * 100));

  const bookmarkedPrograms = PROGRAMS_LIBRARY.filter(p =>
    progress.bookmarkedProgramIds.includes(p.id)
  );

  return (
    <div className="space-y-8">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/40 rounded-3xl p-6 md:p-8 text-white shadow-2xl">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 rounded-full text-xs font-semibold uppercase tracking-wider">
                NCTB Chapter 5 Master
              </span>
              <span className="px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-400/30 rounded-full text-xs font-semibold">
                HSC ও আলিম ২০২৪-২০২৬
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              আইসিটি প্রোগ্রামিং ভাষা প্রস্তুতি মঞ্চ
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              অ্যালগরিদম, ফ্লোচার্ট, ৩৬টি আদর্শ সি প্রোগ্রাম, লাইন-বাই-লাইন বাংলা ব্যাখ্যা ও আউটপুট প্রিডিকশনের পূর্ণাঙ্গ ডিজিটাল টিউটর।
            </p>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-3 pt-2 flex-wrap">
              <button
                onClick={onOpenPdfGenerator}
                className="px-5 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-950/50 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>অধ্যায় ৫ সম্পূর্ণ PDF ডাউনলোড</span>
              </button>

              <button
                onClick={() => onNavigateTab('programs')}
                className="px-5 py-3 bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Code className="w-4 h-4 text-cyan-400" />
                <span>৩৬টি সি প্রোগ্রাম পড়ুন</span>
              </button>

              <button
                onClick={onOpenAiTutor}
                className="px-4 py-3 bg-purple-900/50 hover:bg-purple-800 text-purple-200 border border-purple-700/50 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>বাংলা এআই শিক্ষক</span>
              </button>
            </div>
          </div>

          {/* Progress Ring / Stats Card */}
          <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl flex flex-col items-center justify-center shrink-0 min-w-[220px] text-center shadow-inner">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#1e293b"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#06b6d4"
                  strokeWidth="8"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * completionPercent) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-black text-cyan-400 font-mono">
                  {completionPercent}%
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">সম্পন্ন</span>
              </div>
            </div>

            <span className="text-xs font-semibold text-slate-200 mt-3">
              {completedCount} / {totalPrograms} টি প্রোগ্রাম পড়া হয়েছে
            </span>
            <span className="text-[11px] text-slate-400 mt-0.5">
              অধ্যায় ৫ প্রস্তুতি অগ্রগতি
            </span>
          </div>
        </div>
      </div>

      {/* Feature Navigation Cards (Grid) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { id: 'theory', label: 'মৌলিক তত্ত্ব', icon: BookOpen, color: 'text-blue-400', bg: 'bg-blue-950/50 border-blue-900/40' },
          { id: 'algorithms', label: 'অ্যালগরিদম', icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-950/50 border-emerald-900/40' },
          { id: 'flowcharts', label: 'ফ্লোচার্ট', icon: GitBranch, color: 'text-teal-400', bg: 'bg-teal-950/50 border-teal-900/40' },
          { id: 'flowchart_builder', label: 'ফ্লোচার্ট বিল্ডার', icon: Layers, color: 'text-cyan-400', bg: 'bg-cyan-950/50 border-cyan-900/40' },
          { id: 'predict', label: 'আউটপুট নির্ণয়', icon: Play, color: 'text-purple-400', bg: 'bg-purple-950/50 border-purple-900/40' },
          { id: 'tricks', label: 'স্মার্ট ট্রিকস', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-950/50 border-amber-900/40' },
          { id: 'achievements', label: 'সম্মাননা ব্যাজ', icon: Trophy, color: 'text-yellow-400', bg: 'bg-yellow-950/50 border-yellow-800/40' },
        ].map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigateTab(item.id)}
              className={`p-4 rounded-2xl border text-center flex flex-col items-center justify-center gap-2 hover:scale-[1.02] transition-all cursor-pointer ${item.bg}`}
            >
              <Icon className={`w-5 h-5 ${item.color}`} />
              <span className="text-xs font-bold text-slate-200">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Milestone & Achievement Badges Showcase */}
      {(() => {
        const { evaluatedBadges, unlockedCount, totalXp, levelInfo } = evaluateBadges(progress);
        const topBadges = evaluatedBadges.slice(0, 4);

        return (
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-800/40 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center text-yellow-400">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 text-base">মাইলস্টোন ও সম্মাননা ব্যাজ</h3>
                  <p className="text-xs text-slate-400">
                    লেভেল {levelInfo.levelNumber}: {levelInfo.titleBn} ({totalXp} XP)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-amber-300 font-mono font-bold bg-amber-950/80 px-2.5 py-1 rounded-lg border border-amber-800/60">
                  {unlockedCount} / {evaluatedBadges.length} ব্যাজ অর্জিত
                </span>
                <button
                  onClick={() => onNavigateTab('achievements')}
                  className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>সকল ব্যাজ দেখুন</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Badges Mini Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {topBadges.map(item => (
                <div
                  key={item.badge.id}
                  onClick={() => onNavigateTab('achievements')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    item.isUnlocked
                      ? 'bg-slate-950 border-amber-500/50 shadow-md ring-1 ring-amber-500/20'
                      : 'bg-slate-950/60 border-slate-800/80 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-lg">
                      {item.badge.icon === 'Code' ? '💻' : item.badge.icon === 'Flame' ? '🔥' : item.badge.icon === 'Brain' ? '🧠' : '🏆'}
                    </span>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold">+{item.badge.xp} XP</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-200 truncate">{item.badge.titleBn}</h4>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                    <span>{item.isUnlocked ? 'আনলকড ✓' : 'লকড'}</span>
                    <span className="font-mono">{item.currentProgress}/{item.target}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* 2-Column Section: Important Programs Checklist + Bookmarks & Quiz Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Important Programs Checklist */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 className="font-bold text-slate-100 text-base">গুরুত্বপূর্ণ সি প্রোগ্রাম চেকলিস্ট</h3>
              <p className="text-xs text-slate-400">পরীক্ষার সবচেয়ে বেশি আসা প্রোগ্রামসমূহের তালিকা</p>
            </div>
            <button
              onClick={() => onNavigateTab('programs')}
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>সকল ৩৬টি দেখুন</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {PROGRAMS_LIBRARY.slice(0, 8).map(prog => {
              const isDone = progress.completedProgramIds.includes(prog.id);
              return (
                <div
                  key={prog.id}
                  onClick={() => onSelectProgram(prog.id)}
                  className="p-3 bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-md bg-slate-800 text-slate-300 text-xs font-bold flex items-center justify-center font-mono">
                      {prog.num}
                    </span>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-200">{prog.titleBn}</h4>
                      <span className="text-[10px] text-cyan-400 font-mono">{prog.category}</span>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1 ${
                      isDone
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{isDone ? 'পড়া হয়েছে' : 'বাকি আছে'}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Bookmarked Items & Quick Quiz Diagnosis */}
        <div className="lg:col-span-5 space-y-6">
          {/* Bookmarked Programs */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-amber-400" />
                <h3 className="font-bold text-slate-100 text-sm">সংরক্ষিত ও বুকমার্ক করা প্রোগ্রাম ({bookmarkedPrograms.length})</h3>
              </div>
            </div>

            {bookmarkedPrograms.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">
                কোনো প্রোগ্রাম এখনও বুকমার্ক করা হয়নি। গুরুত্বপূর্ণ প্রোগ্রামগুলোকে বুকমার্ক করে রাখুন।
              </p>
            ) : (
              <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1">
                {bookmarkedPrograms.map(p => (
                  <div
                    key={p.id}
                    onClick={() => onSelectProgram(p.id)}
                    className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between hover:border-slate-700 transition-colors cursor-pointer text-xs"
                  >
                    <span className="text-slate-200 font-medium truncate">{p.titleBn}</span>
                    <span className="text-cyan-400 font-mono text-[10px] shrink-0 font-bold ml-2">পড়ুন</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Mock Test Callout */}
          <div className="bg-gradient-to-r from-emerald-950/60 to-slate-900 border border-emerald-800/40 rounded-2xl p-5 space-y-3 shadow-lg">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>বোর্ড পরীক্ষার প্রস্তুতি যাচাই</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              ১০ মিনিটের বোর্ড স্ট্যান্ডার্ড এমসিকিউ মক টেস্ট দিন এবং তাৎক্ষণিক ফলাফল ও দুর্বল বিষয়ের গাইডলাইন পান।
            </p>
            <button
              onClick={() => onNavigateTab('quiz')}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>মক টেস্ট শুরু করুন</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
