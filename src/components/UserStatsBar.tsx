import React from 'react';
import { Award, CheckCircle2, Flame, Globe, RotateCcw, Zap } from 'lucide-react';
import { UI_COPY, t } from '../data/i18n';
import { getUserRank } from '../data/simulationData';
import { Language, ProgressState } from '../types/cyber';

interface UserStatsBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  progress: ProgressState;
  onResetProgress: () => void;
}

export const UserStatsBar: React.FC<UserStatsBarProps> = ({
  lang,
  onChangeLang,
  progress,
  onResetProgress,
}) => {
  const { current, next } = getUserRank(progress.score);
  const solvedCount = Math.max(
    progress.completedLabs.length,
    progress.submittedFlags.length
  );

  const rankProgressPct = next
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(
            ((progress.score - current.minXp) /
              Math.max(1, next.minXp - current.minXp)) *
              100
          )
        )
      )
    : 100;

  return (
    <div className="border-b border-[#00f0ff]/15 bg-[#0c1220]/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1880px] items-center justify-between gap-6 px-8 xl:px-14 py-3">
        {/* User Rank, XP, Solved Labs, Streak */}
        <div className="flex items-center gap-x-7 text-[15px]">
          {/* Rank */}
          <div className="flex items-center gap-2.5">
            <Award className="h-4 w-4 text-[#00f0ff] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="text-slate-400">
                {t(UI_COPY.workspace.rankLabel, lang)}:
              </span>
              <span className="font-semibold text-white">
                {t(current.title, lang)}
              </span>
              {next && (
                <div className="flex items-center gap-1.5 ml-1">
                  <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-[#00f0ff] to-[#00ff66] transition-all duration-300"
                      style={{ width: `${rankProgressPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    {progress.score}/{next.minXp}
                  </span>
                </div>
              )}
            </div>
          </div>

          <span className="text-slate-700" aria-hidden="true">
            |
          </span>

          {/* Total XP */}
          <div className="flex items-center gap-1.5">
            <Zap className="h-4 w-4 text-[#00f0ff] shrink-0" aria-hidden="true" />
            <span className="text-slate-400">
              {t(UI_COPY.workspace.xpLabel, lang)}:
            </span>
            <span className="font-mono font-bold tabular-nums text-[#00f0ff]">
              {progress.score} XP
            </span>
          </div>

          <span className="text-slate-700" aria-hidden="true">
            |
          </span>

          {/* Solved Labs */}
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#00ff66] shrink-0" aria-hidden="true" />
            <span className="text-slate-400">
              {t(UI_COPY.workspace.labsCleared, lang)}:
            </span>
            <span className="font-mono font-bold tabular-nums text-[#00ff66]">
              {Math.min(6, solvedCount)} / 6
            </span>
          </div>

          <span className="text-slate-700" aria-hidden="true">
            |
          </span>

          {/* Daily Streak */}
          <div className="flex items-center gap-1.5">
            <Flame className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
            <span className="text-slate-400">
              {t(UI_COPY.workspace.streakLabel, lang)}:
            </span>
            <span className="font-mono font-bold tabular-nums text-amber-300">
              {progress.streakDays} {t(UI_COPY.workspace.daysUnit, lang)}
            </span>
          </div>
        </div>

        {/* Language Toggle & Reset */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1 rounded-lg border border-[#00f0ff]/20 bg-[#070b13] p-0.5">
            <Globe className="ml-2 h-3.5 w-3.5 text-[#00f0ff]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onChangeLang('so')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                lang === 'so'
                  ? 'bg-[#00f0ff] text-[#0a0e17]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Somali
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#00f0ff] text-[#0a0e17]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              English
            </button>
          </div>

          {(progress.completedObjectives.length > 0 ||
            progress.submittedFlags.length > 0) && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#070b13] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-[#ff2a5f]/60 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.workspace.resetProgress, lang)}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
