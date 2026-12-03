import React, { useState } from 'react';
import { Plus, Trash2, ArrowDown, Download, CheckCircle2, RotateCcw, Lightbulb, Play } from 'lucide-react';
import { FlowchartNodeDef } from '../data/flowchartsData';
import { FlowchartSvg } from './FlowchartSvg';

interface BuilderStep {
  id: string;
  type: 'oval' | 'parallelogram' | 'rect' | 'diamond';
  text: string;
  branchYes?: string;
  branchNo?: string;
}

const TEMPLATES = [
  {
    name: 'দুটি সংখ্যার যোগফল',
    problem: 'দুটি পূর্ণসংখ্যা a এবং b ইনপুট নিয়ে তাদের যোগফল sum হিসাব করো।',
    steps: [
      { id: '1', type: 'oval', text: 'START' },
      { id: '2', type: 'parallelogram', text: 'INPUT a, b' },
      { id: '3', type: 'rect', text: 'sum = a + b' },
      { id: '4', type: 'parallelogram', text: 'PRINT sum' },
      { id: '5', type: 'oval', text: 'STOP' },
    ] as BuilderStep[],
  },
  {
    name: 'সংখ্যাটি জোড় না বিজোড়',
    problem: 'একটি সংখ্যা n ইনপুট নিয়ে তা জোড় নাকি বিজোড় যাচাই করো।',
    steps: [
      { id: '1', type: 'oval', text: 'START' },
      { id: '2', type: 'parallelogram', text: 'INPUT n' },
      { id: '3', type: 'diamond', text: 'Is n % 2 == 0?' },
      { id: '4a', type: 'parallelogram', text: 'PRINT "Even"' },
      { id: '4b', type: 'parallelogram', text: 'PRINT "Odd"' },
      { id: '5', type: 'oval', text: 'STOP' },
    ] as BuilderStep[],
  },
  {
    name: '১ থেকে N পর্যন্ত যোগফল (লুপ)',
    problem: 'ধারার যোগফল ১+২+...+N নির্ণয় করার জন্য লুপ ভিত্তিক ফ্লোচার্ট।',
    steps: [
      { id: '1', type: 'oval', text: 'START' },
      { id: '2', type: 'parallelogram', text: 'INPUT N' },
      { id: '3', type: 'rect', text: 'sum = 0, i = 1' },
      { id: '4', type: 'diamond', text: 'Is i <= N?' },
      { id: '5', type: 'rect', text: 'sum = sum + i\ni = i + 1' },
      { id: '6', type: 'parallelogram', text: 'PRINT sum' },
      { id: '7', type: 'oval', text: 'STOP' },
    ] as BuilderStep[],
  },
];

interface FlowchartBuilderProps {
  onFlowchartValidated?: () => void;
}

