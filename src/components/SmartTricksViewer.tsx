import React from 'react';
import { Lightbulb, Zap, AlertTriangle, ArrowRight, CheckCircle2, Bookmark } from 'lucide-react';
import { SMART_EXAM_TRICKS } from '../data/smartTricksData';

export const SmartTricksViewer: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-orange-950 border border-amber-600/40 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <span className="px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-xs font-semibold uppercase tracking-wider">
              Section 6: Brain Hacks
            </span>
            <h2 className="text-2xl font-bold mt-1">স্মার্ট এক্সাম ট্রিকস ও প্রবলেম-সলভিং প্যাটার্নস</h2>
            <p className="text-amber-200/90 text-sm mt-0.5">
              বোর্ড পরীক্ষায় প্রশ্ন দেখা মাত্রই সঠিক সমাধানের ধরণ শনাক্ত করার সুপার প্যাটার্ন, নেমোনিক এবং ডিসিশন ট্রি।
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Tricks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SMART_EXAM_TRICKS.map(trick => (
          <div
            key={trick.id}
            className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-4 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 bg-amber-950/80 text-amber-400 border border-amber-800/60 rounded-lg text-xs font-semibold">
                  {trick.patternType}
                </span>
                <span className="text-xs text-slate-500 font-mono">Exam Pattern</span>
              </div>

              <h3 className="text-lg font-bold text-slate-100">{trick.titleBn}</h3>

              {/* Trigger */}
              <div className="bg-slate-950 border-l-2 border-amber-500 p-3 rounded-r-xl text-xs space-y-1">
                <span className="text-amber-400 font-bold block">কী দেখলে বুঝবেন (Trigger Condition):</span>
                <p className="text-slate-300">{trick.triggerCondition}</p>
              </div>

              {/* Approach & Code */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  তাৎক্ষণিক সমাধান পদ্ধতি:
                </span>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {trick.instantApproach}
                </p>

                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                  <pre className="p-3 text-xs font-mono text-cyan-300 overflow-x-auto">
                    <code>{trick.codeSnippet}</code>
                  </pre>
                </div>
              </div>

              {/* Decision Tree */}
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 space-y-2">
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider block">
                  ডিসিশন চেকলিস্ট (Decision Tree):
                </span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {trick.decisionTree.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mnemonic Banner */}
              <div className="bg-gradient-to-r from-amber-950/40 to-orange-950/40 border border-amber-700/40 p-3 rounded-xl flex items-center gap-2.5">
                <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-xs text-amber-200 font-bold">
                  মনে রাখার ছন্দ: {trick.mnemonicBn}
                </span>
              </div>
            </div>

            {/* Exam Warning Footer */}
            <div className="pt-3 border-t border-slate-800 flex items-start gap-2 text-xs text-red-300/90 bg-red-950/20 p-2.5 rounded-lg border border-red-900/30">
              <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-red-400">পরীক্ষার হলে সতর্কতা: </strong>
                {trick.examCaution}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
