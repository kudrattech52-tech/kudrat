import React, { useState } from 'react';
import {
  Code,
  Copy,
  Check,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
  Lightbulb,
  Table,
  GitBranch,
  AlertTriangle,
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';
import { ProgramItem, ProgramCategory } from '../types';
import { PROGRAMS_LIBRARY } from '../data/programsData';

interface ProgramViewerProps {
  completedProgramIds: number[];
  bookmarkedProgramIds: number[];
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onOpenAiTutorWithCode?: (code: string) => void;
}

export const ProgramViewer: React.FC<ProgramViewerProps> = ({
  completedProgramIds,
  bookmarkedProgramIds,
  onToggleComplete,
  onToggleBookmark,
  onOpenAiTutorWithCode,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProgramId, setSelectedProgramId] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'code' | 'explanation' | 'dryrun' | 'algo_flow' | 'annotations'>('code');

  // Filter programs
  const filteredPrograms = PROGRAMS_LIBRARY.filter(prog => {
    const matchesCategory = selectedCategory === 'ALL' || prog.category === selectedCategory;
    const matchesSearch =
      prog.titleBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prog.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prog.conceptTested.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prog.cCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeProgram = PROGRAMS_LIBRARY.find(p => p.id === selectedProgramId) || PROGRAMS_LIBRARY[0];
  const isCompleted = completedProgramIds.includes(activeProgram.id);
  const isBookmarked = bookmarkedProgramIds.includes(activeProgram.id);

  const copyCode = () => {
    navigator.clipboard.writeText(activeProgram.cCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const categories: { key: string; label: string; count: number }[] = [
    { key: 'ALL', label: 'সকল প্রোগ্রাম (All)', count: PROGRAMS_LIBRARY.length },
    { key: 'Basic', label: 'মৌলিক (১-৮)', count: PROGRAMS_LIBRARY.filter(p => p.category === 'Basic').length },
    { key: 'Conditional', label: 'শর্তভিত্তিক (৯-১৭)', count: PROGRAMS_LIBRARY.filter(p => p.category === 'Conditional').length },
    { key: 'Loop', label: 'লুপ ও ধারা (১৮-৩০)', count: PROGRAMS_LIBRARY.filter(p => p.category === 'Loop').length },
    { key: 'Advanced', label: 'উচ্চতর ও বোর্ড (৩১-৩৬)', count: PROGRAMS_LIBRARY.filter(p => p.category === 'Advanced').length },
    { key: 'Extra', label: 'অতিরিক্ত অনুশীলন', count: PROGRAMS_LIBRARY.filter(p => p.category === 'Extra').length },
  ];

  return (
    <div className="space-y-6">
      {/* Category Pills & Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="প্রোগ্রামের নাম, সূত্র (%d, for, prime) দিয়ে খুঁজুন..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
          <span className="text-xs text-slate-400 shrink-0 font-medium">
            মোট ৩৬ টি সিলেবাস-সমর্থিত সি প্রোগ্রাম
          </span>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-3.5 py-2 rounded-xl font-medium shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedCategory === cat.key
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-900/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                selectedCategory === cat.key ? 'bg-cyan-700 text-white' : 'bg-slate-700 text-slate-400'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Layout: Sidebar Program List + Detailed 16-point Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List of Programs */}
        <div className="lg:col-span-4 space-y-2.5 max-h-[780px] overflow-y-auto pr-1">
          {filteredPrograms.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-sm">
              কোনো প্রোগ্রাম পাওয়া যায়নি।
            </div>
          ) : (
            filteredPrograms.map(prog => {
              const isProgActive = prog.id === activeProgram.id;
              const isProgDone = completedProgramIds.includes(prog.id);
              const isProgFav = bookmarkedProgramIds.includes(prog.id);

              return (
                <div
                  key={prog.id}
                  onClick={() => setSelectedProgramId(prog.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 text-left ${
                    isProgActive
                      ? 'bg-slate-800/90 border-cyan-500 shadow-md ring-1 ring-cyan-500/30'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                      isProgDone
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : isProgActive
                        ? 'bg-cyan-600 text-white'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {prog.num}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                        {prog.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {isProgFav && <BookmarkCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                        {isProgDone && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                      </div>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-100 truncate">
                      {prog.titleBn}
                    </h4>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {prog.conceptTested}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Detail 16-point Presentation Viewer */}
        <div className="lg:col-span-8 space-y-5">
          {/* Top Program Card Header */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 bg-cyan-950 text-cyan-300 border border-cyan-800 rounded-lg text-xs font-bold">
                  প্রোগ্রাম নং {activeProgram.num}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  activeProgram.difficulty === 'Basic'
                    ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/40'
                    : activeProgram.difficulty === 'Intermediate'
                    ? 'bg-blue-950/60 text-blue-300 border border-blue-800/40'
                    : 'bg-amber-950/60 text-amber-300 border border-amber-800/40'
                }`}>
                  {activeProgram.difficulty}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {activeProgram.syllabus} সিলেবাস
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onToggleComplete(activeProgram.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer border ${
                    isCompleted
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                  }`}
                  title={isCompleted ? 'সম্পন্ন হয়েছে' : 'সম্পন্ন চিহ্নিত করুন'}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCompleted ? 'পড়া শেষ' : 'পড়েছি'}</span>
                </button>

                <button
                  onClick={() => onToggleBookmark(activeProgram.id)}
                  className={`p-2 rounded-xl text-xs font-medium transition-colors cursor-pointer border ${
                    isBookmarked
                      ? 'bg-amber-950 text-amber-400 border-amber-800'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                  }`}
                  title={isBookmarked ? 'বুকমার্ক সরানো' : 'বুকমার্ক করুন'}
                >
                  <Bookmark className="w-4 h-4" />
                </button>

                {onOpenAiTutorWithCode && (
                  <button
                    onClick={() => onOpenAiTutorWithCode(activeProgram.cCode)}
                    className="px-3 py-1.5 bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-700/50 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>AI শিক্ষককে জিজ্ঞাসা</span>
                  </button>
                )}
              </div>
            </div>

            {/* Title and Question */}
            <div>
              <h3 className="text-xl font-bold text-slate-100">{activeProgram.titleBn}</h3>
              <p className="text-xs text-slate-400 mt-1 font-mono">{activeProgram.titleEn}</p>
            </div>

            {/* Board Examination Question Box */}
            <div className="bg-slate-950 border-l-4 border-cyan-500 p-4 rounded-r-xl space-y-1.5">
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider block">
                বোর্ড স্ট্যান্ডার্ড পরীক্ষার প্রশ্ন:
              </span>
              <p className="text-sm text-slate-200 leading-relaxed font-medium">
                {activeProgram.boardQuestion}
              </p>
              <div className="text-xs text-slate-400 pt-1">
                <span className="text-slate-300 font-semibold">পরীক্ষিত মূল ধারণা: </span>
                {activeProgram.conceptTested}
              </div>
            </div>

            {/* Presentation Tabs */}
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto text-xs">
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'code' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code className="w-3.5 h-3.5" /> পূর্ণাঙ্গ C কোড
              </button>
              <button
                onClick={() => setActiveTab('explanation')}
                className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'explanation' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5" /> লাইন বাই লাইন ব্যাখ্যা
              </button>
              <button
                onClick={() => setActiveTab('dryrun')}
                className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'dryrun' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Table className="w-3.5 h-3.5" /> ড্রাই-রান ছক (Dry-Run)
              </button>
              <button
                onClick={() => setActiveTab('annotations')}
                className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'annotations' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" /> কোড অ্যানোটেশন ছক
              </button>
              <button
                onClick={() => setActiveTab('algo_flow')}
                className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'algo_flow' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <GitBranch className="w-3.5 h-3.5" /> অ্যালগরিদম ও ফ্লো
              </button>
            </div>

            {/* Tab 1: C Code */}
            {activeTab === 'code' && (
              <div className="space-y-4">
                <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-inner">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs text-slate-400">
                    <span className="font-mono">solution.c (ANSI C Portable)</span>
                    <button
                      onClick={copyCode}
                      className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">কপি হয়েছে!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>কোড কপি</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
                    <code>{activeProgram.cCode}</code>
                  </pre>
                </div>

                {/* Sample Input & Expected Output Box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                      নমুনা ইনপুট (Sample Input):
                    </span>
                    <pre className="text-xs font-mono text-emerald-400 bg-slate-900/60 p-2 rounded-lg">
                      {activeProgram.sampleInput}
                    </pre>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                      প্রত্যাশিত আউটপুট (Expected Output):
                    </span>
                    <pre className="text-xs font-mono text-amber-300 bg-slate-900/60 p-2 rounded-lg">
                      {activeProgram.expectedOutput}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Line by line Bengali explanation */}
            {activeTab === 'explanation' && (
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {activeProgram.lineByLineExplanation.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded">
                        লাইন {item.line}
                      </span>
                      {item.tag && (
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <pre className="text-xs font-mono text-slate-200 bg-slate-900 p-2 rounded-lg overflow-x-auto">
                      <code>{item.code}</code>
                    </pre>
                    <p className="text-xs text-slate-300 leading-relaxed font-medium pt-1">
                      {item.explanationBn}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 3: Dry-Run Table */}
            {activeTab === 'dryrun' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-400">
                  প্রতিটি আবর্তনে ভেরিয়েবলের মান পরিবর্তন ও কন্ডিশন যাচাইয়ের ধারাবাহিক ছক:
                </p>
                <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-semibold border-b border-slate-800">
                      <tr>
                        <th className="p-3">ধাপ (Step)</th>
                        <th className="p-3">চলকের মান (Variables)</th>
                        <th className="p-3">শর্ত (Condition)</th>
                        <th className="p-3">আউটপুট</th>
                        <th className="p-3">বিবরণ / নোট</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-mono">
                      {activeProgram.dryRunTable.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/40">
                          <td className="p-3 font-semibold text-cyan-400">{row.step}</td>
                          <td className="p-3 text-slate-200">{row.variableValues}</td>
                          <td className="p-3 text-amber-300">{row.condition || '-'}</td>
                          <td className="p-3 text-emerald-400">{row.output || '-'}</td>
                          <td className="p-3 text-slate-400 font-sans">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 4: Annotations */}
            {activeTab === 'annotations' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-400">
                  কোডের প্রতিটি কিওয়ার্ড ও অপারেটরের সুনির্দিষ্ট উদ্দেশ্য ও সাধারণ ভুল:
                </p>
                <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-semibold border-b border-slate-800">
                      <tr>
                        <th className="p-3">উপাদান / কিওয়ার্ড</th>
                        <th className="p-3">উদ্দেশ্য (Purpose)</th>
                        <th className="p-3">কেন ব্যবহৃত হয়েছে?</th>
                        <th className="p-3 text-red-400">বর্জনীয় ভুল</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {activeProgram.codeAnnotations.map((ann, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/40">
                          <td className="p-3 font-mono font-bold text-cyan-300">{ann.element}</td>
                          <td className="p-3 text-slate-200">{ann.purpose}</td>
                          <td className="p-3 text-slate-400">{ann.whyUsed}</td>
                          <td className="p-3 text-red-300">{ann.commonMistake}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 5: Algorithm & Flowchart */}
            {activeTab === 'algo_flow' && (
              <div className="space-y-4">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                  <h4 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
                    অনুরূপ অ্যালগরিদম (Algorithm Steps):
                  </h4>
                  <ol className="space-y-1.5 text-xs text-slate-300 list-decimal list-inside font-medium">
                    {activeProgram.algorithm.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                  <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-2">
                    ফ্লোচার্ট ধাপসমূহ:
                  </h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeProgram.flowchartSteps.map((step, idx) => (
                      <React.Fragment key={step.id}>
                        <span className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-slate-900 text-slate-200 border border-slate-800">
                          {step.label}
                        </span>
                        {idx < activeProgram.flowchartSteps.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Bottom 3-Card Summary: Exam Mistakes, Challenging Variation, Memory Trick */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-slate-800">
              {/* Common Mistakes */}
              <div className="bg-red-950/20 border border-red-900/40 rounded-xl p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-red-400 text-xs font-bold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>পরীক্ষার সাধারণ ভুল:</span>
                </div>
                <ul className="text-xs text-red-200/90 space-y-1 list-disc list-inside">
                  {activeProgram.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>

              {/* Challenging Variation */}
              <div className="bg-purple-950/20 border border-purple-900/40 rounded-xl p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-purple-400 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>চ্যালেঞ্জিং ভেরিয়েশন:</span>
                </div>
                <p className="text-xs text-purple-200/90 leading-relaxed">
                  {activeProgram.challengingVariation}
                </p>
              </div>

              {/* Memory Trick */}
              <div className="bg-amber-950/20 border border-amber-900/40 rounded-xl p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>মনে রাখার স্মার্ট ট্রিক:</span>
                </div>
                <p className="text-xs text-amber-200/90 leading-relaxed font-semibold">
                  "{activeProgram.memoryTrick}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
