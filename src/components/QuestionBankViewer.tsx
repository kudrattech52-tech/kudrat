import React, { useState } from 'react';
import { HelpCircle, Filter, CheckCircle2, AlertTriangle, Lightbulb, Sparkles, BookOpen } from 'lucide-react';
import { QUESTION_BANK } from '../data/questionBankData';

export const QuestionBankViewer: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('ALL');

  const filteredQuestions = QUESTION_BANK.filter(q => {
    return selectedType === 'ALL' || q.type === selectedType;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-700/40 rounded-2xl p-6 text-white shadow-xl space-y-3">
        <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider">
          Section 5: Examination Question Bank
        </span>
        <h2 className="text-2xl font-bold">বোর্ড সৃজনশীল ও প্রশ্নব্যাংক (CQ & Questions)</h2>
        <p className="text-indigo-200 text-sm">
          অফিসিয়াল এইচএসসি ও আলিম বোর্ডের নমুনা ও বিগত বছরের প্রশ্ন, ক-খ-গ-ঘ নম্বর বণ্টন, পূর্ণাঙ্গ সমাধান ও কমন ট্র্যাপ বিশ্লেষণ।
        </p>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 pt-3 border-t border-indigo-800/40 overflow-x-auto text-xs">
          {[
            { key: 'ALL', label: 'সকল প্রশ্ন' },
            { key: 'CQ', label: 'সৃজনশীল প্রশ্ন (CQ ক,খ,গ,ঘ)' },
            { key: 'Debugging', label: 'ত্রুটি সংশোধন (Debugging)' },
            { key: 'Short', label: 'অনুধাবনমূলক (ক ও খ)' },
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setSelectedType(f.key)}
              className={`px-3.5 py-2 rounded-xl font-semibold shrink-0 transition-colors cursor-pointer ${
                selectedType === f.key
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {filteredQuestions.map(q => (
          <div
            key={q.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5"
          >
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-2.5 py-1 bg-indigo-950 text-indigo-300 border border-indigo-800 rounded-lg text-xs font-bold">
                  {q.type === 'CQ' ? 'সৃজনশীল প্রশ্ন (১০ নম্বর)' : q.type}
                </span>
                {q.boardReference && (
                  <span className="text-xs text-amber-400 bg-amber-950/40 border border-amber-800/40 px-2.5 py-0.5 rounded-md font-semibold">
                    {q.boardReference}
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-400 font-medium">
                সিলেবাস: {q.syllabus} | পূর্ণমান: {q.marks || 10}
              </span>
            </div>

            {/* Question Title */}
            <h3 className="text-lg font-bold text-slate-100">{q.titleBn}</h3>

            {/* Stem if CQ */}
            {q.stem && (
              <div className="bg-slate-950 border-l-4 border-indigo-500 p-4 rounded-r-xl">
                <pre className="text-xs text-slate-200 font-sans whitespace-pre-wrap leading-relaxed">
                  {q.stem}
                </pre>
              </div>
            )}

            {/* Question Text if not CQ */}
            {q.questionText && (
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
                <pre className="text-xs text-slate-200 font-sans whitespace-pre-wrap leading-relaxed">
                  {q.questionText}
                </pre>
              </div>
            )}

            {/* Subquestions if CQ (ক, খ, গ, ঘ) */}
            {q.subQuestions && (
              <div className="space-y-4 pt-2">
                {q.subQuestions.map(sub => (
                  <div
                    key={sub.part}
                    className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800/60">
                        {sub.part} নং প্রশ্ন (মান: {sub.marks})
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {sub.part === 'ক' ? 'জ্ঞানমূলক' : sub.part === 'খ' ? 'অনুধাবনমূলক' : sub.part === 'গ' ? 'প্রয়োগমূলক' : 'উচ্চতর দক্ষতা'}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-slate-100">{sub.question}</p>

                    <div className="bg-slate-900 border border-slate-800/80 rounded-lg p-3 space-y-1">
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                        আদর্শ উত্তর:
                      </span>
                      <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-line font-mono">
                        {sub.solution}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Solution if not CQ */}
            {!q.subQuestions && q.solution && (
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                  সঠিক সমাধান ও বিশ্লেষণ:
                </span>
                <pre className="text-xs text-slate-300 whitespace-pre-line leading-relaxed font-sans">
                  {q.solution}
                </pre>
              </div>
            )}

            {/* Strategy, Common Traps, and Similar Practice */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-slate-800 text-xs">
              <div className="bg-blue-950/20 border border-blue-900/40 p-3 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-blue-400 font-bold">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>সমাধানের স্ট্র্যাটেজি:</span>
                </div>
                <p className="text-blue-200/90 leading-relaxed">{q.solvingStrategy}</p>
              </div>

              <div className="bg-red-950/20 border border-red-900/40 p-3 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-red-400 font-bold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>কমন ফাঁদ / ট্র্যাপ:</span>
                </div>
                <p className="text-red-200/90 leading-relaxed">{q.commonTraps}</p>
              </div>

              <div className="bg-emerald-950/20 border border-emerald-900/40 p-3 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>অনুরূপ অনুশীলনী:</span>
                </div>
                <p className="text-emerald-200/90 leading-relaxed">{q.similarPractice}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
