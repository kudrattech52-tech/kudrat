import React from 'react';
import {
  Code,
  Flame,
  Zap,
  Award,
  Brain,
  Layers,
  Target,
  Trophy,
  ShieldCheck,
  FileCheck,
  Bot,
  Bookmark,
  Lock,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { EvaluatedBadge } from '../data/achievementsData';

interface BadgeCardProps {
  badgeData: EvaluatedBadge;
  onActionClick?: (badgeId: string) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Code,
  Flame,
  Zap,
  Award,
  Brain,
  Layers,
  Target,
  Trophy,
  ShieldCheck,
  FileCheck,
  Bot,
  Bookmark,
};

const TIER_COLORS = {
  bronze: {
    badgeBg: 'bg-amber-950/40 border-amber-700/60 text-amber-300',
    iconBg: 'bg-gradient-to-tr from-amber-800 to-amber-600 text-amber-100',
    ring: 'ring-amber-600/30',
    xpBg: 'bg-amber-950 text-amber-300 border-amber-800',
  },
  silver: {
    badgeBg: 'bg-slate-900 border-slate-600 text-slate-200',
    iconBg: 'bg-gradient-to-tr from-slate-400 to-cyan-500 text-slate-950',
    ring: 'ring-cyan-400/30',
    xpBg: 'bg-slate-800 text-cyan-300 border-slate-700',
  },
  gold: {
    badgeBg: 'bg-yellow-950/40 border-yellow-500/60 text-yellow-200',
    iconBg: 'bg-gradient-to-tr from-yellow-500 to-amber-500 text-slate-950',
    ring: 'ring-yellow-400/40',
    xpBg: 'bg-yellow-950 text-yellow-300 border-yellow-700',
  },
  platinum: {
    badgeBg: 'bg-indigo-950/50 border-purple-500/60 text-purple-200',
    iconBg: 'bg-gradient-to-tr from-purple-500 to-indigo-500 text-white',
    ring: 'ring-purple-400/40',
    xpBg: 'bg-purple-950 text-purple-300 border-purple-700',
  },
};

export const AchievementBadgeCard: React.FC<BadgeCardProps> = ({ badgeData, onActionClick }) => {
  const { badge, isUnlocked, currentProgress, target, progressPercent, unlockedAt } = badgeData;
  const IconComponent = ICON_MAP[badge.icon] || Award;
  const tierStyle = TIER_COLORS[badge.tier] || TIER_COLORS.bronze;

  return (
    <div
      className={`relative rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl ${
        isUnlocked
          ? `bg-slate-900/90 ${tierStyle.badgeBg} hover:scale-[1.02] ring-1 ${tierStyle.ring}`
          : 'bg-slate-950/60 border-slate-800/80 opacity-75 hover:opacity-100'
      }`}
    >
      {/* Background ambient glow for unlocked badge */}
      {isUnlocked && (
        <div className="absolute -right-8 -top-8 w-28 h-28 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
      )}

      {/* Top Header: Icon + XP Pill */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="relative">
            <div
              className={`w-13 h-13 rounded-2xl flex items-center justify-center shadow-lg transition-transform ${
                isUnlocked
                  ? `${tierStyle.iconBg} shadow-cyan-950/50`
                  : 'bg-slate-800 text-slate-500 border border-slate-700'
              }`}
            >
              {isUnlocked ? (
                <IconComponent className="w-7 h-7" />
              ) : (
                <Lock className="w-6 h-6 text-slate-500" />
              )}
            </div>

            {isUnlocked && (
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center ring-2 ring-slate-900">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            )}
          </div>

          <div className="flex flex-col items-end gap-1">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold font-mono border ${tierStyle.xpBg}`}
            >
              +{badge.xp} XP
            </span>
            <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500">
              {badge.tier} Tier
            </span>
          </div>
        </div>

        {/* Title and descriptions */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <h4 className="text-base font-bold text-slate-100">{badge.titleBn}</h4>
          </div>
          <p className="text-xs font-mono text-cyan-400 font-medium">{badge.titleEn}</p>
          <p className="text-xs text-slate-300 leading-relaxed pt-1">{badge.descriptionBn}</p>
        </div>
      </div>

      {/* Bottom Section: Progress bar or Unlocked date */}
      <div className="mt-4 pt-3.5 border-t border-slate-800/80 space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-slate-400 font-medium">
            {isUnlocked ? 'অর্জন সম্পন্ন' : badge.requirementBn}
          </span>
          <span className="font-mono font-bold text-slate-200">
            {currentProgress} / {target}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700/50">
          <div
            className={`h-full transition-all duration-700 rounded-full ${
              isUnlocked
                ? 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                : 'bg-gradient-to-r from-cyan-600 to-blue-600'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {isUnlocked && unlockedAt && (
          <div className="flex items-center justify-between pt-1 text-[10px] text-slate-500">
            <span>আনলক করা হয়েছে</span>
            <span>{new Date(unlockedAt).toLocaleDateString('bn-BD')}</span>
          </div>
        )}
      </div>
    </div>
  );
};
