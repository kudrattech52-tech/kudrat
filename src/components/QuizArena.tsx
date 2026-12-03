import React, { useState, useEffect } from 'react';
import { HelpCircle, Clock, CheckCircle2, XCircle, RotateCcw, Award, Play, AlertCircle, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';

interface QuizArenaProps {
  onRecordScore?: (score: number, total: number, mode: 'practice' | 'exam') => void;
}

export const QuizArena: React.FC<QuizArenaProps> = ({ onRecordScore }) => {
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes for exam mode
  const [timerActive, setTimerActive] = useState(false);

  // Timer effect for exam mode
  useEffect(() => {
    let interval: any = null;
    if (timerActive && timeLeft > 0 && !isSubmitted) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleSubmitExam();
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft, isSubmitted]);

  const handleStartExam = () => {
    setMode('exam');
    setCurrentIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTimeLeft(600);
    setTimerActive(true);
  };

  const handleStartPractice = () => {
    setMode('practice');
    setCurrentIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTimerActive(false);
  };

  const handleSelectAnswer = (optionIdx: number) => {
    if (isSubmitted) return;
    const currentQ = QUIZ_QUESTIONS[currentIndex];
    setSelectedAnswers(prev => ({ ...prev, [currentQ.id]: optionIdx }));
  };

  const handleSubmitExam = () => {
    setTimerActive(false);
    setIsSubmitted(true);

    // Calculate score
    let correct = 0;
    QUIZ_QUESTIONS.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correct++;
      }
    });

    if (onRecordScore) {
      onRecordScore(correct, QUIZ_QUESTIONS.length, mode);
    }
  };

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedIdx = selectedAnswers[currentQuestion.id];
  const isAnswered = selectedIdx !== undefined;

  // Compute total correct
  const correctCount = QUIZ_QUESTIONS.filter(q => selectedAnswers[q.id] === q.correctIndex).length;
  const percentage = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);

  // Weak topics calculation
  const weakTopics = QUIZ_QUESTIONS.filter(
    q => selectedAnswers[q.id] !== undefined && selectedAnswers[q.id] !== q.correctIndex
  ).map(q => q.topic);
  const uniqueWeakTopics = Array.from(new Set(weakTopics));

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Mode Switcher */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-600/40 rounded-2xl p-6 text-white shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-semibold uppercase tracking-wider">
              Section 11: Self Assessment
            </span>
            <h2 className="text-2xl font-bold mt-2">কুইজ ও বোর্ড মক টেস্ট এরিনা</h2>
            <p className="text-emerald-200/90 text-sm mt-0.5">
              অধ্যায় ৫ এর সকল টপিকের ওপর বহুনির্বাচনি (MCQ), আউটপুট ট্র্যাকিং ও ত্রুটি সংশোধনীর যাচাই পরীক্ষা।
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleStartPractice}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                mode === 'practice' && !isSubmitted
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              অনুশীলন মোড (Practice)
            </button>
            <button
              onClick={handleStartExam}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                mode === 'exam' && !isSubmitted
                  ? 'bg-rose-600 text-white shadow-lg'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              বোর্ড পরীক্ষা সিমুলেশন (Timed Exam)
            </button>
          </div>
        </div>

        {/* Exam Info / Timer */}
        {mode === 'exam' && (
          <div className="pt-3 border-t border-emerald-800/40 flex items-center justify-between text-xs">
            <span className="text-slate-300">
              {isSubmitted ? 'পরীক্ষা সমাপ্ত' : 'সময় চলছে... প্রতিটি প্রশ্নের সঠিক উত্তর দিন।'}
            </span>
            <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-rose-700/50 text-rose-300 font-mono font-bold">
              <Clock className="w-4 h-4 text-rose-400" />
              <span>অবশিষ্ট সময়: {formatTime(timeLeft)}</span>
            </div>
          </div>
        )}
      </div>

      {/* If Exam is submitted: Show Results Card */}
      {isSubmitted && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 mx-auto flex items-center justify-center text-emerald-400">
            <Award className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-100">পরীক্ষার ফলাফল রিপোর্ট</h3>
            <p className="text-xs text-slate-400 mt-1">HSC/Alim আইসিটি অধ্যায় ৫ মূল্যায়ণ</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">মোট স্কোর</span>
              <span className="text-2xl font-bold text-emerald-400">{correctCount} / {QUIZ_QUESTIONS.length}</span>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">শতাংশ</span>
              <span className="text-2xl font-bold text-cyan-400">{percentage}%</span>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">গ্রেড</span>
              <span className="text-2xl font-bold text-amber-400">
                {percentage >= 80 ? 'A+' : percentage >= 70 ? 'A' : percentage >= 60 ? 'A-' : percentage >= 50 ? 'B' : 'Needs Practice'}
              </span>
            </div>
          </div>

          {/* Weak topic recommendations */}
          {uniqueWeakTopics.length > 0 ? (
            <div className="max-w-xl mx-auto bg-amber-950/20 border border-amber-900/40 p-4 rounded-xl text-left space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                <AlertCircle className="w-4 h-4" />
                <span>দুর্বল বিষয়সমূহ (Recommended for Revision):</span>
              </div>
              <p className="text-xs text-slate-300">
                নিচের টপিকগুলোতে ভুল হয়েছে, পরীক্ষার পূর্বে পুনরায় দেখে নিন:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {uniqueWeakTopics.map((topic, i) => (
                  <span key={i} className="px-2.5 py-1 bg-amber-950 text-amber-300 rounded-lg text-xs font-medium border border-amber-800/60">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-emerald-400 font-semibold">
              🎉 চমৎকার! আপনি সকল টপিকে পূর্ণাঙ্গ দক্ষতা অর্জন করেছেন।
            </p>
          )}

          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={handleStartExam}
              className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>পুনরায় মক টেস্ট দিন</span>
            </button>
            <button
              onClick={() => setIsSubmitted(false)}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              উত্তরপত্র পর্যালোচনা করুন
            </button>
          </div>
        </div>
      )}

      {/* Main Question Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        {/* Question Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-emerald-950 text-emerald-400 font-bold text-xs flex items-center justify-center border border-emerald-800">
              {currentIndex + 1}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              টপিক: <strong className="text-slate-200">{currentQuestion.topic}</strong>
            </span>
          </div>
          <span className="text-xs text-slate-500">
            প্রশ্ন {currentIndex + 1} / {QUIZ_QUESTIONS.length}
          </span>
        </div>

        {/* Question Text */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-100 leading-relaxed">
            {currentQuestion.questionBn}
          </h3>

          {/* Code snippet if any */}
          {currentQuestion.codeSnippet && (
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 overflow-x-auto">
              <pre className="text-xs font-mono text-cyan-300">
                <code>{currentQuestion.codeSnippet}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Options */}
        <div className="space-y-2.5">
          {currentQuestion.options.map((opt, optIdx) => {
            const isThisSelected = selectedIdx === optIdx;
            const isCorrectAnswer = optIdx === currentQuestion.correctIndex;

            let optClasses = 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-200';

            // In Practice Mode: show feedback immediately upon selection
            // In Exam Mode: show feedback only after submission
            if ((mode === 'practice' && isAnswered) || isSubmitted) {
              if (isCorrectAnswer) {
                optClasses = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500';
              } else if (isThisSelected && !isCorrectAnswer) {
                optClasses = 'bg-red-950/80 border-red-500 text-red-200';
              }
            } else if (isThisSelected) {
              optClasses = 'bg-cyan-950/80 border-cyan-500 text-cyan-200 ring-1 ring-cyan-500';
            }

            return (
              <button
                key={optIdx}
                onClick={() => handleSelectAnswer(optIdx)}
                disabled={(mode === 'practice' && isAnswered) || isSubmitted}
                className={`w-full p-3.5 rounded-xl border text-left text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${optClasses}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-md bg-slate-800 text-slate-300 text-xs font-bold flex items-center justify-center shrink-0">
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>{opt}</span>
                </div>

                {((mode === 'practice' && isAnswered) || isSubmitted) && (
                  <>
                    {isCorrectAnswer && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                    {isThisSelected && !isCorrectAnswer && <XCircle className="w-4 h-4 text-red-400 shrink-0" />}
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Explanation in Practice Mode */}
        {mode === 'practice' && isAnswered && (
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5 text-xs">
            <span className="font-bold text-cyan-400 uppercase tracking-wider block">
              ব্যাখ্যা ও মূল ধারণা:
            </span>
            <p className="text-slate-300 leading-relaxed">
              {currentQuestion.explanationBn}
            </p>
          </div>
        )}

        {/* Navigation / Submit Buttons */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
          >
            পূর্ববর্তী
          </button>

          <div className="flex items-center gap-2">
            {mode === 'exam' && !isSubmitted && currentIndex === QUIZ_QUESTIONS.length - 1 ? (
              <button
                onClick={handleSubmitExam}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-lg shadow-emerald-900/30"
              >
                পরীক্ষা জমা দিন (Submit Test)
              </button>
            ) : (
              <button
                onClick={() => setCurrentIndex(prev => Math.min(QUIZ_QUESTIONS.length - 1, prev + 1))}
                disabled={currentIndex === QUIZ_QUESTIONS.length - 1}
                className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <span>পরবর্তী</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
