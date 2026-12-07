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

  const [isSplitOpen, setIsSplitOpen] = useState<boolean>(false);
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
            ? 'Jawaabtu ma saxna. Dib u eeg casharka sare ama guji Hint.'
            : 'Incorrect answer. Review the task lesson above or check the hint.',
      }));
    }
  };

  const labToggleLabel = isSplitOpen
    ? lang === 'so'
      ? 'Qari Lab-ka'
      : 'Close Lab'
    : lang === 'so'
      ? 'Fur Lab-ka'
      : roomId === 'webapp' || roomId === 'phishing'
        ? 'View Site'
        : 'Open Lab';

  return (
    <div className="min-h-screen bg-[#0b101b]">
      {/* 1. Full-Width Slim Dark Room Progress Bar (#161e2e) */}
      <div className="w-full bg-[#161e2e] border-b border-slate-800/90">
        <div className="relative h-8 w-full overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-y-0 left-0 bg-[#16a34a]/35 transition-all duration-300"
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

      {/* Main Laptop/Desktop Workspace Container */}
      <div className="mx-auto w-full max-w-[1920px] px-8 xl:px-14 py-7 space-y-6">
        {/* Room Header Row */}
        <div className="flex items-center justify-between gap-6 rounded-lg border border-slate-800 bg-[#161e2e] px-6 py-5">
          <div className="space-y-1">
            <p className="text-xs font-mono text-[#88cc14]">
              {moduleMeta?.index}. {moduleMeta?.track[lang]} ·{' '}
              {tasks.filter((t) => isTaskCompleted(t)).length}/{tasks.length}{' '}
              {lang === 'so' ? 'Tasks La Dhammeeyay' : 'Tasks Completed'}
            </p>
            <h1 className="text-2xl font-bold text-white">
              {moduleMeta?.title[lang]}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setIsSplitOpen((s) => !s)}
            className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold transition-all whitespace-nowrap shrink-0 ${
              isSplitOpen
                ? 'border border-slate-600 bg-[#1c2538] text-white hover:bg-slate-800'
                : 'bg-[#88cc14] text-[#0f172a] hover:brightness-95'
            }`}
          >
            {isSplitOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Monitor className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{labToggleLabel}</span>
          </button>
        </div>

        {/* TryHackMe Wide Laptop Reading View OR Side-by-Side Split View */}
        <div
          className={
            isSplitOpen
              ? 'grid grid-cols-12 gap-7 items-start'
              : 'w-full max-w-[1480px] mx-auto space-y-4'
          }
        >
          {/* LEFT / MAIN PANE: Collapsible Task Accordions */}
          <div className={isSplitOpen ? 'col-span-5 space-y-4' : 'space-y-4'}>
            {tasks.map((task) => {
              const isOpen = Boolean(openTasks[task.id]);
              const taskDone = isTaskCompleted(task);

              return (
                <div
                  key={task.id}
                  className="overflow-hidden rounded-md shadow-lg border border-slate-800/80"
                >
                  {/* Accordion Header Bar (#1c2538) */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleTask(task.id)}
                    className="w-full flex items-center justify-between gap-4 bg-[#1c2538] hover:bg-[#232e45] px-6 py-4 text-left transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="text-[15px] font-bold text-[#e11d48] shrink-0">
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
                          className="h-5 w-5 rounded-full border-2 border-slate-500 shrink-0"
                          aria-label="Incomplete"
                        />
                      )}

                      <span className="text-base font-bold text-white truncate">
                        {task.title[lang]}
                      </span>
                    </div>

                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-slate-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {/* Expanded Crisp White Reading Body (#ffffff) with 4px Left Status Border */}
                  {isOpen && (
                    <div
                      className={`bg-white text-[#1e293b] p-7 xl:p-8 space-y-7 border-l-4 ${
                        taskDone ? 'border-[#16a34a]' : 'border-[#dc2626]'
                      }`}
                    >
                      {/* Top Row: Task Summary + Top-Right Lime-Green View Site / Open Lab Button */}
                      <div className="flex items-start justify-between gap-6">
                        <p className="text-[16px] text-[#334155] leading-[1.75] flex-1">
                          {task.summary[lang]}
                        </p>

                        <button
                          type="button"
                          onClick={() => setIsSplitOpen((s) => !s)}
                          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#88cc14] px-5 py-2.5 text-sm font-bold text-[#0f172a] shadow-sm hover:brightness-95 transition-all whitespace-nowrap shrink-0 self-start"
                        >
                          <Monitor className="h-4 w-4" aria-hidden="true" />
                          <span>{labToggleLabel}</span>
                        </button>
                      </div>

                      {/* Light-Mode Clean SVG Diagram */}
                      <LessonVisualDiagram
                        type={task.diagramType}
                        lang={lang}
                        theme="light"
                      />

                      {/* Step-by-Step Explanations */}
                      <div className="space-y-5">
                        {task.steps.map((step) => (
                          <div key={step.stepNumber} className="space-y-2">
                            <h3 className="text-[16px] font-bold text-[#0f172a]">
                              {lang === 'so'
                                ? `Tallaabada ${step.stepNumber}: `
                                : `Step ${step.stepNumber}: `}
                              {step.title[lang]}
                            </h3>
                            <p className="text-[16px] text-[#334155] leading-[1.75]">
                              {step.body[lang]}
                            </p>
                            {step.codeSnippet && (
                              <pre className="mt-2 overflow-x-auto rounded-md border border-[#e2e8f0] bg-[#f1f5f9] px-4 py-3 font-mono text-sm text-[#0f172a]">
                                {step.codeSnippet}
                              </pre>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Bordered Light-Mode Comparison Table */}
                      {task.comparisonTable && (
                        <div className="overflow-x-auto rounded-md border border-[#e2e8f0]">
                          <table className="w-full text-left border-collapse">
                            <thead className="bg-[#f8fafc] border-b border-[#e2e8f0]">
                              <tr>
                                <th className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#475569] w-1/3">
                                  {task.comparisonTable.headers[0][lang]}
                                </th>
                                <th className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#475569]">
                                  {task.comparisonTable.headers[1][lang]}
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e2e8f0]">
                              {task.comparisonTable.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="bg-white">
                                  <td className="px-5 py-3.5 text-[15px] font-bold text-[#0f172a] align-top bg-[#fcfcfd]">
                                    {row.label[lang]}
                                  </td>
                                  <td className="px-5 py-3.5 text-[15px] text-[#334155] leading-relaxed">
                                    {row.description[lang]}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* "Answer the questions below" Section */}
                      {task.questions.length > 0 && (
                        <div className="border-t border-[#e2e8f0] pt-6 space-y-5">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-lg font-bold text-[#dc2626]">
                              {lang === 'so'
                                ? "Ka jawaab su'aalaha hoose"
                                : 'Answer the questions below'}
                            </h4>
                          </div>

                          <div className="space-y-5">
                            {task.questions.map((q) => {
                              const answered = isQuestionSolved(q);
                              const errMsg = questionErrors[q.id];
                              const showHint = revealedHints[q.id];
                              const displayValue =
                                answered && q.isFlagQuestion && !questionInputs[q.id]
                                  ? flagConfig.flag
                                  : questionInputs[q.id] || '';

                              return (
                                <div key={q.id} className="space-y-2">
                                  <p className="text-[16px] font-medium text-[#1e293b]">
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
                                          ? 'border-[#16a34a] bg-emerald-50/70 text-[#15803d] font-semibold'
                                          : 'border-[#cbd5e1] bg-white text-[#0f172a] placeholder:text-slate-400 focus:border-[#88cc14]'
                                      }`}
                                    />

                                    <button
                                      type="submit"
                                      disabled={answered}
                                      className={`w-44 inline-flex items-center justify-center gap-2 rounded-md border-2 px-6 py-3 text-[15px] font-bold transition-all whitespace-nowrap shrink-0 ${
                                        answered
                                          ? 'border-[#16a34a] bg-[#16a34a] text-white cursor-default'
                                          : 'border-[#88cc14] bg-white text-[#1e293b] hover:bg-[#88cc14]/15'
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
                                    <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                                      {q.hint[lang]}
                                    </p>
                                  )}

                                  {errMsg && !answered && (
                                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#dc2626]">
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
          </div>

          {/* RIGHT PANE: Interactive Split-Screen Lab Environment */}
          {isSplitOpen && (
            <div className="col-span-7 sticky top-20 max-h-[calc(100vh-5.5rem)] overflow-y-auto pr-1.5 space-y-5">
              {renderLab(true)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
