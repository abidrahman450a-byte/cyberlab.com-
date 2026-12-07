import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Monitor,
  X,
  XCircle,
} from 'lucide-react';
import { ROOM_LESSONS } from '../data/roomLessons';
import { LAB_FLAG_CONFIGS, LAB_MODULES } from '../data/simulationData';
import { Language, ProgressState, RoomId, RoomTask, RoomTaskQuestion } from '../types/cyber';
import { LessonVisualDiagram } from './LessonVisualDiagram';

interface RoomLessonWorkspaceProps {
  roomId: RoomId;
  lang: Language;
  progress: ProgressState;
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
  onAnswerQuestion,
  onCompleteTask,
  onSubmitFlag,
  renderLab,
}) => {
  const tasks = ROOM_LESSONS[roomId] || [];
  const moduleMeta = LAB_MODULES.find((m) => m.id === roomId);
  const flagConfig = LAB_FLAG_CONFIGS[roomId];

  // TryHackMe-exact layout: spacious full-width reading workspace by default; Open Lab / View Site opens side-by-side console
  const [isLabOpen, setIsLabOpen] = useState<boolean>(false);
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

  return (
    <div className="min-h-screen w-full bg-[#f4f5f7]">
      {/* 1. Full-Width Slim Dark Room Progress Bar (Exact TryHackMe Style) */}
      <div className="w-full bg-[#161e2e] border-b border-slate-800">
        <div className="relative h-8 w-full overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-y-0 left-0 bg-[#16a34a]/40 transition-all duration-300"
            style={{ width: `${roomProgressPct}%` }}
          />
          <div
            className="absolute bottom-0 left-0 h-[3px] bg-[#88cc14] transition-all duration-300"
            style={{ width: `${roomProgressPct}%` }}
          />
          <span className="relative z-10 text-[13px] font-bold tabular-nums tracking-wide text-white">
            {lang === 'so'
              ? `Horumarka Qolka: ${roomProgressPct}%`
              : `Room progress: ${roomProgressPct}%`}
          </span>
        </div>
      </div>

      {/* 2. Spacious TryHackMe Room Header Strip */}
      <div className="w-full bg-[#1c2538] border-b border-slate-800/80">
        <div className="w-full px-6 lg:px-14 py-6 flex items-center justify-between gap-6">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-mono font-semibold text-[#94a3b8]">
              {moduleMeta?.index}. {moduleMeta?.track[lang]} ·{' '}
              {tasks.filter((t) => isTaskCompleted(t)).length}/{tasks.length}{' '}
              {lang === 'so' ? 'Tasks La Dhammeeyay' : 'Tasks Completed'}
            </p>
            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-white leading-snug">
              {moduleMeta?.title[lang]}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setIsLabOpen((open) => !open)}
            className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold transition-all whitespace-nowrap shrink-0 shadow-sm ${
              isLabOpen
                ? 'bg-[#334155] text-white border border-slate-500 hover:bg-[#475569]'
                : 'bg-[#88cc14] text-[#0f172a] hover:brightness-95'
            }`}
          >
            {isLabOpen ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                <span>{closeLabLabel}</span>
              </>
            ) : (
              <>
                <Monitor className="h-4 w-4" aria-hidden="true" />
                <span>{openLabLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3. Main Full-Width Room Content (Spacious Reading Layout by Default, Split View Only When Lab Is Open) */}
      <div className="w-full px-6 lg:px-14 py-8">
        <div
          className={
            isLabOpen
              ? 'grid grid-cols-12 gap-8 items-start w-full'
              : 'w-full'
          }
        >
          {/* LESSON READING AREA: Spacious White Task Accordions (TryHackMe Style) */}
          <section
            aria-label={lang === 'so' ? 'Qaybta Akhriska Casharka' : 'Lesson Reading Panel'}
            className={`${isLabOpen ? 'col-span-6' : 'w-full'} space-y-5`}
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
                    className="w-full flex items-center justify-between gap-4 bg-[#1c2538] hover:bg-[#222d44] px-6 lg:px-8 py-4 text-left transition-colors"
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
                      } bg-[#ffffff] text-[#1e293b] px-7 lg:px-12 py-8 space-y-8`}
                    >
                      {/* Top-Right View Site / Open Lab Button inside Task Body */}
                      <div className="flex items-start justify-between gap-6">
                        <p className="text-[16px] lg:text-[17px] text-[#1e293b] leading-[1.85] flex-1">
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

                      {/* Spacious Step-by-Step Sequential Explanations */}
                      <div className="space-y-6">
                        {task.steps.map((step) => (
                          <div
                            key={step.stepNumber}
                            className="w-full rounded-lg border border-[#e2e8f0] bg-[#ffffff] p-6 lg:p-8 space-y-3"
                          >
                            <h3 className="text-[17px] lg:text-[18px] font-bold text-[#1e293b]">
                              <span className="text-[#0284c7] font-mono mr-2 tabular-nums">
                                {lang === 'so'
                                  ? `Tallaabada ${step.stepNumber}:`
                                  : `Step ${step.stepNumber}:`}
                              </span>
                              {step.title[lang]}
                            </h3>
                            <p className="text-[16px] text-[#1e293b] leading-[1.85]">
                              {step.body[lang]}
                            </p>
                            {step.codeSnippet && (
                              <pre className="mt-3 w-full overflow-x-auto rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-5 py-4 font-mono text-sm text-[#0f172a]">
                                {step.codeSnippet}
                              </pre>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Spacious TryHackMe-Style Comparison Table */}
                      {task.comparisonTable && (
                        <div className="w-full overflow-x-auto rounded-lg border border-[#e2e8f0] bg-[#ffffff]">
                          <table className="w-full text-left border-collapse bg-[#ffffff]">
                            <thead className="bg-[#ffffff] border-b border-[#e2e8f0]">
                              <tr>
                                <th className="px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#475569] w-[260px] lg:w-[300px] border-r border-[#e2e8f0]">
                                  {task.comparisonTable.headers[0][lang]}
                                </th>
                                <th className="px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">
                                  {task.comparisonTable.headers[1][lang]}
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e2e8f0] bg-[#ffffff]">
                              {task.comparisonTable.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="bg-[#ffffff]">
                                  <td className="px-7 py-5 text-[15.5px] font-bold text-[#1e293b] align-top bg-[#ffffff] border-r border-[#e2e8f0]">
                                    {row.label[lang]}
                                  </td>
                                  <td className="px-7 py-5 text-[15.5px] text-[#1e293b] leading-[1.75] bg-[#ffffff]">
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
              className="col-span-6 sticky top-20 max-h-[calc(100vh-5.5rem)] overflow-y-auto pr-1.5 space-y-6 rounded-xl bg-[#0b101b] p-5 border border-slate-800 shadow-lg"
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
