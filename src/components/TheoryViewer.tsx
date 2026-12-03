import React, { useState } from 'react';
import { BookOpen, Code, CheckCircle2, AlertTriangle, Layers, Table, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';
import { THEORY_MODULES } from '../data/theoryModules';

export const TheoryViewer: React.FC = () => {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [expandedSectionIds, setExpandedSectionIds] = useState<Record<string, boolean>>({
    'sec-prog-def': true,
    'sec-translators': true,
    'sec-c-structure': true,
    'sec-c-datatypes': true,
  });

  const currentModule = THEORY_MODULES[activeModuleIndex];

  const toggleSection = (id: string) => {
    setExpandedSectionIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* Module Selector Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex items-center gap-3 overflow-x-auto">
        {THEORY_MODULES.map((mod, idx) => (
          <button
            key={mod.id}
            onClick={() => setActiveModuleIndex(idx)}
            className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shrink-0 transition-all cursor-pointer ${
              activeModuleIndex === idx
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/30'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            {mod.moduleNumber === 1 ? <BookOpen className="w-4 h-4" /> : <Code className="w-4 h-4" />}
            <span>{mod.titleBn}</span>
          </button>
        ))}
      </div>

      {/* Module Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-cyan-950 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-slate-100">{currentModule.titleBn}</h2>
        <p className="text-sm text-cyan-300/90 mt-1">{currentModule.subtitleBn}</p>
      </div>

      {/* Sections Accordions */}
      <div className="space-y-4">
        {currentModule.sections.map(section => {
          const isExpanded = expandedSectionIds[section.id] !== false;

          return (
            <div
              key={section.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg transition-all"
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-100">{section.titleBn}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{section.shortDesc}</p>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-cyan-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>

              {/* Accordion Content */}
              {isExpanded && (
                <div className="px-6 pb-6 pt-2 border-t border-slate-800/80 space-y-5 text-sm text-slate-300">
                  {/* Markdown Content */}
                  <div className="whitespace-pre-line leading-relaxed space-y-2">
                    {section.contentBn}
                  </div>

                  {/* Comparison Table if present */}
                  {section.comparisonTable && (
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider block">
                        তুলনামূলক ছক (Comparison Table):
                      </span>
                      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-850 text-slate-300 font-bold border-b border-slate-800">
                            <tr>
                              {section.comparisonTable.headers.map((h, i) => (
                                <th key={i} className="p-3">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/60">
                            {section.comparisonTable.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-slate-900/40">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`p-3 ${cIdx === 0 ? 'font-semibold text-cyan-300' : 'text-slate-300'}`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Code snippet if present */}
                  {section.codeSnippet && (
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider block">
                        উদাহরণ কোড ({section.codeSnippet.captionBn}):
                      </span>
                      <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                        <pre className="p-4 text-xs font-mono text-cyan-300 overflow-x-auto">
                          <code>{section.codeSnippet.code}</code>
                        </pre>
                      </div>
                    </div>
                  )}

                  {/* Key Takeaways */}
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                    <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>পরীক্ষার মূল বিষয়সমূহ (Key Takeaways):</span>
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      {section.keyTakeaways.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Exam Tips Box */}
                  <div className="bg-amber-950/20 border border-amber-900/40 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-amber-300">
                    <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-amber-400">বোর্ড এক্সাম টিপ: </strong>
                      {section.examTips}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
