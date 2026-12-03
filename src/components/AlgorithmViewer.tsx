import React, { useState } from 'react';
import { BookOpen, Search, CheckCircle2, AlertTriangle, Sparkles, Lightbulb, ArrowRight, ShieldCheck } from 'lucide-react';
import { ALGORITHM_CORE_RULES, ALGORITHMS_LIST } from '../data/algorithmsData';

export const AlgorithmViewer: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = ['ALL', 'মৌলিক হিসাব', 'শর্তভিত্তিক', 'লুপ বা পুনরাবৃত্তি', 'লুপ ও শর্ত', 'উচ্চতর গণিত'];

  const filteredAlgos = ALGORITHMS_LIST.filter(algo => {
    const matchesCat = selectedCategory === 'ALL' || algo.category === selectedCategory;
    const matchesQuery =
      algo.titleBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.problemStatement.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.steps.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Module Overview Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 border border-blue-700/50 rounded-2xl p-6 text-white shadow-xl space-y-4">
        <div>
          <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold uppercase tracking-wider">
            Module 2: Complete Syllabus
          </span>
          <h2 className="text-2xl font-bold mt-2">অ্যালগরিদম লিখন ও সমস্যা সমাধান (Algorithms)</h2>
          <p className="text-blue-100 text-sm mt-1 leading-relaxed">
            {ALGORITHM_CORE_RULES.definitionBn}
          </p>
        </div>

        {/* Characteristics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2 border-t border-blue-800/60">
          {ALGORITHM_CORE_RULES.characteristics.map((c, i) => (
            <div key={i} className="bg-blue-950/60 border border-blue-800/40 p-2.5 rounded-xl text-xs text-blue-200">
              {c}
            </div>
          ))}
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="অ্যালগরিদমের নাম বা সমস্যা দিয়ে খুঁজুন..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 text-xs">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-medium shrink-0 transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {cat === 'ALL' ? 'সকল' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Algorithms Cards */}
      <div className="space-y-6">
        {filteredAlgos.map(algo => (
          <div
            key={algo.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5"
          >
            {/* Top row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div>
                <span className="px-2.5 py-1 bg-blue-950 text-blue-300 border border-blue-800 rounded-md text-xs font-semibold">
                  {algo.category}
                </span>
                <h3 className="text-xl font-bold text-slate-100 mt-2">{algo.titleBn}</h3>
              </div>
              <span className="text-xs text-slate-400 font-medium self-start sm:self-auto">
                কঠিনতা: <strong className="text-cyan-400">{algo.difficulty}</strong>
              </span>
            </div>

            {/* Problem & IO */}
            <div className="bg-slate-950 border-l-4 border-blue-500 p-4 rounded-r-xl space-y-1.5">
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider block">
                সমস্যার বিবৃতি (Problem Statement):
              </span>
              <p className="text-sm text-slate-200 font-medium">{algo.problemStatement}</p>
              <div className="text-xs text-slate-400 font-mono pt-1">
                {algo.inputAndOutput}
              </div>
            </div>

            {/* Step-by-Step Algorithm */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                ধাপে ধাপে আদর্শ অ্যালগরিদম:
              </span>
              <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
                {algo.steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs leading-relaxed">
                    <span className="px-2 py-0.5 rounded bg-blue-950/80 text-blue-300 font-bold shrink-0 font-mono">
                      {idx + 1}
                    </span>
                    <span className="text-slate-200 font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Explanation & Sample IO */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-1">
                <span className="text-xs font-semibold text-slate-400 block">বিশ্লেষণ ও কাজের ধারা:</span>
                <p className="text-xs text-slate-300 leading-relaxed">{algo.explanationBn}</p>
              </div>
              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-1">
                <span className="text-xs font-semibold text-emerald-400 block">নমুনা ইনপুট ও আউটপুট:</span>
                <p className="text-xs text-emerald-300 font-mono leading-relaxed">{algo.sampleInputOutput}</p>
              </div>
            </div>

            {/* Bottom 3-pack: Mistakes, Challenging Variation, Memory trick */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-slate-800 text-xs">
              <div className="bg-red-950/20 border border-red-900/40 p-3 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-red-400 font-bold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>পরীক্ষার সাধারণ ভুল:</span>
                </div>
                <ul className="text-red-200/90 space-y-1 list-disc list-inside">
                  {algo.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-purple-950/20 border border-purple-900/40 p-3 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-purple-400 font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>চ্যালেঞ্জিং ভেরিয়েশন:</span>
                </div>
                <p className="text-purple-200/90">{algo.challengingVariation}</p>
              </div>

              <div className="bg-amber-950/20 border border-amber-900/40 p-3 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>স্মার্ট ট্রিক:</span>
                </div>
                <p className="text-amber-200/90 font-semibold">{algo.memoryTrick}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