export const FlowchartBuilder: React.FC<FlowchartBuilderProps> = ({ onFlowchartValidated }) => {
  const [problemStatement, setProblemStatement] = useState('ব্যবহারকারীর কাছ থেকে দুটি সংখ্যা গ্রহণ করে তাদের যোগফল ও গড় নির্ণয় করো।');
  const [steps, setSteps] = useState<BuilderStep[]>([
    { id: '1', type: 'oval', text: 'START' },
    { id: '2', type: 'parallelogram', text: 'INPUT a, b' },
    { id: '3', type: 'rect', text: 'sum = a + b' },
    { id: '4', type: 'rect', text: 'avg = sum / 2.0' },
    { id: '5', type: 'parallelogram', text: 'PRINT sum, avg' },
    { id: '6', type: 'oval', text: 'STOP' },
  ]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const addStep = (type: 'oval' | 'parallelogram' | 'rect' | 'diamond') => {
    const newId = String(Date.now());
    let defaultText = '';
    if (type === 'oval') defaultText = steps.length === 0 ? 'START' : 'STOP';
    else if (type === 'parallelogram') defaultText = 'INPUT x';
    else if (type === 'rect') defaultText = 'result = x + 1';
    else if (type === 'diamond') defaultText = 'Is x > 0?';

    setSteps([...steps, { id: newId, type, text: defaultText }]);
  };

  const updateStepText = (id: string, text: string) => {
    setSteps(steps.map(s => (s.id === id ? { ...s, text } : s)));
  };

  const updateStepType = (id: string, type: 'oval' | 'parallelogram' | 'rect' | 'diamond') => {
    setSteps(steps.map(s => (s.id === id ? { ...s, type } : s)));
  };

  const removeStep = (id: string) => {
    setSteps(steps.filter(s => s.id !== id));
  };

  const loadTemplate = (tmpl: typeof TEMPLATES[0]) => {
    setProblemStatement(tmpl.problem);
    setSteps(tmpl.steps);
    setFeedback(null);
  };

  const validateFlowchart = () => {
    if (steps.length < 3) {
      setFeedback('⚠️ ফ্লোচার্টে কমপক্ষে শুরু, প্রক্রিয়াকরণ এবং সমাপ্তি ধাপ থাকা আবশ্যক।');
      return;
    }
    const hasStart = steps.some(s => s.type === 'oval' && s.text.toUpperCase().includes('START'));
    const hasStop = steps.some(s => s.type === 'oval' && s.text.toUpperCase().includes('STOP'));

    if (!hasStart) {
      setFeedback('⚠️ ফ্লোচার্টের শুরুতে একটি START ওভাল (Oval) প্রতীক দিন।');
      return;
    }
    if (!hasStop) {
      setFeedback('⚠️ ফ্লোচার্টের শেষে একটি STOP ওভাল (Oval) প্রতীক দিন।');
      return;
    }

    setFeedback('✅ অভিনন্দন! আপনার ফ্লোচার্টের মৌলিক প্রতীক ও গঠন সম্পূর্ণ নির্ভুল। আপনি এটি পিডিএফ আকারে প্রিন্ট করতে পারেন।');
    if (onFlowchartValidated) {
      onFlowchartValidated();
    }
  };

  // Convert builder steps to svg nodes
  const svgNodes: FlowchartNodeDef[] = steps.map((s, idx) => {
    const isLast = idx === steps.length - 1;
    const isDiamond = s.type === 'diamond';
    return {
      id: s.id,
      type: s.type,
      text: s.text,
      role: s.type === 'oval' ? (idx === 0 ? 'start' : 'stop') : (s.type === 'parallelogram' ? 'input' : (s.type === 'diamond' ? 'decision' : 'process')),
      next: (!isLast && !isDiamond) ? steps[idx + 1].id : undefined,
      yesNext: isDiamond && idx + 1 < steps.length ? steps[idx + 1].id : undefined,
      noNext: isDiamond && idx + 2 < steps.length ? steps[idx + 2].id : undefined,
    };
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-900 to-blue-900 border border-cyan-700/50 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-semibold uppercase tracking-wider">
              Interactive Lab
            </span>
            <h2 className="text-2xl font-bold mt-2">ইন্টারেক্টিভ অ্যালগরিদম ও ফ্লোচার্ট বিল্ডার</h2>
            <p className="text-cyan-100 text-sm mt-1">
              যেকোনো সমস্যার জন্য নিজের হাতে ফ্লোচার্ট প্রতীক যুক্ত করুন, সম্পাদন করুন এবং লাইভ ভিজ্যুয়ালাইজেশন দেখুন।
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={validateFlowchart}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-semibold flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" /> যাচাই করো (Validate)
            </button>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-semibold flex items-center gap-2 border border-slate-700 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" /> এক্সপোর্ট / প্রিন্ট
            </button>
          </div>
        </div>

        {/* Template Quick Select */}
        <div className="mt-4 pt-4 border-t border-cyan-800/60 flex items-center gap-3 overflow-x-auto pb-1 text-xs">
          <span className="text-cyan-200 font-semibold shrink-0">রেডিমেড টেমপ্লেট:</span>
          {TEMPLATES.map((tmpl, idx) => (
            <button
              key={idx}
              onClick={() => loadTemplate(tmpl)}
              className="px-3 py-1.5 bg-cyan-950/80 hover:bg-cyan-800 text-cyan-200 rounded-lg border border-cyan-700/40 shrink-0 transition-colors cursor-pointer"
            >
              {tmpl.name}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`p-4 rounded-xl text-sm font-medium border flex items-center gap-3 ${
            feedback.includes('✅')
              ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
              : 'bg-amber-950/40 border-amber-500/50 text-amber-200'
          }`}
        >
          <Lightbulb className="w-5 h-5 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Main Grid: Editor on Left, Live SVG on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Editor Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              সমস্যার বিবরণ (Problem Statement)
            </label>
            <textarea
              value={problemStatement}
              onChange={e => setProblemStatement(e.target.value)}
              rows={2}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
              placeholder="সমস্যাটি লিখুন..."
            />
          </div>

          {/* Add Symbols Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              প্রতীক যুক্ত করুন (Add Symbols)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => addStep('oval')}
                className="p-2.5 bg-blue-950/60 hover:bg-blue-900/60 text-blue-300 border border-blue-800/50 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> ওভাল (Start/Stop)
              </button>
              <button
                onClick={() => addStep('parallelogram')}
                className="p-2.5 bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-800/50 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> সামান্তরিক (I/O)
              </button>
              <button
                onClick={() => addStep('rect')}
                className="p-2.5 bg-purple-950/60 hover:bg-purple-900/60 text-purple-300 border border-purple-800/50 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> আয়তক্ষেত্র (Process)
              </button>
              <button
                onClick={() => addStep('diamond')}
                className="p-2.5 bg-amber-950/60 hover:bg-amber-900/60 text-amber-300 border border-amber-800/50 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> রম্বস (Decision)
              </button>
            </div>
          </div>

          {/* Step list editor */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              <span>ফ্লোচার্ট ধাপসমূহ ({steps.length})</span>
              <span className="text-slate-500">প্রতীক ও টেক্সট এডিট করুন</span>
            </div>

            <div className="space-y-2.5 max-h-[440px] overflow-y-auto pr-1">
              {steps.map((step, idx) => (
                <div
                  key={step.id}
                  className="flex items-center gap-3 p-3 bg-slate-950 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-400 text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>

                  {/* Symbol selector */}
                  <select
                    value={step.type}
                    onChange={e => updateStepType(step.id, e.target.value as any)}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 shrink-0 font-medium cursor-pointer"
                  >
                    <option value="oval">ওভাল (Oval)</option>
                    <option value="parallelogram">সামান্তরিক (Parallelogram)</option>
                    <option value="rect">আয়তক্ষেত্র (Rectangle)</option>
                    <option value="diamond">রম্বস (Diamond)</option>
                  </select>

                  {/* Text Input */}
                  <input
                    type="text"
                    value={step.text}
                    onChange={e => updateStepText(step.id, e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />

                  {/* Remove button */}
                  <button
                    onClick={() => removeStep(step.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded-lg transition-colors cursor-pointer shrink-0"
                    title="মুছে ফেলুন"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live SVG Flowchart Preview Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col h-full">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <div className="flex items-center gap-2">
                <Play className="w-4 h-4 text-emerald-400" />
                <h3 className="font-semibold text-slate-200 text-sm">লাইভ ফ্লোচার্ট প্রিভিউ (Live Vector Canvas)</h3>
              </div>
              <span className="text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-full">
                {steps.length} টি নোড
              </span>
            </div>

            <div className="flex-1 min-h-[460px] flex items-center justify-center">
              <FlowchartSvg nodes={svgNodes} className="w-full" />
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span> শুরু/শেষ
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 inline-block"></span> ইনপুট/আউটপুট
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block"></span> প্রসেসিং
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span> সিদ্ধান্ত
                </span>
              </div>
              <span>স্ট্যান্ডার্ড NCTB প্রতীক</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
