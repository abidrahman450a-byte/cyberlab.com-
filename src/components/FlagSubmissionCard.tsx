import React, { useState } from 'react';
import { CheckCircle2, Flag, HelpCircle, Sparkles, XCircle } from 'lucide-react';
import { UI_COPY, t } from '../data/i18n';
import { LAB_FLAG_CONFIGS } from '../data/simulationData';
import { LabId, Language } from '../types/cyber';

interface FlagSubmissionCardProps {
  labId: Exclude<LabId, 'home' | 'overview'>;
  lang: Language;
  isSolved: boolean;
  hintUnlocked: boolean;
  acceptedFlags?: string[];
  onSubmitFlag: (labId: Exclude<LabId, 'home' | 'overview'>, xpReward: number) => void;
  onUnlockHint: (labId: Exclude<LabId, 'home' | 'overview'>, hintCost: number) => void;
}

export const FlagSubmissionCard: React.FC<FlagSubmissionCardProps> = ({
  labId,
  lang,
  isSolved,
  hintUnlocked,
  acceptedFlags,
  onSubmitFlag,
  onUnlockHint,
}) => {
  const config = LAB_FLAG_CONFIGS[labId];
  const [flagInput, setFlagInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [celebrating, setCelebrating] = useState(false);

  const validSet = new Set(
    [config.flag, ...(acceptedFlags || [])].map((f) => f.trim().toUpperCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = flagInput.trim();
    if (!trimmed) return;

    if (validSet.has(trimmed.toUpperCase())) {
      setErrorMsg(null);
      if (!isSolved) {
        onSubmitFlag(labId, config.xpReward);
      }
      setCelebrating(true);
      setTimeout(() => setCelebrating(false), 3200);
    } else {
      setErrorMsg(t(UI_COPY.flagBox.invalidFlag, lang));
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-5 space-y-4 transition-all duration-300 backdrop-blur-md ${
        isSolved
          ? 'border-[#00ff66]/50 bg-[#091c15]/90 shadow-[0_0_32px_rgba(0,255,102,0.14)]'
          : 'border-[#00f0ff]/25 bg-[#0f1626]/90 shadow-[0_0_24px_rgba(0,240,255,0.08)]'
      }`}
    >
      {/* Celebration Overlay Burst */}
      {celebrating && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#00ff66]/10 animate-pulse"
        >
          <div className="flex items-center gap-2 rounded-xl border border-[#00ff66] bg-[#071510]/95 px-4 py-2.5 text-sm font-bold text-[#00ff66] shadow-[0_0_30px_rgba(0,255,102,0.45)]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>
              {t(UI_COPY.flagBox.celebrateTitle, lang)} +{config.xpReward} XP
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Flag
            className={`h-4 w-4 shrink-0 ${
              isSolved ? 'text-[#00ff66]' : 'text-[#00f0ff]'
            }`}
            aria-hidden="true"
          />
          <h2 className="text-base font-semibold text-white">
            {t(UI_COPY.flagBox.title, lang)}
          </h2>
        </div>

        <span
          className={`font-mono text-xs font-semibold ${
            isSolved ? 'text-[#00ff66]' : 'text-[#00f0ff]'
          }`}
        >
          {isSolved
            ? t(UI_COPY.flagBox.completedLabel, lang)
            : `+${config.xpReward} XP`}
        </span>
      </div>

      {isSolved ? (
        <div className="flex items-center gap-2.5 rounded-xl border border-[#00ff66]/40 bg-[#07140f] px-4 py-3 text-sm text-[#00ff66]">
          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <p className="font-semibold">
              {t(UI_COPY.flagBox.celebrateTitle, lang)}
            </p>
            <p className="font-mono text-xs text-emerald-200/90 truncate">
              {config.flag} · +{config.xpReward} XP
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={flagInput}
              onChange={(e) => {
                setFlagInput(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder={UI_COPY.flagBox.placeholder}
              aria-label="Submit lab flag"
              className="flex-1 rounded-xl border border-[#00f0ff]/30 bg-[#070b13] px-3.5 py-2.5 font-mono text-sm text-[#00ff66] placeholder:text-slate-500 focus:border-[#00f0ff] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-[#00f0ff] to-cyan-400 px-4 py-2.5 text-sm font-bold text-[#0a0e17] transition-all hover:brightness-110 whitespace-nowrap shrink-0"
            >
              {t(UI_COPY.flagBox.submitBtn, lang)}
            </button>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-lg border border-[#ff2a5f]/40 bg-[#ff2a5f]/10 px-3 py-2 text-xs text-rose-200">
              <XCircle className="h-4 w-4 text-[#ff2a5f] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}
        </form>
      )}

      {/* Hint System */}
      <div className="border-t border-slate-800/80 pt-3">
        {!hintUnlocked ? (
          <button
            type="button"
            onClick={() => onUnlockHint(labId, config.hintCost)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-400/20"
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {t(UI_COPY.flagBox.getHint, lang)} (-{config.hintCost} XP)
            </span>
          </button>
        ) : (
          <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-100 leading-relaxed space-y-1">
            <p className="font-semibold text-amber-300">
              {t(UI_COPY.flagBox.hintRevealed, lang)}
            </p>
            <p>{t(config.hint, lang)}</p>
          </div>
        )}
      </div>
    </div>
  );
};
