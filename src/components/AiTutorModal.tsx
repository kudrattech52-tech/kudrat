import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, Code, AlertTriangle, Lightbulb, Copy, Check, RotateCcw } from 'lucide-react';
import { AssistantRequest } from '../server/geminiService';

interface AiTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCode?: string;
  initialAction?: AssistantRequest['action'];
  onAiQuerySubmitted?: () => void;
}

export const AiTutorModal: React.FC<AiTutorModalProps> = ({
  isOpen,
  onClose,
  initialCode = '',
  initialAction = 'explain_code',
  onAiQuerySubmitted,
}) => {
  const [action, setAction] = useState<AssistantRequest['action']>(initialAction);
  const [inputText, setInputText] = useState(initialCode);
  const [syllabusNote, setSyllabusNote] = useState('HSC ও Alim জাতীয় শিক্ষাক্রম (অধ্যায় ৫)');
  const [loading, setLoading] = useState(false);
  const [responseMarkdown, setResponseMarkdown] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleQuery = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setResponseMarkdown(null);

    try {
      const res = await fetch('/api/gemini/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          input: inputText,
          syllabusContext: syllabusNote,
        }),
      });

      const data = await res.json();
      if (data.success && data.answer) {
        setResponseMarkdown(data.answer);
        if (onAiQuerySubmitted) {
          onAiQuerySubmitted();
        }
      } else {
        setResponseMarkdown('দুঃখিত, তথ্য প্রক্রিয়া করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
      }
    } catch (err: any) {
      setResponseMarkdown('নেটওয়ার্ক সংযোগ ত্রুটি। দয়া করে আবার চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  const copyResult = () => {
    if (!responseMarkdown) return;
    navigator.clipboard.writeText(responseMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const actionsList: { key: AssistantRequest['action']; label: string; placeholder: string }[] = [
    {
      key: 'explain_code',
      label: 'C কোড লাইন বাই লাইন ব্যাখ্যা',
      placeholder: 'আপনার C প্রোগ্রামটি এখানে পেস্ট করুন...',
    },
    {
      key: 'debug_code',
      label: 'কোডের ভুল ও ডিবাগিং (Find Errors)',
      placeholder: 'যে কোডে এরর বা সমস্যা হচ্ছে তা এখানে দিন...',
    },
    {
      key: 'problem_to_algo_flowchart',
      label: 'সমস্যা -> অ্যালগরিদম ও ফ্লোচার্ট',
      placeholder: 'যেমন: একটি সংখ্যা ধনাত্মক জোড় কিনা তা যাচাই...',
    },
    {
      key: 'algo_to_code',
      label: 'অ্যালগরিদম -> C কোড রূপান্তর',
      placeholder: 'অ্যালগরিদমের ধাপগুলো এখানে লিখুন...',
    },
    {
      key: 'ask_concept',
      label: 'যেকোনো কনসেপ্ট সহজ বাংলায় বোঝাও',
      placeholder: 'যেমন: scanf এ & কেন লাগে, অথবা while বনাম do-while...',
    },
    {
      key: 'generate_practice',
      label: 'বোর্ড স্ট্যান্ডার্ড সৃজনশীল প্রশ্ন তৈরি',
      placeholder: 'টপিক লিখুন: যেমন: লিপ ইয়ার ও লুপের সৃজনশীল...',
    },
  ];

  const currentPlaceholder = actionsList.find(a => a.key === action)?.placeholder || 'এখানে লিখুন...';

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm">বাংলা এআই আইসিটি শিক্ষক (AI Study Assistant)</h3>
              <p className="text-[11px] text-purple-300">HSC ও Alim অধ্যায় ৫ প্রোগ্রামিং এক্সপার্ট</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Type Select */}
        <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto text-xs">
          {actionsList.map(a => (
            <button
              key={a.key}
              onClick={() => setAction(a.key)}
              className={`px-3 py-1.5 rounded-lg font-medium shrink-0 transition-colors cursor-pointer ${
                action === a.key
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          {/* Input text */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
              আপনার প্রশ্ন বা কোড (Input):
            </label>
            <textarea
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              rows={5}
              placeholder={currentPlaceholder}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-purple-500 transition-colors leading-relaxed"
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleQuery}
            disabled={loading || !inputText.trim()}
            className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-purple-900/30 transition-all cursor-pointer"
          >
            {loading ? (
              <>
                <RotateCcw className="w-4 h-4 animate-spin" />
                <span>এআই শিক্ষক চিন্তা করছে ও বিশ্লেষণ তৈরি করছে...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>উত্তর প্রস্তুত করো (Ask Assistant)</span>
              </>
            )}
          </button>

          {/* AI Response Card */}
          {responseMarkdown && (
            <div className="bg-slate-950 border border-purple-900/50 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
                <span className="font-bold text-purple-400 flex items-center gap-1.5">
                  <Bot className="w-4 h-4" /> শিক্ষকের উত্তর ও ব্যাখ্যা:
                </span>
                <button
                  onClick={copyResult}
                  className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">কপি হয়েছে!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>কপি</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-wrap font-sans">
                {responseMarkdown}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
