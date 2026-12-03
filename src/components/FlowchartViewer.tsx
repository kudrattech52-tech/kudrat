import React, { useState } from 'react';
import { GitBranch, ZoomIn, ZoomOut, RotateCcw, Lightbulb, ExternalLink, Code } from 'lucide-react';
import { FLOWCHART_SYMBOLS_GUIDE, FLOWCHARTS_DATA } from '../data/flowchartsData';
import { FlowchartSvg } from './FlowchartSvg';

interface FlowchartViewerProps {
  onSelectProgram?: (programId: number) => void;
}

export const FlowchartViewer: React.FC<FlowchartViewerProps> = ({ onSelectProgram }) => {
  const [selectedFlowchartId, setSelectedFlowchartId] = useState(FLOWCHARTS_DATA[0].id);
  const [zoomLevel, setZoomLevel] = useState(1);

  const activeFlowchart = FLOWCHARTS_DATA.find(f => f.id === selectedFlowchartId) || FLOWCHARTS_DATA[0];

  return (
    <div className="space-y-6">
      {/* Module Overview Banner */}
      <div className="bg-gradient-to-r from-teal-900 via-cyan-900 to-slate-900 border border-teal-700/50 rounded-2xl p-6 text-white shadow-xl space-y-4">
        <div>
          <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-xs font-semibold uppercase tracking-wider">
            Module 3: Visual Logic
          </span>
          <h2 className="text-2xl font-bold mt-2">ফ্লোচার্ট তৈরি ও আদর্শ প্রতীকসমূহের ব্যবহার (Flowcharts)</h2>
          <p className="text-teal-100 text-sm mt-1">
            অ্যালগরিদমের চিত্ররূপ হলো ফ্লোচার্ট। জাতীয় শিক্ষাক্রম বোর্ড (NCTB) অনুমোদিত স্ট্যান্ডার্ড প্রতীক ও দিকনির্দেশক শাখা।
          </p>
        </div>

        {/* Symbols Reference Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-3 border-t border-teal-800/60">
          {FLOWCHART_SYMBOLS_GUIDE.map((sym, idx) => (
            <div key={idx} className="bg-slate-950/60 border border-slate-800/80 p-3 rounded-xl text-xs space-y-1">
              <span className="font-bold block text-slate-100 truncate" style={{ color: sym.color }}>
                {sym.symbol}
              </span>
              <p className="text-[11px] text-slate-300">{sym.meaning}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid: Flowchart list selector on Left, SVG Canvas on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List of Flowcharts */}
        <div className="lg:col-span-4 space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
          {FLOWCHARTS_DATA.map((fc, idx) => {
            const isActive = fc.id === activeFlowchart.id;
            return (
              <div
                key={fc.id}
                onClick={() => setSelectedFlowchartId(fc.id)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-slate-800 border-cyan-500 shadow-md ring-1 ring-cyan-500/30'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-cyan-400 mb-1">
                  <span>{fc.category}</span>
                  <span className="text-slate-500">{fc.nodes.length} টি নোড</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-100">{fc.titleBn}</h4>
                <p className="text-xs text-slate-400 truncate mt-1">{fc.descriptionBn}</p>
              </div>
            );
          })}
        </div>

        {/* Right SVG Flowchart Display */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            {/* Top Bar with Zoom & Program Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-xl font-bold text-slate-100">{activeFlowchart.titleBn}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{activeFlowchart.descriptionBn}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoomLevel(prev => Math.max(0.7, prev - 0.1))}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs cursor-pointer"
                  title="জুম আউট"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-400 px-1">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  onClick={() => setZoomLevel(prev => Math.min(1.4, prev + 0.1))}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs cursor-pointer"
                  title="জুম ইন"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoomLevel(1)}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs cursor-pointer"
                  title="রিসেট"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* SVG Visual Canvas */}
            <FlowchartSvg nodes={activeFlowchart.nodes} zoom={zoomLevel} />

            {/* Matching Algorithm Box */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5">
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider block">
                অনুরূপ অ্যালগরিদম প্রবাহ:
              </span>
              <p className="text-xs text-slate-300 font-mono leading-relaxed">
                {activeFlowchart.matchingAlgo}
              </p>
            </div>

            {/* Exam Tips & Program Sync */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs">
              <div className="flex items-center gap-2 text-amber-300 bg-amber-950/30 border border-amber-900/40 px-3 py-2 rounded-xl">
                <Lightbulb className="w-4 h-4 shrink-0 text-amber-400" />
                <span>{activeFlowchart.examTips}</span>
              </div>

              {activeFlowchart.relatedProgramId && onSelectProgram && (
                <button
                  onClick={() => onSelectProgram(activeFlowchart.relatedProgramId!)}
                  className="px-4 py-2 bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-800/60 rounded-xl font-medium flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>সি প্রোগ্রাম দেখুন</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
