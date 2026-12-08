import { useEffect, useState } from 'react';
import { AuthProfileModal } from './components/AuthProfileModal';
import { CapstoneMission } from './components/CapstoneMission';
import { CryptoLab } from './components/CryptoLab';
import { CyberSecureHome } from './components/CyberSecureHome';
import { CyberSecureNav } from './components/CyberSecureNav';
import { LearningPathsSection } from './components/LearningPathsSection';
import { NetworkTerminalLab } from './components/NetworkTerminalLab';
import { OverviewStage } from './components/OverviewStage';
import { PhishingForensicsLab } from './components/PhishingForensicsLab';
import { RoomLessonWorkspace } from './components/RoomLessonWorkspace';
import { SiemSocLab } from './components/SiemSocLab';
import { WebExploitLab } from './components/WebExploitLab';
import { platformService } from './services/platformService';
import { LabId, Language, ProgressState, RoomId, ThemeMode, UserProfile } from './types/cyber';

export function App() {
  const [activeLab, setActiveLab] = useState<LabId>('home');
  const [progress, setProgress] = useState<ProgressState>(() =>
    platformService.loadState()
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const lang = progress.lang;
  const isDark = progress.themeMode === 'dark';

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleToggleFullscreen = () => {
    const next = !isFullscreen;
    setIsFullscreen(next);
    if (next) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // Fallback: layout expands to full distraction-free viewport even inside iframe
      });
    } else if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleChangeLang = (nextLang: Language) => {
    setProgress((prev) => platformService.updateLanguage(prev, nextLang));
  };

  const handleToggleThemeMode = (mode: ThemeMode) => {
    setProgress((prev) => platformService.setThemeMode(prev, mode));
  };

  const handleToggleSoundEffects = () => {
    setProgress((prev) => platformService.toggleSoundEffects(prev));
  };

  const handleToggleSaveRoom = (roomId: RoomId) => {
    setProgress((prev) => platformService.toggleSavedRoom(prev, roomId));
  };

  const handleSaveProfile = (profile: UserProfile) => {
    setProgress((prev) => platformService.saveProfile(prev, profile));
  };

  const handleSignOut = () => {
    setProgress((prev) => platformService.signOutProfile(prev));
  };

  const handleCompleteObjective = (objectiveId: string) => {
    setProgress((prev) => platformService.completeObjective(prev, objectiveId));
  };

  const handleAnswerQuestion = (
    questionId: string,
    taskId: string,
    allTaskQuestionIds: string[],
    xpReward: number
  ) => {
    setProgress((prev) =>
      platformService.answerTaskQuestion(
        prev,
        questionId,
        taskId,
        allTaskQuestionIds,
        xpReward
      )
    );
  };

  const handleCompleteTask = (taskId: string) => {
    setProgress((prev) => platformService.markTaskCompleted(prev, taskId));
  };

  const handleSubmitFlag = (labId: RoomId, xpReward: number) => {
    setProgress((prev) => platformService.submitLabFlag(prev, labId, xpReward));
  };

  const handleUnlockHint = (labId: RoomId, hintCost: number) => {
    setProgress((prev) => platformService.unlockLabHint(prev, labId, hintCost));
  };

  const handleResetProgress = () => {
    setProgress((prev) => platformService.resetProgress(true, prev));
  };

  const handleScrollSection = (sectionId: string) => {
    if (activeLab !== 'home') {
      setActiveLab('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateLab = (lab: LabId) => {
    setActiveLab(lab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`min-h-screen w-full flex flex-col transition-colors duration-200 ${
        isDark ? 'bg-[#111827] text-slate-100' : 'bg-[#f4f5f7] text-[#1e293b]'
      }`}
    >
      {!isFullscreen && (
        <CyberSecureNav
          activeLab={activeLab}
          lang={lang}
          progress={progress}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          onNavigateLab={navigateLab}
          onScrollSection={handleScrollSection}
          onOpenAuthModal={() => setAuthModalOpen(true)}
          onChangeLang={handleChangeLang}
          onToggleThemeMode={handleToggleThemeMode}
          onToggleSoundEffects={handleToggleSoundEffects}
          onResetProgress={handleResetProgress}
        />
      )}

      <main className="flex-1">
        {activeLab === 'home' && (
          <CyberSecureHome
            lang={lang}
            progress={progress}
            onNavigateLab={navigateLab}
            onOpenAuthModal={() => setAuthModalOpen(true)}
          />
        )}

        {activeLab === 'paths' && (
          <LearningPathsSection
            lang={lang}
            progress={progress}
            onSelectLab={navigateLab}
          />
        )}

        {activeLab === 'overview' && (
          <OverviewStage
            lang={lang}
            progress={progress}
            onSelectLab={navigateLab}
          />
        )}

        {activeLab === 'network' && (
          <RoomLessonWorkspace
            key="network"
            roomId="network"
            lang={lang}
            progress={progress}
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
            onToggleSaveRoom={handleToggleSaveRoom}
            onNavigateLab={navigateLab}
            onAnswerQuestion={handleAnswerQuestion}
            onCompleteTask={handleCompleteTask}
            onSubmitFlag={handleSubmitFlag}
            renderLab={(isSplitView) => (
              <NetworkTerminalLab
                lang={lang}
                completedObjectives={progress.completedObjectives}
                isSolved={progress.submittedFlags.includes('network')}
                hintUnlocked={progress.unlockedHints.includes('network')}
                compactLayout={isSplitView}
                onCompleteObjective={handleCompleteObjective}
                onSubmitFlag={handleSubmitFlag}
                onUnlockHint={handleUnlockHint}
              />
            )}
          />
        )}

        {activeLab === 'webapp' && (
          <RoomLessonWorkspace
            key="webapp"
            roomId="webapp"
            lang={lang}
            progress={progress}
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
            onToggleSaveRoom={handleToggleSaveRoom}
            onNavigateLab={navigateLab}
            onAnswerQuestion={handleAnswerQuestion}
            onCompleteTask={handleCompleteTask}
            onSubmitFlag={handleSubmitFlag}
            renderLab={(isSplitView) => (
              <WebExploitLab
                lang={lang}
                completedObjectives={progress.completedObjectives}
                isSolved={progress.submittedFlags.includes('webapp')}
                hintUnlocked={progress.unlockedHints.includes('webapp')}
                compactLayout={isSplitView}
                onCompleteObjective={handleCompleteObjective}
                onSubmitFlag={handleSubmitFlag}
                onUnlockHint={handleUnlockHint}
              />
            )}
          />
        )}

        {activeLab === 'siem' && (
          <RoomLessonWorkspace
            key="siem"
            roomId="siem"
            lang={lang}
            progress={progress}
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
            onToggleSaveRoom={handleToggleSaveRoom}
            onNavigateLab={navigateLab}
            onAnswerQuestion={handleAnswerQuestion}
            onCompleteTask={handleCompleteTask}
            onSubmitFlag={handleSubmitFlag}
            renderLab={(isSplitView) => (
              <SiemSocLab
                lang={lang}
                completedObjectives={progress.completedObjectives}
                isSolved={progress.submittedFlags.includes('siem')}
                hintUnlocked={progress.unlockedHints.includes('siem')}
                compactLayout={isSplitView}
                onCompleteObjective={handleCompleteObjective}
                onSubmitFlag={handleSubmitFlag}
                onUnlockHint={handleUnlockHint}
              />
            )}
          />
        )}

        {activeLab === 'phishing' && (
          <RoomLessonWorkspace
            key="phishing"
            roomId="phishing"
            lang={lang}
            progress={progress}
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
            onToggleSaveRoom={handleToggleSaveRoom}
            onNavigateLab={navigateLab}
            onAnswerQuestion={handleAnswerQuestion}
            onCompleteTask={handleCompleteTask}
            onSubmitFlag={handleSubmitFlag}
            renderLab={(isSplitView) => (
              <PhishingForensicsLab
                lang={lang}
                completedObjectives={progress.completedObjectives}
                isSolved={progress.submittedFlags.includes('phishing')}
                hintUnlocked={progress.unlockedHints.includes('phishing')}
                compactLayout={isSplitView}
                onCompleteObjective={handleCompleteObjective}
                onSubmitFlag={handleSubmitFlag}
                onUnlockHint={handleUnlockHint}
              />
            )}
          />
        )}

        {activeLab === 'crypto' && (
          <RoomLessonWorkspace
            key="crypto"
            roomId="crypto"
            lang={lang}
            progress={progress}
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
            onToggleSaveRoom={handleToggleSaveRoom}
            onNavigateLab={navigateLab}
            onAnswerQuestion={handleAnswerQuestion}
            onCompleteTask={handleCompleteTask}
            onSubmitFlag={handleSubmitFlag}
            renderLab={(isSplitView) => (
              <CryptoLab
                lang={lang}
                completedObjectives={progress.completedObjectives}
                isSolved={progress.submittedFlags.includes('crypto')}
                hintUnlocked={progress.unlockedHints.includes('crypto')}
                compactLayout={isSplitView}
                onCompleteObjective={handleCompleteObjective}
                onSubmitFlag={handleSubmitFlag}
                onUnlockHint={handleUnlockHint}
              />
            )}
          />
        )}

        {activeLab === 'capstone' && (
          <RoomLessonWorkspace
            key="capstone"
            roomId="capstone"
            lang={lang}
            progress={progress}
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
            onToggleSaveRoom={handleToggleSaveRoom}
            onNavigateLab={navigateLab}
            onAnswerQuestion={handleAnswerQuestion}
            onCompleteTask={handleCompleteTask}
            onSubmitFlag={handleSubmitFlag}
            renderLab={(isSplitView) => (
              <CapstoneMission
                lang={lang}
                completedObjectives={progress.completedObjectives}
                isSolved={progress.submittedFlags.includes('capstone')}
                hintUnlocked={progress.unlockedHints.includes('capstone')}
                compactLayout={isSplitView}
                onCompleteObjective={handleCompleteObjective}
                onSubmitFlag={handleSubmitFlag}
                onUnlockHint={handleUnlockHint}
              />
            )}
          />
        )}
      </main>

      {!isFullscreen && (
        <footer className="border-t border-[#243045] bg-[#161e2e] py-5">
          <div className="flex w-full items-center justify-between gap-4 px-4 lg:px-8 text-sm text-slate-400">
            <span>Gaashaan Cyber Range · Learn • Protect • Defend</span>
            <span className="font-mono tabular-nums text-[#88cc14]">
              {progress.submittedFlags.length} / 6 Flags · {progress.score} XP
            </span>
          </div>
        </footer>
      )}

      <AuthProfileModal
        key={progress.profile?.username || 'guest'}
        isOpen={authModalOpen}
        lang={lang}
        currentProfile={progress.profile}
        onClose={() => setAuthModalOpen(false)}
        onSaveProfile={handleSaveProfile}
        onSignOut={handleSignOut}
      />
    </div>
  );
}

export default App;
