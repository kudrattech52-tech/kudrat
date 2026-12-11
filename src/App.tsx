import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ProgramViewer } from './components/ProgramViewer';
import { TheoryViewer } from './components/TheoryViewer';
import { AlgorithmViewer } from './components/AlgorithmViewer';
import { FlowchartViewer } from './components/FlowchartViewer';
import { FlowchartBuilder } from './components/FlowchartBuilder';
import { OutputPredictor } from './components/OutputPredictor';
import { SmartTricksViewer } from './components/SmartTricksViewer';
import { QuestionBankViewer } from './components/QuestionBankViewer';
import { QuizArena } from './components/QuizArena';
import { AchievementsArena } from './components/AchievementsArena';
import { AchievementCelebrationModal } from './components/AchievementCelebrationModal';
import { PdfStudySheetGenerator } from './components/PdfStudySheetGenerator';
import { AiTutorModal } from './components/AiTutorModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { loadUserProgress, saveUserProgress } from './utils/storage';
import { UserProgress, AchievementBadge } from './types';
import { evaluateBadges, ACHIEVEMENTS_LIST } from './data/achievementsData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [syllabusScope, setSyllabusScope] = useState<'Common' | 'HSC' | 'Alim' | 'ALL'>('ALL');
  const [progress, setProgress] = useState<UserProgress>(loadUserProgress);
  const [aiTutorOpen, setAiTutorOpen] = useState(false);
  const [aiTutorInitialCode, setAiTutorInitialCode] = useState('');
  const [celebrationBadge, setCelebrationBadge] = useState<AchievementBadge | null>(null);

  // Evaluate badges whenever progress updates
  const { unlockedCount, totalXp, levelInfo, newBadgesToUnlock } = evaluateBadges(progress);

  // Check for newly earned badges and trigger celebration
  useEffect(() => {
    if (newBadgesToUnlock.length > 0) {
      const firstNewId = newBadgesToUnlock[0];
      const matchedBadge = ACHIEVEMENTS_LIST.find(b => b.id === firstNewId);
      
      const updatedBadgeIds = Array.from(new Set([...progress.unlockedBadgeIds, ...newBadgesToUnlock]));
      const updatedTimestamps = { ...progress.unlockedBadgeTimestamps };
      newBadgesToUnlock.forEach(id => {
        if (!updatedTimestamps[id]) {
          updatedTimestamps[id] = Date.now();
        }
      });

      setProgress(prev => ({
        ...prev,
        unlockedBadgeIds: updatedBadgeIds,
        unlockedBadgeTimestamps: updatedTimestamps,
      }));

      if (matchedBadge) {
        setCelebrationBadge(matchedBadge);
      }
    }
  }, [newBadgesToUnlock, progress.unlockedBadgeIds, progress.unlockedBadgeTimestamps]);

  // Persist progress changes to localStorage
  useEffect(() => {
    saveUserProgress(progress);
  }, [progress]);

  const toggleProgramComplete = (id: number) => {
    setProgress(prev => {
      const exists = prev.completedProgramIds.includes(id);
      const updated = exists
        ? prev.completedProgramIds.filter(item => item !== id)
        : [...prev.completedProgramIds, id];
      return { ...prev, completedProgramIds: updated };
    });
  };

  const toggleProgramBookmark = (id: number) => {
    setProgress(prev => {
      const exists = prev.bookmarkedProgramIds.includes(id);
      const updated = exists
        ? prev.bookmarkedProgramIds.filter(item => item !== id)
        : [...prev.bookmarkedProgramIds, id];
      return { ...prev, bookmarkedProgramIds: updated };
    });
  };

  const incrementActivity = (key: keyof UserProgress['activityCounts']) => {
    setProgress(prev => ({
      ...prev,
      activityCounts: {
        ...prev.activityCounts,
        [key]: (prev.activityCounts[key] || 0) + 1,
      },
    }));
  };

  const handleRecordQuizScore = (score: number, total: number, mode: 'practice' | 'exam') => {
    const percentage = Math.round((score / total) * 100);
    setProgress(prev => ({
      ...prev,
      quizHistory: [
        {
          id: String(Date.now()),
          timestamp: Date.now(),
          mode,
          score,
          total,
          percentage,
        },
        ...prev.quizHistory,
      ],
    }));
  };

  const handleOpenAiTutorWithCode = (code: string) => {
    setAiTutorInitialCode(code);
    setAiTutorOpen(true);
  };

  const handleSelectProgramFromAnywhere = (progId: number) => {
    setActiveTab('programs');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-bengali selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        syllabusScope={syllabusScope}
        onChangeSyllabusScope={setSyllabusScope}
        onOpenPdfGenerator={() => {
          incrementActivity('pdfExportCount');
          setActiveTab('pdf');
        }}
        onOpenAiTutor={() => {
          setAiTutorInitialCode('');
          setAiTutorOpen(true);
        }}
        unlockedBadgeCount={unlockedCount}
        totalXp={totalXp}
        levelNumber={levelInfo.levelNumber}
      />

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'dashboard' && (
          <Dashboard
            progress={progress}
            onNavigateTab={setActiveTab}
            onSelectProgram={handleSelectProgramFromAnywhere}
            onOpenPdfGenerator={() => {
              incrementActivity('pdfExportCount');
              setActiveTab('pdf');
            }}
            onOpenAiTutor={() => {
              setAiTutorInitialCode('');
              setAiTutorOpen(true);
            }}
          />
        )}

        {activeTab === 'achievements' && (
          <AchievementsArena
            progress={progress}
            onNavigateTab={setActiveTab}
            onSelectProgram={handleSelectProgramFromAnywhere}
          />
        )}

        {activeTab === 'programs' && (
          <ProgramViewer
            completedProgramIds={progress.completedProgramIds}
            bookmarkedProgramIds={progress.bookmarkedProgramIds}
            onToggleComplete={toggleProgramComplete}
            onToggleBookmark={toggleProgramBookmark}
            onOpenAiTutorWithCode={handleOpenAiTutorWithCode}
          />
        )}

        {activeTab === 'theory' && <TheoryViewer />}

        {activeTab === 'algorithms' && <AlgorithmViewer />}

        {activeTab === 'flowcharts' && (
          <FlowchartViewer onSelectProgram={handleSelectProgramFromAnywhere} />
        )}

        {activeTab === 'flowchart_builder' && (
          <FlowchartBuilder
            onFlowchartValidated={() => incrementActivity('flowchartBuiltCount')}
          />
        )}

        {activeTab === 'predict' && (
          <OutputPredictor
            onCorrectPrediction={() => incrementActivity('outputPredictionsCorrect')}
          />
        )}

        {activeTab === 'tricks' && <SmartTricksViewer />}

        {activeTab === 'questions' && <QuestionBankViewer />}

        {activeTab === 'quiz' && (
          <QuizArena onRecordScore={handleRecordQuizScore} />
        )}

        {activeTab === 'pdf' && (
          <PdfStudySheetGenerator
            onBackToApp={() => setActiveTab('dashboard')}
            onPdfExported={() => incrementActivity('pdfExportCount')}
          />
        )}
      </main>

      {/* Bengali AI Tutor Modal */}
      <AiTutorModal
        isOpen={aiTutorOpen}
        onClose={() => setAiTutorOpen(false)}
        initialCode={aiTutorInitialCode}
        initialAction={aiTutorInitialCode ? 'explain_code' : 'ask_concept'}
        onAiQuerySubmitted={() => incrementActivity('aiQueriesCount')}
      />

      {/* Achievement Celebration Modal */}
      <AchievementCelebrationModal
        badge={celebrationBadge}
        onClose={() => setCelebrationBadge(null)}
        onViewAllBadges={() => {
          setCelebrationBadge(null);
          setActiveTab('achievements');
        }}
      />

      {/* Offline Status Toast */}
      <OfflineIndicator />

      {/* Footer (hidden on print) */}
      <footer className="no-print mt-auto border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 ICT Programming Master – HSC & Alim | জাতীয় শিক্ষাক্রম বোর্ড অধ্যায় ৫ প্রস্তুতি</p>
          <div className="flex items-center gap-4 text-slate-400">
            <button
              onClick={() => setActiveTab('achievements')}
              className="text-amber-400 hover:underline cursor-pointer flex items-center gap-1 font-semibold"
            >
              <span>লেভেল {levelInfo.levelNumber}: {levelInfo.titleBn}</span>
              <span className="font-mono text-cyan-400">({totalXp} XP)</span>
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveTab('pdf')}
              className="text-cyan-400 hover:underline cursor-pointer"
            >
              PDF স্টাডি শিট
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
