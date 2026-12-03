import React from 'react';
import { Trophy, Sparkles, X, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { AchievementBadge } from '../types';

interface CelebrationModalProps {
  badge: AchievementBadge | null;
  onClose: () => void;
  onViewAllBadges: () => void;
}

export const AchievementCelebrationModal: React.FC<CelebrationModalProps> = ({
  badge,
  onClose,
  onViewAllBadges,
}) => {
  if (!badge) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="relative bg-gradient-to-b from-slate-900 via-slate-950 to-indigo-950 border-2 border-cyan-500/50 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center space-y-5 overflow-hidden">
        {/* Decorative radiant glow circles */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Celebratory Icon */}
        <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 via-blue-500 to-purple-500 rounded-3xl rotate-6 animate-pulse opacity-80" />
          <div className="relative w-22 h-22 bg-slate-950 rounded-[22px] flex flex-col items-center justify-center border border-cyan-400/50 shadow-inner">
            <Trophy className="w-10 h-10 text-amber-400 drop-shadow-[0_2px_8px_rgba(251,191,36,0.5)]" />
          </div>
        </div>

        {/* Congratulatory Text */}
        <div className="space-y-1.5">
          <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 border border-cyan-400/30">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>নতুন অর্জন আনলক! (New Milestone)</span>
          </span>
          <h3 className="text-2xl font-black text-white pt-1">{badge.titleBn}</h3>
          <p className="text-xs font-mono text-cyan-400 font-semibold">{badge.titleEn}</p>
        </div>

        {/* Description & XP Reward */}
        <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-2 text-xs">
          <p className="text-slate-200 leading-relaxed font-medium">
            {badge.descriptionBn}
          </p>
          <div className="pt-2 border-t border-slate-800 flex items-center justify-center gap-2">
            <span className="text-slate-400">অর্জিত অভিজ্ঞতা পয়েন্ট:</span>
            <span className="text-emerald-400 font-bold font-mono text-sm bg-emerald-950/80 px-2.5 py-0.5 rounded-lg border border-emerald-700/60">
              +{badge.xp} XP
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-2 pt-2">
          <button
            onClick={() => {
              onClose();
              onViewAllBadges();
            }}
            className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-900/40 transition-all cursor-pointer"
          >
            <Award className="w-4 h-4" />
            <span>সকল ব্যাজ দেখুন</span>
          </button>
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
          >
            পড়া চালিয়ে যান
          </button>
        </div>
      </div>
    </div>
  );
};
