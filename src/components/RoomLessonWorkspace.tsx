import React, { useState } from 'react';
import {
  Award,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  HelpCircle,
  Lock,
  MailWarning,
  Monitor,
  Radar,
  Settings2,
  ShieldAlert,
  Terminal,
  ThumbsUp,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { ROOM_LESSONS } from '../data/roomLessons';
import { LAB_FLAG_CONFIGS, LAB_MODULES } from '../data/simulationData';
import { LabId, Language, ProgressState, RoomId, RoomTask, RoomTaskQuestion } from '../types/cyber';
import { LessonVisualDiagram } from './LessonVisualDiagram';

interface RoomLessonWorkspaceProps {
  roomId: RoomId;
  lang: Language;
  progress: ProgressState;
  onNavigateLab: (lab: LabId) => void;
  onAnswerQuestion: (
    questionId: string,
    taskId: string,
    allTaskQuestionIds: string[],
    xpReward: number
  ) => void;
  onCompleteTask: (taskId: string) => void;
  onSubmitFlag: (labId: RoomId, xpReward: number) => void;
  renderLab: (isSplitView: boolean) => React.ReactNode;
}

export const RoomLessonWorkspace: React.FC<RoomLessonWorkspaceProps> = ({
  roomId,
  lang,
  progress,
  onNavigateLab,
  onAnswerQuestion,
  onCompleteTask,
  onSubmitFlag,
  renderLab,
}) => {
  const tasks = ROOM_LESSONS[roomId] || [];
  const moduleMeta = LAB_MODULES.find((m) => m.id === roomId);
  const flagConfig = LAB_FLAG_CONFIGS[roomId];

  const [isLabOpen, setIsLabOpen] = useState<boolean>(false);
  const [roomSaved, setRoomSaved] = useState<boolean>(false);
  const [recommended, setRecommended] = useState<boolean>(false);
  const [roomOptionsOpen, setRoomOptionsOpen] = useState<boolean>(false);
  const [openTasks, setOpenTasks] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    if (tasks[0]) {
      init[tasks[0].id] = true;
    }
    return init;
  });
  const [questionInputs, setQuestionInputs] = useState<Record<string, string>>({});
  const [questionErrors, setQuestionErrors] = useState<Record<string, string>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});

  const isRoomFlagSolved = progress.submittedFlags.includes(roomId);

  const isQuestionSolved = (q: RoomTaskQuestion) =>
    progress.answeredQuestions.includes(q.id) ||
    (Boolean(q.isFlagQuestion) && isRoomFlagSolved);

  const isTaskCompleted = (task: RoomTask) => {
    if (progress.completedTasks.includes(task.id)) return true;
    if (task.includesFlagBox && isRoomFlagSolved) return true;
    if (
      task.questions.length > 0 &&
      task.questions.every((q) => isQuestionSolved(q))
    ) {
      return true;
    }
    return false;
  };

  const allQuestions = tasks.flatMap((t) => t.questions);
  const solvedQuestionsCount = allQuestions.filter((q) => isQuestionSolved(q)).length;
  const roomProgressPct =
    allQuestions.length > 0
      ? Math.round((solvedQuestionsCount / allQuestions.length) * 100)
      : 0;

  const toggleTask = (taskId: string) => {
    setOpenTasks((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const handleQuestionCheck = (
    e: React.FormEvent,
    task: RoomTask,
    q: RoomTaskQuestion
  ) => {
    e.preventDefault();
    const userAns = (questionInputs[q.id] || '').trim().toLowerCase();
    if (!userAns) return;

    const matched = q.acceptedAnswers.some((ans) => {
      const normalizedAns = ans.trim().toLowerCase();
      if (q.isFlagQuestion) {
        return userAns === normalizedAns;
      }
      return normalizedAns === userAns || userAns.includes(normalizedAns);
    });

    if (matched) {
      setQuestionErrors((prev) => ({ ...prev, [q.id]: '' }));
      const taskQIds = task.questions.map((item) => item.id);

      if (q.isFlagQuestion) {
        onAnswerQuestion(q.id, task.id, taskQIds, 0);
        onSubmitFlag(roomId, flagConfig.xpReward);
        onCompleteTask(task.id);
      } else {
        onAnswerQuestion(q.id, task.id, taskQIds, q.xpReward);
      }
    } else {
      setQuestionErrors((prev) => ({
        ...prev,
        [q.id]:
          lang === 'so'
            ? 'Jawaabtu ma saxna. Dib u eeg casharka sare ama guji Tusaale.'
            : 'Incorrect answer. Review the step-by-step explanation above or check the hint.',
      }));
    }
  };

  const openLabLabel =
    lang === 'so'
      ? 'Fur Lab-ka'
      : roomId === 'webapp' || roomId === 'phishing'
        ? 'View Site'
        : 'Open Lab';

  const closeLabLabel = lang === 'so' ? 'Xir Lab-ka' : 'Close Lab';

  const renderRoomEmblem = () => {
    if (roomId === 'network') return <Terminal className="h-8 w-8 text-[#88cc14]" aria-hidden="true" />;
    if (roomId === 'webapp') return <ShieldAlert className="h-8 w-8 text-[#ff4d79]" aria-hidden="true" />;
    if (roomId === 'siem') return <Radar className="h-8 w-8 text-[#38bdf8]" aria-hidden="true" />;
    if (roomId === 'phishing') return <MailWarning className="h-8 w-8 text-amber-400" aria-hidden="true" />;
    if (roomId === 'crypto') return <Lock className="h-8 w-8 text-[#88cc14]" aria-hidden="true" />;
    return <Award className="h-8 w-8 text-amber-300" aria-hidden="true" />;
  };

  return (
    <div className="min-h-screen w-full bg-[#f4f5f7]">
      {/* 1. Authentic TryHackMe Deep Navy Room Title Hero Banner (Scrolls naturally out of view when reading) */}
      <section
        aria-label={moduleMeta?.title[lang]}
        className="relative w-full overflow-hidden bg-gradient-to-r from-[#0e203d] via-[#13294d] to-[#0c1b35] text-white"
      >
        {/* Subtle TryHackMe Network / Globe Circuit Backdrop Art */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 260"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="880" cy="130" r="145" fill="none" stroke="#88cc14" strokeWidth="1.5" />
          <ellipse cx="880" cy="130" rx="80" ry="145" fill="none" stroke="#38bdf8" strokeWidth="1" />
          <ellipse cx="880" cy="130" rx="145" ry="52" fill="none" stroke="#38bdf8" strokeWidth="1" />
          <rect x="660" y="75" width="76" height="54" rx="6" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
          <rect x="1035" y="55" width="88" height="62" rx="6" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
          <rect x="1010" y="150" width="76" height="54" rx="6" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
        </svg>

        <div className="relative w-full px-4 lg:px-8 py-7 space-y-5">
          {/* Breadcrumb Path */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300">
            <button
              type="button"
              onClick={() => onNavigateLab('paths')}
              className="hover:text-white hover:underline transition-colors"
            >
              {lang === 'so' ? 'Jidadka Barashada' : 'Learning Paths'}
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigateLab('overview')}
              className="hover:text-white hover:underline transition-colors"
            >
              {moduleMeta?.track[lang]}
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-slate-100 font-semibold">
              {moduleMeta?.title[lang]}
            </span>
          </div>

          {/* Room Icon + Title + Subtitle + Stats */}
          <div className="flex items-start gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#2a4570] bg-[#162b4d] shadow-md shrink-0">
              {renderRoomEmblem()}
            </div>

            <div className="space-y-1.5 min-w-0">
              <h1 className="text-3xl font-extrabold tracking-tight text-white leading-tight">
                {moduleMeta?.title[lang]}
              </h1>
              <p className="text-[15px] text-slate-300 leading-relaxed max-w-4xl">
                {moduleMeta?.summary[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-medium text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                    <span className="w-1 h-1.5 rounded-sm bg-[#88cc14]" />
                    <span className="w-1 h-2.5 rounded-sm bg-[#88cc14]" />
                    <span className="w-1 h-3 rounded-sm bg-slate-500" />
                  </span>
                  <span>{moduleMeta?.track[lang]}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>{lang === 'so' ? '45 daqiiqo' : '45 min'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Users className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>
                    {tasks.length} {lang === 'so' ? 'Tasks' : 'Tasks'} · +{flagConfig.xpReward} XP
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* TryHackMe Action Buttons Row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigateLab('paths')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#324a70] bg-[#152847]/90 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Award className="h-3.5 w-3.5 text-[#88cc14]" aria-hidden="true" />
              <span>{lang === 'so' ? 'Shahaado' : 'Badge'}</span>
            </button>

            <button
              type="button"
              onClick={() => setRoomSaved((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                roomSaved
                  ? 'border-[#88cc14] bg-[#88cc14]/15 text-[#88cc14]'
                  : 'border-[#324a70] bg-[#152847]/90 text-slate-200 hover:border-slate-400 hover:text-white'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {roomSaved
                  ? lang === 'so'
                    ? 'Kaydsan'
                    : 'Saved'
                  : lang === 'so'
                    ? 'Kaydi Qolka'
                    : 'Save Room'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setRecommended((r) => !r)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                recommended
                  ? 'border-[#88cc14] bg-[#88cc14]/15 text-[#88cc14]'
                  : 'border-[#324a70] bg-[#152847]/90 text-slate-200 hover:border-slate-400 hover:text-white'
              }`}
            >
              <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                {recommended ? '9,187' : '9,186'} {lang === 'so' ? 'Ku tali' : 'Recommend'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsLabOpen((o) => !o)}
              className={`inline-flex items-center gap-1.5 rounded-md px-4 py-1.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                isLabOpen
                  ? 'border border-slate-500 bg-[#334155] text-white'
                  : 'bg-[#88cc14] text-[#0f172a] hover:brightness-95'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isLabOpen ? closeLabLabel : openLabLabel}</span>
            </button>

            {/* Switch Room Dropdown ("Options") */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={roomOptionsOpen}
                onClick={() => setRoomOptionsOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#324a70] bg-[#152847]/90 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'so' ? 'Qolalka Kale' : 'Switch Room'}</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {roomOptionsOpen && (
                <div className="absolute left-0 top-full mt-1.5 w-72 rounded-xl border border-[#2a3852] bg-[#161e2e] p-2 shadow-2xl z-50">
                  {LAB_MODULES.map((mod) => (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        setRoomOptionsOpen(false);
                        onNavigateLab(mod.id);
                      }}
                      className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                        mod.id === roomId
                          ? 'bg-[#88cc14]/15 text-[#88cc14]'
                          : 'text-slate-200 hover:bg-[#1f2b40] hover:text-white'
                      }`}
                    >
                      <span className="truncate">
                        {mod.index}. {mod.title[lang]}
                      </span>
                      {progress.submittedFlags.includes(mod.id) && (
                        <span className="font-mono text-[#88cc14] ml-2">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Slim Full-Width Room Progress Bar (Sticks cleanly at top when reading down) */}
      <div className="sticky top-0 z-30 w-full bg-[#161e2e] border-b border-slate-800">
        <div className="relative h-8 w-full overflow-hidden flex items-center justify-center px-6">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 bg-[#16a34a]/35 transition-all duration-300"
            style={{ width: `${roomProgressPct}%` }}
          />
          <div
            className="pointer-events-none absolute bottom-0 left-0 h-[3px] bg-[#88cc14] transition-all duration-300"
            style={{ width: `${roomProgressPct}%` }}
          />
          <span className="relative z-10 text-[13px] font-bold tabular-nums tracking-wide text-white">
            {lang === 'so'
              ? `Horumarka Qolka: ${roomProgressPct}%`
              : `Room progress: ${roomProgressPct}%`}
          </span>

          {isLabOpen && (
            <button
              type="button"
              onClick={() => setIsLabOpen(false)}
              className="absolute right-6 z-10 inline-flex items-center gap-1 rounded bg-[#334155] px-2.5 py-0.5 text-[11px] font-bold text-white hover:bg-[#475569]"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              <span>{closeLabLabel}</span>
            </button>
          )}
        </div>
      </div>

      {/* 3. Main Full-Width Spacious Lesson Workspace (Edge-to-Edge like TryHackMe) */}
      <div className="w-full px-3 lg:px-5 py-5">
        <div
          className={
            isLabOpen
              ? 'grid grid-cols-12 gap-5 items-start w-full'
              : 'w-full'
          }
        >
          {/* LESSON READING AREA: Full-Width White Task Accordions (TryHackMe Style) */}
          <section
            aria-label={lang === 'so' ? 'Qaybta Akhriska Casharka' : 'Lesson Reading Panel'}
            className={`${isLabOpen ? 'col-span-6' : 'w-full'} space-y-4`}
          >
            {tasks.map((task) => {
              const isOpen = Boolean(openTasks[task.id]);
              const taskDone = isTaskCompleted(task);

              return (
                <div
                  key={task.id}
                  className="w-full overflow-hidden rounded-lg border border-[#e2e8f0] bg-[#ffffff] shadow-sm"
                >
                  {/* TryHackMe Dark Slate-Navy Task Header Bar (#1c2538) */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleTask(task.id)}
                    className="w-full flex items-center justify-between gap-4 bg-[#1c2538] hover:bg-[#222d44] px-5 lg:px-7 py-4 text-left transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="text-[15px] font-bold text-[#e11d48] shrink-0 tabular-nums">
                        Task {task.taskNumber}
                      </span>

                      {taskDone ? (
                        <span
                          className="flex h-5 w-5 items-center justify-center rounded-full bg-[#16a34a] text-white shrink-0"
                          aria-label="Completed"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                        </span>
                      ) : (
                        <span
                          className="h-5 w-5 rounded-full border-2 border-[#64748b] bg-transparent shrink-0"
                          aria-label="Incomplete"
                        />
                      )}

                      <span className="text-[16px] font-bold text-white truncate">
                        {task.title[lang]}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span
                        className={`text-xs font-semibold ${
                          taskDone ? 'text-[#4ade80]' : 'text-slate-300'
                        }`}
                      >
                        {taskDone
                          ? lang === 'so'
                            ? 'Dhammaystiran'
                            : 'Completed'
                          : `${task.questions.length} ${
                              lang === 'so'
                                ? "Su'aal"
                                : task.questions.length === 1
                                  ? 'Question'
                                  : 'Questions'
                            }`}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-slate-300" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-slate-300" aria-hidden="true" />
                      )}
                    </div>
                  </button>

                  {/* Expanded Crisp White Reading Area with TryHackMe Left Status Border (4px Red -> Green) */}
                  {isOpen && (
                    <div
                      className={`border-l-4 ${
                        taskDone ? 'border-l-[#16a34a]' : 'border-l-[#dc2626]'
                      } bg-[#ffffff] text-[#1e293b] px-6 lg:px-9 py-6 space-y-6`}
                    >
                      {/* Top-Right View Site / Open Lab Button inside Task Body */}
                      <div className="flex items-start justify-between gap-6">
                        <p className="text-[16px] text-[#1e293b] leading-[1.8] flex-1">
                          {task.summary[lang]}
                        </p>

                        {!isLabOpen && (
                          <button
                            type="button"
                            onClick={() => setIsLabOpen(true)}
                            className="inline-flex items-center gap-2 rounded-md bg-[#88cc14] px-4 py-2 text-sm font-bold text-[#0f172a] hover:brightness-95 transition-all whitespace-nowrap shrink-0"
                          >
                            <Monitor className="h-4 w-4" aria-hidden="true" />
                            <span>{openLabLabel}</span>
                          </button>
                        )}
                      </div>

                      {/* Clean White Visual Diagram */}
                      <LessonVisualDiagram
                        type={task.diagramType}
                        lang={lang}
                        theme="light"
                      />

                      {/* Spacious Direct-on-White Step-by-Step Explanations (Exact TryHackMe Reading Flow) */}
                      <div className="space-y-6">
                        {task.steps.map((step) => (
                          <div key={step.stepNumber} className="w-full space-y-2.5">
                            <h3 className="text-[17px] font-bold text-[#0f172a]">
                              <span className="text-[#0284c7] font-mono mr-2 tabular-nums">
                                {lang === 'so'
                                  ? `Tallaabada ${step.stepNumber}:`
                                  : `Step ${step.stepNumber}:`}
                              </span>
                              {step.title[lang]}
                            </h3>
                            <p className="text-[16px] text-[#1e293b] leading-[1.8]">
                              {step.body[lang]}
                            </p>
                            {step.codeSnippet && (
                              <pre className="mt-2 w-full overflow-x-auto rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-5 py-3.5 font-mono text-sm text-[#0f172a]">
                                {step.codeSnippet}
                              </pre>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Full-Width TryHackMe-Style Comparison Table */}
                      {task.comparisonTable && (
                        <div className="w-full overflow-x-auto rounded-md border border-[#e2e8f0] bg-[#ffffff]">
                          <table className="w-full text-left border-collapse bg-[#ffffff]">
                            <thead className="bg-[#ffffff] border-b border-[#e2e8f0]">
                              <tr>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#475569] w-[240px] lg:w-[290px] border-r border-[#e2e8f0]">
                                  {task.comparisonTable.headers[0][lang]}
                                </th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">
                                  {task.comparisonTable.headers[1][lang]}
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e2e8f0] bg-[#ffffff]">
                              {task.comparisonTable.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="bg-[#ffffff]">
                                  <td className="px-6 py-4 text-[15.5px] font-bold text-[#1e293b] align-top bg-[#ffffff] border-r border-[#e2e8f0]">
                                    {row.label[lang]}
                                  </td>
                                  <td className="px-6 py-4 text-[15.5px] text-[#1e293b] leading-[1.75] bg-[#ffffff]">
                                    {row.description[lang]}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* TryHackMe "Answer the questions below" Section */}
                      {task.questions.length > 0 && (
                        <div className="w-full pt-2 space-y-6">
                          <div className="flex items-center gap-4">
                            <h4 className="text-[16px] font-bold text-[#dc2626] whitespace-nowrap">
                              {lang === 'so'
                                ? "Ka jawaab su'aalaha hoose"
                                : 'Answer the questions below'}
                            </h4>
                            <div className="h-px flex-1 bg-[#e2e8f0]" />
                          </div>

                          <div className="space-y-6">
                            {task.questions.map((q) => {
                              const answered = isQuestionSolved(q);
                              const errMsg = questionErrors[q.id];
                              const showHint = revealedHints[q.id];
                              const displayValue =
                                answered && q.isFlagQuestion && !questionInputs[q.id]
                                  ? flagConfig.flag
                                  : questionInputs[q.id] || '';

                              return (
                                <div key={q.id} className="space-y-2.5">
                                  <p className="text-[15.5px] font-medium text-[#1e293b]">
                                    {q.prompt[lang]}
                                  </p>

                                  <form
                                    onSubmit={(e) => handleQuestionCheck(e, task, q)}
                                    className="flex items-center gap-3.5"
                                  >
                                    <input
                                      type="text"
                                      readOnly={answered}
                                      value={displayValue}
                                      onChange={(e) => {
                                        const val = e.target.value;
                                        setQuestionInputs((prev) => ({
                                          ...prev,
                                          [q.id]: val,
                                        }));
                                        if (errMsg) {
                                          setQuestionErrors((prev) => ({
                                            ...prev,
                                            [q.id]: '',
                                          }));
                                        }
                                      }}
                                      placeholder={q.placeholder[lang]}
                                      aria-label={q.prompt[lang]}
                                      className={`flex-1 rounded-md border px-4 py-3 font-mono text-[15px] transition-colors focus:outline-none ${
                                        answered
                                          ? 'border-[#16a34a] bg-[#ffffff] text-[#15803d] font-semibold'
                                          : 'border-[#cbd5e1] bg-[#ffffff] text-[#1e293b] placeholder:text-slate-400 focus:border-[#88cc14]'
                                      }`}
                                    />

                                    <button
                                      type="submit"
                                      disabled={answered}
                                      className={`w-48 inline-flex items-center justify-center gap-2 rounded-md border-2 px-5 py-3 text-[15px] font-bold transition-all whitespace-nowrap shrink-0 ${
                                        answered
                                          ? 'border-[#16a34a] bg-[#16a34a] text-white cursor-default'
                                          : 'border-[#88cc14] bg-[#ffffff] text-[#1e293b] hover:bg-[#88cc14]/15'
                                      }`}
                                    >
                                      {answered ? (
                                        <>
                                          <Check
                                            className="h-4 w-4 stroke-[3]"
                                            aria-hidden="true"
                                          />
                                          <span>{lang === 'so' ? 'Sax' : 'Correct'}</span>
                                        </>
                                      ) : (
                                        <span>{lang === 'so' ? 'Hubi' : 'Check'}</span>
                                      )}
                                    </button>
                                  </form>

                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    {!answered && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setRevealedHints((prev) => ({
                                            ...prev,
                                            [q.id]: !prev[q.id],
                                          }))
                                        }
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:underline"
                                      >
                                        <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>
                                          {lang === 'so' ? 'Muuji Tusaale' : 'Show Hint'}
                                        </span>
                                      </button>
                                    )}
                                    {answered && (
                                      <span className="text-xs font-semibold text-[#16a34a]">
                                        {lang === 'so'
                                          ? `Jawaab sax ah (+${q.isFlagQuestion ? flagConfig.xpReward : q.xpReward} XP)`
                                          : `Correct! (+${q.isFlagQuestion ? flagConfig.xpReward : q.xpReward} XP)`}
                                      </span>
                                    )}
                                  </div>

                                  {showHint && !answered && (
                                    <p className="rounded-md border border-[#e2e8f0] bg-[#ffffff] px-4 py-3 text-sm text-[#1e293b]">
                                      <strong className="text-amber-700 mr-1">
                                        {lang === 'so' ? 'Tusaale:' : 'Hint:'}
                                      </strong>
                                      {q.hint[lang]}
                                    </p>
                                  )}

                                  {errMsg && !answered && (
                                    <div className="flex items-center gap-1.5 text-sm font-semibold text-[#dc2626]">
                                      <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                                      <span>{errMsg}</span>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          {/* RIGHT PANE: Dark Interactive Lab Console (Opened on Demand via Open Lab / View Site) */}
          {isLabOpen && (
            <aside
              aria-label={lang === 'so' ? 'Konsoolka Tababarka' : 'Interactive Lab Console'}
              className="col-span-6 sticky top-12 max-h-[calc(100vh-4rem)] overflow-y-auto pr-1.5 space-y-6 rounded-xl bg-[#0b101b] p-5 border border-slate-800 shadow-lg"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#88cc14]">
                  {lang === 'so' ? 'Goobta Tababarka Tooska ah' : 'Interactive Lab Machine'}
                </span>
                <button
                  type="button"
                  onClick={() => setIsLabOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#161e2e] px-3 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{closeLabLabel}</span>
                </button>
              </div>
              {renderLab(true)}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};
