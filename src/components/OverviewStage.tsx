import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Flag, Shield } from 'lucide-react';
import { UI_COPY, t } from '../data/i18n';
import { LAB_MODULES } from '../data/simulationData';
import { ROOM_LESSONS } from '../data/roomLessons';
import { LabId, Language, ProgressState, RoomId } from '../types/cyber';
import { LearningPathsAndLeaderboard } from './LearningPathsAndLeaderboard';

interface OverviewStageProps {
  lang: Language;
  progress: ProgressState;
  onSelectLab: (lab: LabId) => void;
}

const LAB_OBJECTIVE_PREFIX: Record<RoomId, string> = {
  network: 'net-',
  webapp: 'web-',
  siem: 'siem-',
  phishing: 'mail-',
  crypto: 'crypto-',
  capstone: 'cap-',
};

export const OverviewStage: React.FC<OverviewStageProps> = ({
  lang,
  progress,
  onSelectLab,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const isDark = progress.themeMode === 'dark';

  const totalObjectives = LAB_MODULES.reduce((sum, m) => sum + m.objectivesCount, 0);
  const completedCount = progress.completedObjectives.length;
  const clearedLabsCount = Math.min(
    LAB_MODULES.length,
    new Set([...progress.completedLabs, ...progress.submittedFlags]).size
  );

  const cardClass = isDark
    ? 'border-[#28354d] bg-[#182235] text-slate-100'
    : 'border-[#e2e8f0] bg-[#ffffff] text-[#0f172a] shadow-sm';

  return (
    <div className="w-full px-6 lg:px-12 py-12 space-y-14">
      {/* Hero Split */}
      <section className="grid grid-cols-12 gap-10 items-stretch">
        <div
          className={`col-span-6 rounded-2xl border flex flex-col justify-between p-9 ${cardClass}`}
        >
          <div className="space-y-5">
            <p className="text-sm font-mono font-bold tracking-wide text-[#65a30d]">
              {t(UI_COPY.overview.kicker, lang)}
            </p>
            <h1
              className={`font-display text-4xl xl:text-[44px] font-bold tracking-tight leading-tight [text-wrap:balance] ${
                isDark ? 'text-white' : 'text-[#0f172a]'
              }`}
            >
              {t(UI_COPY.overview.headline, lang)}
            </h1>
            <p
              className={`text-lg leading-relaxed max-w-2xl ${
                isDark ? 'text-slate-300' : 'text-[#475569]'
              }`}
            >
              {t(UI_COPY.overview.subhead, lang)}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectLab('network')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#88cc14] px-6 py-3 text-[15px] font-bold text-[#0f172a] transition-all hover:brightness-95 whitespace-nowrap shrink-0"
            >
              <span>{t(UI_COPY.overview.launchFirst, lang)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSelectLab('paths')}
              className={`inline-flex items-center gap-2 rounded-lg border px-6 py-3 text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isDark
                  ? 'border-[#2f3e59] bg-[#161e2e] text-white hover:border-[#88cc14]'
                  : 'border-[#cbd5e1] bg-[#ffffff] text-[#0f172a] hover:border-[#161e2e]'
              }`}
            >
              <span>
                {lang === 'so' ? 'Jidadka Barashada' : 'Learning Paths'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onSelectLab('capstone')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#e11d48]/50 bg-[#e11d48]/10 px-6 py-3 text-[15px] font-semibold text-[#e11d48] transition-colors hover:bg-[#e11d48]/15 whitespace-nowrap shrink-0"
            >
              <span>{t(UI_COPY.overview.jumpCapstone, lang)}</span>
            </button>
          </div>
        </div>

        <div className="col-span-6 relative overflow-hidden rounded-2xl border border-[#28354d] bg-[#161e2e] min-h-[340px]">
          {!imgFailed ? (
            <img
              src="/src/assets/images/cyber_range_architecture_1795089028755.jpg"
              alt="Enterprise security operations center and network infrastructure blueprint"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-[#161e2e] p-8 text-center">
              <Shield className="h-12 w-12 text-[#88cc14] mb-3" aria-hidden="true" />
              <p className="text-base font-medium text-slate-200">
                Gaashaan Cyber Range Architecture
              </p>
              <p className="mt-1 text-sm text-slate-400">
                DMZ · Internal App · Vault DB · SOC SIEM
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4-column Progress Strip */}
      <section className="grid grid-cols-4 gap-6">
        <div className={`rounded-2xl border px-6 py-5 ${cardClass}`}>
          <p
            className={`text-xs font-mono uppercase ${
              isDark ? 'text-slate-400' : 'text-[#64748b]'
            }`}
          >
            {lang === 'so' ? 'Qaybaha Tababarka' : 'Practice Modules'}
          </p>
          <p
            className={`mt-1.5 text-2xl font-bold font-mono tabular-nums ${
              isDark ? 'text-white' : 'text-[#0f172a]'
            }`}
          >
            06
          </p>
          <p className={`mt-1 text-xs ${isDark ? 'text-slate-400' : 'text-[#64748b]'}`}>
            {lang === 'so' ? 'Weerar & Difaac' : 'Offensive & Defensive'}
          </p>
        </div>

        <div className={`rounded-2xl border px-5 py-4 ${cardClass}`}>
          <p
            className={`text-xs font-mono uppercase ${
              isDark ? 'text-slate-400' : 'text-[#64748b]'
            }`}
          >
            {t(UI_COPY.workspace.objectivesCompleted, lang)}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-[#0284c7]">
            {completedCount} / {totalObjectives}
          </p>
          <p className={`mt-1 text-xs ${isDark ? 'text-slate-400' : 'text-[#64748b]'}`}>
            {lang === 'so' ? 'Toos u keydsan' : 'Saved locally'}
          </p>
        </div>

        <div className={`rounded-2xl border px-5 py-4 ${cardClass}`}>
          <p
            className={`text-xs font-mono uppercase ${
              isDark ? 'text-slate-400' : 'text-[#64748b]'
            }`}
          >
            {t(UI_COPY.workspace.labsCleared, lang)}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-[#65a30d]">
            {clearedLabsCount} / 6
          </p>
          <p className={`mt-1 text-xs ${isDark ? 'text-slate-400' : 'text-[#64748b]'}`}>
            {lang === 'so' ? 'Calamada la qabtay:' : 'Flags captured:'}{' '}
            {progress.submittedFlags.length}/6
          </p>
        </div>

        <div className={`rounded-2xl border px-5 py-4 ${cardClass}`}>
          <p
            className={`text-xs font-mono uppercase ${
              isDark ? 'text-slate-400' : 'text-[#64748b]'
            }`}
          >
            {t(UI_COPY.workspace.xpLabel, lang)}
          </p>
          <p
            className={`mt-1.5 text-2xl font-bold font-mono tabular-nums ${
              isDark ? 'text-white' : 'text-[#0f172a]'
            }`}
          >
            {progress.score} XP
          </p>
          <p className={`mt-1 text-xs ${isDark ? 'text-slate-400' : 'text-[#64748b]'}`}>
            {lang === 'so' ? 'Calan kasta +100 XP' : '+100 XP per captured flag'}
          </p>
        </div>
      </section>

      {/* Curriculum Grid */}
      <section className="space-y-6">
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-4 ${
            isDark ? 'border-[#28354d]' : 'border-[#e2e8f0]'
          }`}
        >
          <div>
            <h2
              className={`font-display text-2xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-[#0f172a]'
              }`}
            >
              {t(UI_COPY.overview.curriculumTitle, lang)}
            </h2>
            <p className={`mt-1 text-base ${isDark ? 'text-slate-300' : 'text-[#475569]'}`}>
              {t(UI_COPY.overview.curriculumSub, lang)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-7">
          {LAB_MODULES.map((mod) => {
            const prefix = LAB_OBJECTIVE_PREFIX[mod.id as RoomId];
            const doneInLab = progress.completedObjectives.filter((o) =>
              o.startsWith(prefix)
            ).length;
            const doneTasksInLab = progress.completedTasks.filter((tId) =>
              tId.startsWith(`${mod.id}-task-`)
            ).length;
            const totalTasksInLab = ROOM_LESSONS[mod.id as RoomId]?.length ?? 4;
            const flagSubmitted = progress.submittedFlags.includes(mod.id);
            const isCleared =
              flagSubmitted ||
              progress.completedLabs.includes(mod.id) ||
              doneInLab >= mod.objectivesCount;

            return (
              <div
                key={mod.id}
                className={`rounded-2xl border flex flex-col justify-between p-7 transition-shadow hover:shadow-md ${cardClass} ${
                  isCleared ? 'border-[#16a34a]' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs font-mono">
                    <span className="tabular-nums font-semibold text-[#65a30d]">
                      {mod.index}. {t(mod.track, lang)} · {doneTasksInLab}/{totalTasksInLab} Tasks
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        isCleared
                          ? 'text-[#16a34a]'
                          : doneInLab > 0
                            ? 'text-amber-500'
                            : isDark
                              ? 'text-slate-400'
                              : 'text-[#64748b]'
                      }`}
                    >
                      {isCleared && (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {isCleared
                        ? t(UI_COPY.overview.statusCleared, lang)
                        : doneInLab > 0
                          ? `${doneInLab}/${mod.objectivesCount} ${t(
                              UI_COPY.overview.statusInProgress,
                              lang
                            )}`
                          : t(UI_COPY.overview.statusReady, lang)}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-xl font-bold leading-snug ${
                      isDark ? 'text-white' : 'text-[#0f172a]'
                    }`}
                  >
                    {t(mod.title, lang)}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-[#475569]'
                    }`}
                  >
                    {t(mod.summary, lang)}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t flex items-center justify-between gap-4 ${
                    isDark ? 'border-[#2a3750]' : 'border-[#e2e8f0]'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-mono truncate ${
                      isDark ? 'text-slate-400' : 'text-[#64748b]'
                    }`}
                  >
                    <Flag
                      className={`h-3.5 w-3.5 shrink-0 ${
                        flagSubmitted ? 'text-[#16a34a]' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{mod.skills}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectLab(mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#88cc14] px-4 py-2 text-xs font-bold text-[#0f172a] transition-all hover:brightness-95 whitespace-nowrap shrink-0"
                  >
                    <span>{t(UI_COPY.overview.openModule, lang)}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Learning Paths Progress + Somali Global Leaderboard */}
      <LearningPathsAndLeaderboard
        lang={lang}
        progress={progress}
        onSelectLab={onSelectLab}
      />
    </div>
  );
};
