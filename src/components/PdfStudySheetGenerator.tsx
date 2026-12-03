import React, { useState } from 'react';
import { Download, Printer, CheckCircle2, FileText, Sparkles, BookOpen, Layers, Code, ArrowRight } from 'lucide-react';
import { SYLLABUS_INFO, SYLLABUS_TOPICS } from '../data/syllabus';
import { ALGORITHM_CORE_RULES, ALGORITHMS_LIST } from '../data/algorithmsData';
import { FLOWCHART_SYMBOLS_GUIDE, FLOWCHARTS_DATA } from '../data/flowchartsData';
import { THEORY_MODULES } from '../data/theoryModules';
import { PROGRAMS_LIBRARY } from '../data/programsData';
import { SMART_EXAM_TRICKS } from '../data/smartTricksData';
import { QUESTION_BANK } from '../data/questionBankData';
import { OUTPUT_PREDICTIONS } from '../data/outputPredictionData';

interface PdfGeneratorProps {
  onBackToApp?: () => void;
  onPdfExported?: () => void;
}

export type ExportScope = 'COMPLETE' | 'ALGOS_FLOWCHARTS' | 'PROGRAMS_ONLY' | 'REVISION_ONLY' | 'QUESTIONS_ONLY';

export const PdfStudySheetGenerator: React.FC<PdfGeneratorProps> = ({ onBackToApp, onPdfExported }) => {
  const [scope, setScope] = useState<ExportScope>('COMPLETE');
  const [viewMode, setViewMode] = useState<'preview' | 'setup'>('setup');

  const handlePrint = () => {
    if (onPdfExported) {
      onPdfExported();
    }
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Configuration & Action Bar (Hidden during print) */}
      <div className="no-print bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-700/40 rounded-2xl p-6 text-white shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-semibold uppercase tracking-wider">
              Section 10: Official PDF Generator
            </span>
            <h2 className="text-2xl font-bold mt-2">প্রফেশনাল অধ্যায় ৫ স্টাডি শিট ও পূর্ণাঙ্গ নোট জেনারেটর</h2>
            <p className="text-cyan-100 text-sm mt-0.5">
              এইচএসসি ও আলিম পরীক্ষার জন্য রঙিন কভার পেজ, সূচিপত্র, অ্যালগরিদম, ফ্লোচার্ট, ৩৬টি সি প্রোগ্রাম, ড্রাই-রান ও প্রশ্নব্যাংক সংবলিত A4 হ্যান্ডআউট।
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-cyan-900/40 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>পিডিএফ ডাউনলোড / প্রিন্ট করুন (Save as PDF)</span>
            </button>
          </div>
        </div>

        {/* Scope Selector */}
        <div className="pt-3 border-t border-blue-800/50 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-slate-400 font-semibold shrink-0">ডাউনলোড প্যাকেজ:</span>
          {[
            { key: 'COMPLETE', label: 'সম্পূর্ণ অধ্যায় ৫ গাইড (Full Chapter Guide)' },
            { key: 'ALGOS_FLOWCHARTS', label: 'অ্যালগরিদম ও ফ্লোচার্ট শুধুমাত্র' },
            { key: 'PROGRAMS_ONLY', label: '৩৬টি সি প্রোগ্রাম ও অ্যানোটেশন' },
            { key: 'REVISION_ONLY', label: 'লাস্ট-মিনিট রিভিশন শিট ও ট্রিকস' },
            { key: 'QUESTIONS_ONLY', label: 'বোর্ড সৃজনশীল ও প্রশ্নব্যাংক' },
          ].map(opt => (
            <button
              key={opt.key}
              onClick={() => setScope(opt.key as ExportScope)}
              className={`px-3.5 py-1.5 rounded-lg font-medium shrink-0 transition-colors cursor-pointer ${
                scope === opt.key
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <span>* ব্রাউজারের প্রিন্ট ডায়ালগ থেকে "Save as PDF" নির্বাচন করুন। ফন্ট ও লেআউট মোবাইল ও কম্পিউটারে ১০০% সামঞ্জস্যপূর্ণ।</span>
          <span className="text-cyan-400 font-semibold">A4 ফরম্যাট | ইউনিকোড বাংলা সমর্থিত</span>
        </div>
      </div>

      {/* Printable Sheet View: High-fidelity document representation */}
      <div className="bg-white text-slate-900 p-8 md:p-12 rounded-2xl shadow-2xl max-w-4xl mx-auto border border-slate-200 font-bengali">
        
        {/* 1. COVER PAGE (Included in COMPLETE) */}
        {(scope === 'COMPLETE' || scope === 'REVISION_ONLY') && (
          <div className="text-center py-12 px-6 border-b-4 border-cyan-600 mb-12 space-y-6 print-page-break">
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-900 font-bold rounded-full text-xs uppercase tracking-widest mb-2">
              NCTB জাতীয় শিক্ষাক্রম | একাদশ-দ্বাদশ শ্রেণি ও আলিম
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              ICT Programming Master
            </h1>
            <p className="text-xl md:text-2xl font-bold text-cyan-700">
              অধ্যায় ৫: প্রোগ্রামিং ভাষা (Programming Language)
            </p>
            <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              বোর্ড পরীক্ষায় এ প্লাস (A+) প্রাপ্তির জন্য সম্পূর্ণ সিলেবাসের অ্যালগরিদম, ফ্লোচার্ট, ৩৬টি আদর্শ সি প্রোগ্রাম, লাইন-বাই-লাইন বাংলা ব্যাখ্যা ও ড্রাই-রান টেবিল সম্বলিত পূর্ণাঙ্গ স্টাডি ম্যানুয়াল।
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto pt-6 text-left text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="text-slate-500 block text-[10px]">লক্ষ্যমাত্রা:</span>
                <span className="font-bold text-slate-800">HSC ও আলিম ২০২৪-২৬</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="text-slate-500 block text-[10px]">অধ্যায়:</span>
                <span className="font-bold text-slate-800">পঞ্চম অধ্যায়</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="text-slate-500 block text-[10px]">সি প্রোগ্রাম:</span>
                <span className="font-bold text-slate-800">৩৬টি পূর্ণাঙ্গ সমাধান</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="text-slate-500 block text-[10px]">ভাষা:</span>
                <span className="font-bold text-slate-800">বাংলা ও ANSI C</span>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl max-w-xl mx-auto text-left text-xs space-y-1.5">
              <span className="font-bold text-cyan-900 flex items-center gap-1.5">
                <span>🏆 শিক্ষার্থীর অগ্রগতি ও অর্জিত মাইলস্টোন ব্যাজ:</span>
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-2.5 py-1 bg-white border border-cyan-300 rounded-md font-semibold text-cyan-800">
                  🌟 Programming Novice
                </span>
                <span className="px-2.5 py-1 bg-white border border-blue-300 rounded-md font-semibold text-blue-800">
                  🧠 Algorithm Master
                </span>
                <span className="px-2.5 py-1 bg-white border border-amber-300 rounded-md font-semibold text-amber-800">
                  🏆 Quiz Champion
                </span>
                <span className="px-2.5 py-1 bg-white border border-emerald-300 rounded-md font-semibold text-emerald-800">
                  ⚡ Board Exam Ready
                </span>
              </div>
            </div>

            <div className="pt-6 text-xs text-slate-400">
              প্রকাশনা ও প্রণয়ন: ICT Programming Master Digital Education Platform
            </div>
          </div>
        )}

        {/* 2. TABLE OF CONTENTS & SYLLABUS CHECKLIST */}
        {scope === 'COMPLETE' && (
          <div className="mb-12 space-y-6 print-page-break">
            <h2 className="text-xl font-bold text-slate-900 border-b-2 border-slate-900 pb-2">
              সূচিপত্র ও সিলেবাস চেকলিস্ট (Table of Contents)
            </h2>
            
            <div className="space-y-2 text-xs">
              {SYLLABUS_TOPICS.map((topic, idx) => (
                <div key={topic.id} className="flex items-center justify-between p-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-cyan-700 w-6">{idx + 1}.</span>
                    <span className="font-semibold text-slate-800">{topic.titleBn}</span>
                  </div>
                  <span className="text-slate-500 text-[11px]">{topic.examFrequency}</span>
                </div>
              ))}
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-xs space-y-1">
              <span className="font-bold text-blue-900 block">এইচএসসি বনাম আলিম সিলেবাস সমন্বয়:</span>
              <p className="text-blue-800 leading-relaxed">
                {SYLLABUS_INFO.hscVsAlimNote}
              </p>
            </div>
          </div>
        )}

        {/* 3. ALGORITHM SECTION */}
        {(scope === 'COMPLETE' || scope === 'ALGOS_FLOWCHARTS') && (
          <div className="mb-12 space-y-6 print-page-break">
            <div className="border-b-2 border-slate-900 pb-2 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                মডিউল ২: আদর্শ অ্যালগরিদম সংকলন
              </h2>
              <span className="text-xs text-slate-500 font-semibold">বোর্ড স্ট্যান্ডার্ড</span>
            </div>

            <div className="space-y-6">
              {ALGORITHMS_LIST.map((algo, idx) => (
                <div key={algo.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 print-break-inside-avoid">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">
                      {idx + 1}. {algo.titleBn}
                    </h3>
                    <span className="text-[10px] font-semibold text-cyan-800 bg-cyan-100 px-2 py-0.5 rounded">
                      {algo.category}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 font-medium">সমস্যা: {algo.problemStatement}</p>

                  <div className="space-y-1 pt-1">
                    {algo.steps.map((st, i) => (
                      <div key={i} className="text-xs text-slate-800 font-mono">
                        {st}
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 text-[11px] text-amber-900 bg-amber-50 p-2 rounded border border-amber-200">
                    <strong>স্মার্ট ট্রিক: </strong>{algo.memoryTrick}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. FLOWCHART SYMBOLS & SAMPLES */}
        {(scope === 'COMPLETE' || scope === 'ALGOS_FLOWCHARTS') && (
          <div className="mb-12 space-y-6 print-page-break">
            <div className="border-b-2 border-slate-900 pb-2">
              <h2 className="text-xl font-bold text-slate-900">
                মডিউল ৩: ফ্লোচার্ট প্রতীক ও প্রবাহচিত্র
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs mb-6">
              {FLOWCHART_SYMBOLS_GUIDE.map((sym, idx) => (
                <div key={idx} className="p-2.5 border border-slate-200 rounded-lg bg-slate-50">
                  <span className="font-bold text-slate-900 block">{sym.symbol}</span>
                  <span className="text-slate-600 text-[11px]">{sym.meaning}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {FLOWCHARTS_DATA.slice(0, 4).map((fc, idx) => (
                <div key={fc.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50 space-y-2 print-break-inside-avoid">
                  <h3 className="text-xs font-bold text-slate-900">{idx + 1}. {fc.titleBn}</h3>
                  <p className="text-[11px] text-slate-600 font-mono">{fc.matchingAlgo}</p>
                  <div className="text-[11px] text-emerald-800 bg-emerald-50 p-2 rounded border border-emerald-200">
                    <strong>পরীক্ষার সতর্কতা: </strong>{fc.examTips}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. IMPORTANT C PROGRAMS WITH BENGALI ANNOTATIONS */}
        {(scope === 'COMPLETE' || scope === 'PROGRAMS_ONLY') && (
          <div className="mb-12 space-y-8">
            <div className="border-b-2 border-slate-900 pb-2 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                মডিউল ৫: গুরুত্বপূর্ণ সি প্রোগ্রাম সমাধান লাইব্রেরি
              </h2>
              <span className="text-xs text-slate-500 font-semibold">৩৬টি পূর্ণাঙ্গ প্রোগ্রাম</span>
            </div>

            {PROGRAMS_LIBRARY.map((prog, idx) => (
              <div
                key={prog.id}
                className="p-5 border border-slate-300 rounded-2xl bg-white space-y-4 print-break-inside-avoid shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-slate-900 text-white font-bold text-xs flex items-center justify-center font-mono">
                      {prog.num}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">{prog.titleBn}</h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{prog.difficulty}</span>
                </div>

                {/* Exam Question */}
                <div className="p-3 bg-slate-50 border-l-3 border-cyan-600 text-xs">
                  <strong className="text-cyan-900 block mb-0.5">বোর্ড প্রশ্ন:</strong>
                  <span className="text-slate-800 font-medium">{prog.boardQuestion}</span>
                </div>

                {/* C Source Code */}
                <div className="border border-slate-300 rounded-xl overflow-hidden bg-slate-900">
                  <div className="px-3 py-1.5 bg-slate-800 text-[11px] text-slate-300 font-mono flex justify-between">
                    <span>C Source Code (ANSI Standard)</span>
                    <span>{prog.titleEn}</span>
                  </div>
                  <pre className="p-3 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
                    <code>{prog.cCode}</code>
                  </pre>
                </div>

                {/* IO Sample */}
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                    <strong className="text-slate-700 block text-[10px] uppercase font-sans">ইনপুট:</strong>
                    <span className="text-emerald-700">{prog.sampleInput}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                    <strong className="text-slate-700 block text-[10px] uppercase font-sans">আউটপুট:</strong>
                    <span className="text-amber-700 whitespace-pre-line">{prog.expectedOutput}</span>
                  </div>
                </div>

                {/* Dry Run Table */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-slate-700 block">ড্রাই-রান ছক (Variable Trace):</span>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left text-[11px] font-mono">
                      <thead className="bg-slate-100 text-slate-600 font-sans">
                        <tr>
                          <th className="p-1.5">ধাপ</th>
                          <th className="p-1.5">চলক মান</th>
                          <th className="p-1.5">শর্ত</th>
                          <th className="p-1.5">নোট</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {prog.dryRunTable.map((d, dIdx) => (
                          <tr key={dIdx}>
                            <td className="p-1.5 font-bold">{d.step}</td>
                            <td className="p-1.5">{d.variableValues}</td>
                            <td className="p-1.5 text-amber-700">{d.condition || '-'}</td>
                            <td className="p-1.5 font-sans text-slate-600">{d.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Memory trick and warning */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                  <span className="text-red-700 font-medium">
                    ⚠️ সাধারণ ভুল: {prog.commonMistakes[0]}
                  </span>
                  <span className="text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    💡 ট্রিক: {prog.memoryTrick}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 6. SMART EXAM TRICKS & REVISION (Included in COMPLETE or REVISION_ONLY) */}
        {(scope === 'COMPLETE' || scope === 'REVISION_ONLY') && (
          <div className="mb-12 space-y-6 print-page-break">
            <div className="border-b-2 border-slate-900 pb-2">
              <h2 className="text-xl font-bold text-slate-900">
                লাস্ট মিনিট রিভিশন ও স্মার্ট ট্রিকস (Exam Hacks)
              </h2>
            </div>

            <div className="space-y-4">
              {SMART_EXAM_TRICKS.map(trick => (
                <div key={trick.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50 space-y-2 print-break-inside-avoid">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-900">{trick.titleBn}</h3>
                    <span className="text-[10px] font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                      {trick.patternType}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">{trick.instantApproach}</p>
                  <pre className="p-2 bg-slate-900 text-cyan-300 rounded font-mono text-[11px] overflow-x-auto">
                    <code>{trick.codeSnippet}</code>
                  </pre>
                  <div className="text-[11px] text-amber-900 bg-amber-50 p-1.5 rounded border border-amber-200 font-bold">
                    ছন্দ: {trick.mnemonicBn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. QUESTION BANK & PRACTICE */}
        {(scope === 'COMPLETE' || scope === 'QUESTIONS_ONLY') && (
          <div className="space-y-6">
            <div className="border-b-2 border-slate-900 pb-2">
              <h2 className="text-xl font-bold text-slate-900">
                সৃজনশীল ও অনুধাবনমূলক প্রশ্নব্যাংক (Question Bank)
              </h2>
            </div>

            <div className="space-y-6">
              {QUESTION_BANK.map((q, idx) => (
                <div key={q.id} className="p-5 border border-slate-200 rounded-xl bg-slate-50 space-y-3 print-break-inside-avoid">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-indigo-900">{q.type} প্রশ্ন</span>
                    <span className="text-xs text-slate-500">{q.boardReference}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{q.titleBn}</h3>

                  {q.stem && (
                    <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs leading-relaxed">
                      {q.stem}
                    </div>
                  )}

                  {q.subQuestions ? (
                    <div className="space-y-2 pt-2">
                      {q.subQuestions.map(sub => (
                        <div key={sub.part} className="p-2.5 bg-white border border-slate-200 rounded text-xs space-y-1">
                          <strong className="text-indigo-900 block">{sub.part}. {sub.question} (মান: {sub.marks})</strong>
                          <p className="text-slate-700 whitespace-pre-line">{sub.solution}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs space-y-1">
                      <strong className="text-emerald-800 block">উত্তর:</strong>
                      <p className="text-slate-700 whitespace-pre-line leading-relaxed">{q.solution}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer info on printable view */}
        <div className="mt-12 pt-6 border-t border-slate-200 text-center text-xs text-slate-400">
          ICT Programming Master – HSC & Alim | অধ্যায় ৫ স্টাডি শিট | সম্পূর্ণ কপিরাইট সংরক্ষিত
        </div>
      </div>
    </div>
  );
};
