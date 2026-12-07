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

  const totalObjectives = LAB_MODULES.reduce((sum, m) => sum + m.objectivesCount, 0);
  const completedCount = progress.completedObjectives.length;
  const clearedLabsCount = Math.min(
    LAB_MODULES.length,
    new Set([...progress.completedLabs, ...progress.submittedFlags]).size
  );

  return (
    <div className="w-full px-6 lg:px-12 py-12 space-y-14">
      {/* Hero Split */}
      <section className="grid grid-cols-12 gap-10 items-stretch">
        <div className="col-span-6 cyber-panel flex flex-col justify-between rounded-2xl p-9">
          <div className="space-y-5">
            <p className="text-base font-mono tracking-wide text-[#00f0ff]">
              {t(UI_COPY.overview.kicker, lang)}
            </p>
            <h1 className="text-4xl xl:text-[44px] font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
              {t(UI_COPY.overview.headline, lang)}
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
              {t(UI_COPY.overview.subhead, lang)}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectLab('network')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00f0ff] to-cyan-400 px-6 py-3 text-[15px] font-bold text-[#0a0e17] shadow-[0_0_24px_rgba(0,240,255,0.35)] transition-all hover:brightness-110 whitespace-nowrap shrink-0"
            >
              <span>{t(UI_COPY.overview.launchFirst, lang)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSelectLab('paths')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#00f0ff]/40 bg-[#0f1626] px-6 py-3 text-[15px] font-semibold text-[#00f0ff] transition-colors hover:border-[#00f0ff] hover:text-white whitespace-nowrap shrink-0"
            >
              <span>
                {lang === 'so' ? 'Jidadka Barashada' : 'Learning Paths'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onSelectLab('capstone')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#ff2a5f]/45 bg-[#ff2a5f]/10 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#ff2a5f]/20 whitespace-nowrap shrink-0"
            >
              <span>{t(UI_COPY.overview.jumpCapstone, lang)}</span>
            </button>
          </div>
        </div>

        <div className="col-span-6 relative overflow-hidden rounded-2xl border border-[#00f0ff]/20 bg-[#070b13] min-h-[340px]">
          {!imgFailed ? (
            <img
              src="/src/assets/images/cyber_range_architecture_1795089028755.jpg"
              alt="Enterprise security operations center and network infrastructure blueprint"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#0d172e] via-[#0a0e17] to-[#081b15] p-8 text-center">
              <Shield className="h-12 w-12 text-[#00f0ff] mb-3" aria-hidden="true" />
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
        <div className="cyber-panel rounded-2xl px-6 py-5">
          <p className="text-xs font-mono uppercase text-slate-400">
            {lang === 'so' ? 'Qaybaha Tababarka' : 'Practice Modules'}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-white">
            06
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {lang === 'so' ? 'Weerar & Difaac' : 'Offensive & Defensive'}
          </p>
        </div>

        <div className="cyber-panel rounded-2xl px-5 py-4">
          <p className="text-xs font-mono uppercase text-slate-400">
            {t(UI_COPY.workspace.objectivesCompleted, lang)}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-[#00f0ff]">
            {completedCount} / {totalObjectives}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {lang === 'so' ? 'Toos u keydsan' : 'Saved locally'}
          </p>
        </div>

        <div className="cyber-panel rounded-2xl px-5 py-4">
          <p className="text-xs font-mono uppercase text-slate-400">
            {t(UI_COPY.workspace.labsCleared, lang)}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-[#00ff66]">
            {clearedLabsCount} / 6
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {lang === 'so' ? 'Calamada la qabtay:' : 'Flags captured:'}{' '}
            {progress.submittedFlags.length}/6
          </p>
        </div>

        <div className="cyber-panel rounded-2xl px-5 py-4">
          <p className="text-xs font-mono uppercase text-slate-400">
            {t(UI_COPY.workspace.xpLabel, lang)}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-white">
            {progress.score} XP
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {lang === 'so' ? 'Calan kasta +100 XP' : '+100 XP per captured flag'}
          </p>
        </div>
      </section>

      {/* Curriculum Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#00f0ff]/15 pb-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              {t(UI_COPY.overview.curriculumTitle, lang)}
            </h2>
            <p className="mt-1 text-base text-slate-300">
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
                className={`cyber-panel cyber-panel-hover flex flex-col justify-between rounded-2xl p-7 ${
                  isCleared ? 'border-[#00ff66]/35' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs font-mono">
                    <span className="tabular-nums text-[#00f0ff]">
                      {mod.index}. {t(mod.track, lang)} · {doneTasksInLab}/{totalTasksInLab} Tasks
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        isCleared
                          ? 'text-[#00ff66]'
                          : doneInLab > 0
                            ? 'text-amber-400'
                            : 'text-slate-400'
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

                  <h3 className="text-xl font-semibold text-white leading-snug">
                    {t(mod.title, lang)}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {t(mod.summary, lang)}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 truncate">
                    <Flag
                      className={`h-3.5 w-3.5 shrink-0 ${
                        flagSubmitted ? 'text-[#00ff66]' : 'text-slate-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{mod.skills}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectLab(mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#00f0ff]/35 bg-[#070b13] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00f0ff] hover:text-[#00f0ff] whitespace-nowrap shrink-0"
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
