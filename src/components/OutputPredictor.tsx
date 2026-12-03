import React, { useState } from 'react';
import { Play, CheckCircle2, XCircle, HelpCircle, Eye, RotateCcw, ArrowRight, Table, Lightbulb } from 'lucide-react';
import { OUTPUT_PREDICTIONS } from '../data/outputPredictionData';

interface OutputPredictorProps {
  onCorrectPrediction?: () => void;
}

export const OutputPredictor: React.FC<OutputPredictorProps> = ({ onCorrectPrediction }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState<Record<string, boolean>>({});

  const currentExercise = OUTPUT_PREDICTIONS[currentIndex];
  const isSelected = selectedOptionId !== null;
  const isCorrect = selectedOptionId && currentExercise.options.find(o => o.id === selectedOptionId)?.isCorrect;

  const handleSelect = (optionId: string) => {
    if (showAnswer) return;
    setSelectedOptionId(optionId);
  };

  const handleReveal = () => {
    setShowAnswer(true);
    if (!attempted[currentExercise.id]) {
      const option = currentExercise.options.find(o => o.id === selectedOptionId);
      if (option?.isCorrect) {
        setScore(prev => prev + 1);
        if (onCorrectPrediction) {
          onCorrectPrediction();
        }
      }
      setAttempted({ ...attempted, [currentExercise.id]: true });
    }
  };

  const handleNext = () => {
    if (currentIndex < OUTPUT_PREDICTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOptionId(null);
      setShowAnswer(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setSelectedOptionId(null);
      setShowAnswer(false);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setShowAnswer(false);
    setScore(0);
    setAttempted({});
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 border border-purple-700/40 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-semibold uppercase tracking-wider">
              Section 7: Interactive Lab
            </span>
            <h2 className="text-2xl font-bold mt-2">আউটপুট নির্ণয় ও ড্রাই-রান অনুশীলন (Predict the Output)</h2>
            <p className="text-purple-200 text-sm mt-1">
              সি প্রোগ্রামটি দেখে আউটপুট অনুমান করুন এবং উত্তর প্রকাশের পর প্রতিটি ধাপের ভেরিয়েবল ট্রেস টেবিল মিলিয়ে নিন।
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-700 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">সঠিক উত্তর</span>
              <span className="text-lg font-bold text-emerald-400">
                {score} / {OUTPUT_PREDICTIONS.length}
              </span>
            </div>
            <button
              onClick={handleReset}
              className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition-colors cursor-pointer"
              title="পুনরায় শুরু"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mt-4 pt-4 border-t border-purple-800/40 flex items-center justify-between text-xs text-purple-200">
          <span>অনুশীলনী {currentIndex + 1} / {OUTPUT_PREDICTIONS.length}: {currentExercise.titleBn}</span>
          <span className="bg-purple-950/80 px-2.5 py-1 rounded-md text-[11px] font-semibold border border-purple-700/50">
            {currentExercise.category}
          </span>
        </div>
      </div>

      {/* Main Grid: Code on left, Options & Trace on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Code Snippet Box */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono text-cyan-400 flex items-center gap-2">
                <Play className="w-3.5 h-3.5" /> code_to_predict.c
              </span>
              <span>মনোযোগ দিয়ে প্রতিটি লাইন ট্রেস করুন</span>
            </div>
            <pre className="p-5 text-xs font-mono text-cyan-300 bg-slate-950/80 overflow-x-auto leading-relaxed">
              <code>{currentExercise.code}</code>
            </pre>
          </div>

          {/* Key Concept Tip Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <Lightbulb className="w-4 h-4" />
              <span>মূল ব্যাকরণিক তত্ত্ব (Core Concept):</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              {currentExercise.keyConcept}
            </p>
          </div>
        </div>

        {/* Options & Trace Column */}
        <div className="lg:col-span-6 space-y-4">
          {/* Options Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-semibold text-slate-200">
              সঠিক আউটপুট কোনটি? (Choose the correct output)
            </h3>

            <div className="space-y-2.5">
              {currentExercise.options.map(opt => {
                const isOptSelected = selectedOptionId === opt.id;
                let optStyle = 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300';

                if (showAnswer) {
                  if (opt.isCorrect) {
                    optStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500';
                  } else if (isOptSelected && !opt.isCorrect) {
                    optStyle = 'bg-red-950/80 border-red-500 text-red-200';
                  }
                } else if (isOptSelected) {
                  optStyle = 'bg-indigo-950/80 border-indigo-500 text-indigo-200 ring-1 ring-indigo-500';
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelect(opt.id)}
                    disabled={showAnswer}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs font-mono flex items-center justify-between transition-all cursor-pointer ${optStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold flex items-center justify-center shrink-0">
                        {opt.id}
                      </span>
                      <span>{opt.text}</span>
                    </div>

                    {showAnswer && opt.isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    )}
                    {showAnswer && isOptSelected && !opt.isCorrect && (
                      <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                onClick={handleReveal}
                disabled={!selectedOptionId || showAnswer}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  selectedOptionId && !showAnswer
                    ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-900/30'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Eye className="w-4 h-4" />
                <span>উত্তর ও ড্রাই-রান দেখুন</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 rounded-xl text-xs font-medium cursor-pointer"
                >
                  পূর্ববর্তী
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex === OUTPUT_PREDICTIONS.length - 1}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white rounded-xl text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <span>পরবর্তী</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Reveal Section: Dry-Run Table & Distractor Breakdown */}
          {showAnswer && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                <Table className="w-4 h-4" />
                <span>ধাপে ধাপে ড্রাই-রান বিশ্লেষণ (Step-by-step Dry-Run Trace)</span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                <table className="w-full text-left text-xs text-slate-300 font-mono">
                  <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="p-2.5">ধাপ</th>
                      <th className="p-2.5">চলক মান</th>
                      <th className="p-2.5">শর্ত / হিসাব</th>
                      <th className="p-2.5">নোট</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {currentExercise.dryRunSteps.map((step, idx) => (
                      <tr key={idx} className="hover:bg-slate-900/40">
                        <td className="p-2.5 text-cyan-400 font-semibold">{step.step}</td>
                        <td className="p-2.5 text-slate-200">{step.variables}</td>
                        <td className="p-2.5 text-amber-300">{step.evaluation || '-'}</td>
                        <td className="p-2.5 text-slate-400 font-sans">{step.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Distractor explanations */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  অন্যান্য অপশনগুলো কেন ভুল? (Why other options are wrong)
                </span>
                <div className="space-y-1.5">
                  {currentExercise.distractorExplanations.map((d, i) => (
                    <div key={i} className="text-xs bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                      <span className="font-bold text-red-400 font-mono">{d.option}: </span>
                      <span className="text-slate-300">{d.whyWrong}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
