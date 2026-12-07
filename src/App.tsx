import { useState } from 'react';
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
import { UserStatsBar } from './components/UserStatsBar';
import { WebExploitLab } from './components/WebExploitLab';
import { LAB_MODULES } from './data/simulationData';
import { platformService } from './services/platformService';
import { LabId, Language, ProgressState, RoomId, UserProfile } from './types/cyber';

export function App() {
  const [activeLab, setActiveLab] = useState<LabId>('home');
  const [progress, setProgress] = useState<ProgressState>(() =>
    platformService.loadState()
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const lang = progress.lang;

  const handleChangeLang = (nextLang: Language) => {
    setProgress((prev) => platformService.updateLanguage(prev, nextLang));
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
    <div className="min-w-[1180px] min-h-screen w-full flex flex-col bg-[#0a0e17] text-slate-100">
      <CyberSecureNav
        activeLab={activeLab}
        lang={lang}
        profile={progress.profile}
        onNavigateLab={navigateLab}
        onScrollSection={handleScrollSection}
        onOpenAuthModal={() => setAuthModalOpen(true)}
      />

      {/* Persistent TryHackMe-Style User Stats Bar (Rank, XP, Solved Labs, Streak + Language Switcher) */}
      <UserStatsBar
        lang={lang}
        onChangeLang={handleChangeLang}
        progress={progress}
        onResetProgress={handleResetProgress}
      />

      {/* Interactive Rooms & Curriculum Switcher Toolbar */}
      {activeLab !== 'home' && (
        <div className="border-b border-[#00f0ff]/15 bg-[#070b13]">
          <div className="flex w-full flex-wrap items-center gap-2 px-6 lg:px-12 py-3.5">
            <button
              type="button"
              onClick={() => navigateLab('paths')}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeLab === 'paths'
                  ? 'bg-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/45'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              {lang === 'so' ? 'Jidadka Barashada' : 'Learning Paths'}
            </button>
            <button
              type="button"
              onClick={() => navigateLab('overview')}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeLab === 'overview'
                  ? 'bg-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/45'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              00. {lang === 'so' ? 'Manhajka' : 'Curriculum'}
            </button>
            {LAB_MODULES.map((mod) => {
              const active = activeLab === mod.id;
              const solved =
                progress.submittedFlags.includes(mod.id) ||
                progress.completedLabs.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => navigateLab(mod.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/45'
                      : solved
                        ? 'text-[#00ff66] border border-[#00ff66]/25 bg-[#00ff66]/5 hover:bg-[#00ff66]/10'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  <span>
                    {mod.index}.{' '}
                    {mod.id === 'network'
                      ? lang === 'so'
                        ? 'Shabakadda'
                        : 'Network'
                      : mod.id === 'webapp'
                        ? 'SQLi & XSS'
                        : mod.id === 'siem'
                          ? 'SIEM & Firewall'
                          : mod.id === 'phishing'
                            ? 'Phishing'
                            : mod.id === 'crypto'
                              ? 'Crypto & TLS'
                              : 'Capstone'}
                  </span>
                  {solved && (
                    <span className="text-[10px] font-mono text-[#00ff66]">✓</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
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

      <footer className="border-t border-[#00f0ff]/15 bg-[#070b13] py-6">
        <div className="flex w-full items-center justify-between gap-4 px-6 lg:px-12 text-sm text-slate-400">
          <span>Gaashaan Cyber Range · Learn • Protect • Defend</span>
          <span className="font-mono tabular-nums text-[#00f0ff]">
            {progress.submittedFlags.length} / 6 Flags · {progress.score} XP
          </span>
        </div>
      </footer>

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

