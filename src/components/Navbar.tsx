import React from 'react';
import {
  BookOpen,
  Code,
  GitBranch,
  Play,
  Award,
  Zap,
  Download,
  HelpCircle,
  Sparkles,
  Layers,
  LayoutDashboard,
  FileText,
  Trophy
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  syllabusScope: 'Common' | 'HSC' | 'Alim' | 'ALL';
  onChangeSyllabusScope: (scope: 'Common' | 'HSC' | 'Alim' | 'ALL') => void;
  onOpenPdfGenerator: () => void;
  onOpenAiTutor: () => void;
  unlockedBadgeCount?: number;
  totalXp?: number;
  levelNumber?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  syllabusScope,
  onChangeSyllabusScope,
  onOpenPdfGenerator,
  onOpenAiTutor,
  unlockedBadgeCount = 1,
  totalXp = 50,
  levelNumber = 1,
}) => {
  const navTabs = [
    { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard },
    { id: 'achievements', label: 'অর্জন ও ব্যাজ', icon: Trophy, badgeCount: unlockedBadgeCount },
    { id: 'programs', label: '৩৬টি সি প্রোগ্রাম', icon: Code },
    { id: 'theory', label: 'তত্ত্ব (Module 1 & 4)', icon: BookOpen },
    { id: 'algorithms', label: 'অ্যালগরিদম (Module 2)', icon: FileText },
    { id: 'flowcharts', label: 'ফ্লোচার্ট (Module 3)', icon: GitBranch },
    { id: 'flowchart_builder', label: 'ফ্লোচার্ট বিল্ডার', icon: Layers },
    { id: 'predict', label: 'আউটপুট নির্ণয়', icon: Play },
    { id: 'tricks', label: 'স্মার্ট ট্রিকস', icon: Zap },
    { id: 'questions', label: 'প্রশ্নব্যাংক (CQ)', icon: HelpCircle },
    { id: 'quiz', label: 'কুইজ ও মক টেস্ট', icon: Award },
    { id: 'pdf', label: 'পিডিএফ গাইড', icon: Download },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 no-print">
      {/* Upper Brand Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Logo and Brand */}
        <div
          onClick={() => onSelectTab('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 p-0.5 shadow-lg shadow-cyan-900/30">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Code className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-black text-slate-100 tracking-tight">
                ICT PROGRAM MASTER
              </span>
              <span className="px-2 py-0.5 bg-cyan-950 text-cyan-400 border border-cyan-800/80 rounded-md text-[10px] font-bold">
                অধ্যায় ৫
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              HSC ও আলিম আইসিটি প্রোগ্রামিং ভাষা প্রস্তুতি
            </p>
          </div>
        </div>

        {/* Right Top Actions */}
        <div className="flex items-center gap-2.5">
          {/* Syllabus Switcher */}
          <div className="hidden md:flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs font-semibold">
            {(['ALL', 'HSC', 'Alim'] as const).map(scope => (
              <button
                key={scope}
                onClick={() => onChangeSyllabusScope(scope)}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  syllabusScope === scope
                    ? 'bg-cyan-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {scope === 'ALL' ? 'সাধারণ' : scope}
              </button>
            ))}
          </div>

          {/* Level & Achievements Pill */}
          <button
            onClick={() => onSelectTab('achievements')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-950/80 to-yellow-950/60 border border-amber-600/50 hover:border-amber-500 rounded-xl text-xs font-bold text-amber-300 transition-all cursor-pointer shadow-sm"
            title="আপনার অর্জন ও ব্যাজ দেখুন"
          >
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-mono">Lvl {levelNumber}</span>
            <span className="text-amber-500">•</span>
            <span className="font-mono text-[11px] text-amber-200">{totalXp} XP</span>
          </button>

          {/* AI Tutor Button */}
          <button
            onClick={onOpenAiTutor}
            className="px-3.5 py-1.5 bg-purple-950/80 hover:bg-purple-900 text-purple-300 border border-purple-800/60 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden sm:inline">বাংলা এআই শিক্ষক</span>
          </button>

          {/* PWA Install Button (hidden automatically when installed) */}
          <PWAInstallButton />

          {/* Prominent PDF button */}
          <button
            onClick={onOpenPdfGenerator}
            className="px-4 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-cyan-900/30 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Generate PDF</span>
          </button>
        </div>
      </div>

      {/* Lower Navigation Tabs (Horizontal Scrolling) */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-900 flex items-center gap-1 overflow-x-auto py-2 text-xs font-medium scrollbar-none">
        {navTabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl shrink-0 flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-800 text-cyan-400 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
