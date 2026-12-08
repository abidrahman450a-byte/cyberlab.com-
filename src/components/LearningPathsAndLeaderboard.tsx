import React from 'react';
import { motion } from 'motion/react';
import { Award, Shield, Sword, Trophy } from 'lucide-react';
import { LAB_MODULES, getUserRank } from '../data/simulationData';
import { platformService } from '../services/platformService';
import { LabId, Language, ProgressState } from '../types/cyber';
import { renderAvatarIcon } from './AuthProfileModal';

interface LearningPathsAndLeaderboardProps {
  lang: Language;
  progress: ProgressState;
  onSelectLab?: (lab: LabId) => void;
}

const RED_TEAM_PREFIXES = ['net-', 'web-', 'crypto-', 'cap-'];
const BLUE_TEAM_PREFIXES = ['net-', 'siem-', 'mail-', 'cap-'];

export const LearningPathsAndLeaderboard: React.FC<
  LearningPathsAndLeaderboardProps
> = ({ lang, progress, onSelectLab }) => {
  const isDark = progress.themeMode === 'dark';

  const isLabCleared = (id: LabId) =>
    progress.completedLabs.includes(id) || progress.submittedFlags.includes(id);

  const redObjectiveTotal = 16;
  const redObjectiveDone = progress.completedObjectives.filter((o) =>
    RED_TEAM_PREFIXES.some((p) => o.startsWith(p))
  ).length;
  const redFlagBonus = ['network', 'webapp', 'crypto', 'capstone'].filter((id) =>
    isLabCleared(id as LabId)
  ).length;
  const redPercent = Math.min(
    100,
    Math.round(((redObjectiveDone + redFlagBonus) / (redObjectiveTotal + 4)) * 100)
  );

  const blueObjectiveTotal = 17;
  const blueObjectiveDone = progress.completedObjectives.filter((o) =>
    BLUE_TEAM_PREFIXES.some((p) => o.startsWith(p))
  ).length;
  const blueFlagBonus = ['network', 'siem', 'phishing', 'capstone'].filter((id) =>
    isLabCleared(id as LabId)
  ).length;
  const bluePercent = Math.min(
    100,
    Math.round(
      ((blueObjectiveDone + blueFlagBonus) / (blueObjectiveTotal + 4)) * 100
    )
  );

  const userRank = getUserRank(progress.score).current;
  const combinedLeaderboard = platformService.getLeaderboard(progress);
  void LAB_MODULES;

  const cardSurface = isDark
    ? 'border-[#28354d] bg-[#182235] text-slate-100'
    : 'border-[#e2e8f0] bg-[#ffffff] text-[#1e293b] shadow-sm';

  const innerSurface = isDark
    ? 'border-[#2a3750] bg-[#11192a]'
    : 'border-[#e2e8f0] bg-[#f8fafc]';

  return (
    <section
      aria-label="Learning paths and global leaderboard"
      className="grid grid-cols-12 gap-8 items-stretch"
    >
      {/* Learning Paths: Red Team vs Blue Team */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className={`col-span-5 rounded-2xl border p-8 flex flex-col justify-between space-y-6 ${cardSurface}`}
      >
        <div className="space-y-2">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#65a30d]">
            {lang === 'so'
              ? 'Waddooyinka Waxbarashada'
              : 'Specialization Learning Paths'}
          </p>
          <h2
            className={`font-display text-2xl font-bold ${
              isDark ? 'text-white' : 'text-[#0f172a]'
            }`}
          >
            {lang === 'so'
              ? 'Red Team (Weerar) vs. Blue Team (Difaac)'
              : 'Red Team Offensive vs. Blue Team Defensive'}
          </h2>
          <p
            className={`text-sm leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-[#475569]'
            }`}
          >
            {lang === 'so'
              ? 'Horumarkaaga wuxuu si toos ah uga tarjumayaa hadafyada iyo calamada GAASHAAN{...} ee aad xallisay.'
              : 'Progress tracks live across your solved objectives and captured GAASHAAN{...} lab flags.'}
          </p>
        </div>

        <div className="space-y-5">
          {/* Red Team Progress */}
          <div className={`rounded-xl border p-4 space-y-2.5 ${innerSurface}`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sword className="h-4 w-4 text-[#e11d48]" aria-hidden="true" />
                <span
                  className={`text-sm font-bold ${
                    isDark ? 'text-white' : 'text-[#0f172a]'
                  }`}
                >
                  {lang === 'so'
                    ? 'Red Team · Weerarka & Jabsiga'
                    : 'Red Team · Offensive Security'}
                </span>
              </div>
              <span className="font-mono text-sm font-bold tabular-nums text-[#e11d48]">
                {redPercent}%
              </span>
            </div>
            <div
              className={`h-2.5 w-full overflow-hidden rounded-full ${
                isDark ? 'bg-[#1c2538]' : 'bg-[#e2e8f0]'
              }`}
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max(4, redPercent)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-[#e11d48] to-amber-500"
              />
            </div>
            <div
              className={`flex items-center justify-between text-xs ${
                isDark ? 'text-slate-400' : 'text-[#64748b]'
              }`}
            >
              <span>Nmap · SQLi/XSS · Hash Cracking · Boss Exploit</span>
              {onSelectLab && (
                <button
                  type="button"
                  onClick={() => onSelectLab('webapp')}
                  className="font-semibold text-[#e11d48] hover:underline whitespace-nowrap shrink-0"
                >
                  {lang === 'so' ? 'Tababar →' : 'Train →'}
                </button>
              )}
            </div>
          </div>

          {/* Blue Team Progress */}
          <div className={`rounded-xl border p-4 space-y-2.5 ${innerSurface}`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-[#88cc14]" aria-hidden="true" />
                <span
                  className={`text-sm font-bold ${
                    isDark ? 'text-white' : 'text-[#0f172a]'
                  }`}
                >
                  {lang === 'so'
                    ? 'Blue Team · Difaaca & SOC'
                    : 'Blue Team · Defense & SOC'}
                </span>
              </div>
              <span className="font-mono text-sm font-bold tabular-nums text-[#65a30d]">
                {bluePercent}%
              </span>
            </div>
            <div
              className={`h-2.5 w-full overflow-hidden rounded-full ${
                isDark ? 'bg-[#1c2538]' : 'bg-[#e2e8f0]'
              }`}
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max(4, bluePercent)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-[#88cc14]"
              />
            </div>
            <div
              className={`flex items-center justify-between text-xs ${
                isDark ? 'text-slate-400' : 'text-[#64748b]'
              }`}
            >
              <span>Port Hardening · SIEM &amp; ACL · Phishing · Containment</span>
              {onSelectLab && (
                <button
                  type="button"
                  onClick={() => onSelectLab('siem')}
                  className="font-semibold text-[#65a30d] hover:underline whitespace-nowrap shrink-0"
                >
                  {lang === 'so' ? 'Difaac →' : 'Defend →'}
                </button>
              )}
            </div>
          </div>
        </div>

        <div
          className={`flex items-center justify-between border-t pt-4 text-xs ${
            isDark
              ? 'border-[#2a3750] text-slate-400'
              : 'border-[#e2e8f0] text-[#64748b]'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <Award className="h-4 w-4 text-[#88cc14]" aria-hidden="true" />
            <span>
              {lang === 'so' ? 'Darajadaada Hadda:' : 'Current Rank:'}{' '}
              <strong className={isDark ? 'text-white' : 'text-[#0f172a]'}>
                {userRank.title[lang]}
              </strong>
            </span>
          </div>
          <span className="font-mono font-bold text-[#65a30d]">
            {userRank.tierCode}
          </span>
        </div>
      </motion.div>

      {/* Simulated Global Leaderboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className={`col-span-7 rounded-2xl border p-8 flex flex-col justify-between space-y-5 ${cardSurface}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#65a30d]">
              {lang === 'so'
                ? 'Horyaalka Ardayda Soomaaliyeed'
                : 'Global Leaderboard · Somali Cyber Community'}
            </p>
            <h2
              className={`mt-1 font-display text-2xl font-bold ${
                isDark ? 'text-white' : 'text-[#0f172a]'
              }`}
            >
              {lang === 'so'
                ? 'Kaalmaha Ugu Sarreeya (Top Learners)'
                : 'Top Cybersecurity Operators'}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-mono font-semibold text-amber-500">
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span>Season 2026</span>
          </div>
        </div>

        <div
          className={`overflow-x-auto rounded-xl border ${
            isDark
              ? 'border-[#2a3750] bg-[#11192a]'
              : 'border-[#e2e8f0] bg-[#ffffff]'
          }`}
        >
          <table className="w-full text-left text-sm">
            <thead
              className={`border-b text-xs font-mono uppercase ${
                isDark
                  ? 'border-[#2a3750] bg-[#161e2e] text-slate-400'
                  : 'border-[#e2e8f0] bg-[#f8fafc] text-[#475569]'
              }`}
            >
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">
                  {lang === 'so' ? 'Magaca' : 'Operator'}
                </th>
                <th className="px-4 py-3">
                  {lang === 'so' ? 'Takhasuska' : 'Track'}
                </th>
                <th className="px-4 py-3 text-right">
                  {lang === 'so' ? 'La Xalliyay' : 'Solved'}
                </th>
                <th className="px-4 py-3 text-right">XP</th>
              </tr>
            </thead>
            <tbody
              className={`divide-y ${
                isDark ? 'divide-[#2a3750]' : 'divide-[#e2e8f0]'
              }`}
            >
              {combinedLeaderboard.map((row, idx) => (
                <tr
                  key={row.id}
                  className={
                    row.isUser
                      ? isDark
                        ? 'bg-[#88cc14]/15 text-white'
                        : 'bg-[#88cc14]/10 text-[#0f172a]'
                      : isDark
                        ? 'hover:bg-[#1c2538]/60 transition-colors'
                        : 'hover:bg-[#f8fafc] transition-colors'
                  }
                >
                  <td
                    className={`px-4 py-3 font-mono tabular-nums font-bold ${
                      isDark ? 'text-slate-300' : 'text-[#475569]'
                    }`}
                  >
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg border shrink-0 ${
                          row.isUser
                            ? 'border-[#88cc14] bg-[#88cc14]/20 text-[#65a30d]'
                            : isDark
                              ? 'border-[#2a3750] bg-[#161e2e] text-slate-300'
                              : 'border-[#e2e8f0] bg-[#f8fafc] text-[#475569]'
                        }`}
                      >
                        {renderAvatarIcon(row.avatarId, 'h-3.5 w-3.5')}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span
                          className={`font-semibold truncate ${
                            row.isUser
                              ? 'text-[#65a30d] font-bold'
                              : isDark
                                ? 'text-white'
                                : 'text-[#0f172a]'
                          }`}
                        >
                          {row.name}
                        </span>
                        <span
                          className={`text-xs truncate ${
                            isDark ? 'text-slate-400' : 'text-[#64748b]'
                          }`}
                        >
                          {row.city}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-mono font-semibold">
                    <span
                      className={
                        row.specialty === 'Red Team'
                          ? 'text-[#e11d48]'
                          : row.specialty === 'Blue Team'
                            ? 'text-[#0284c7]'
                            : 'text-[#65a30d]'
                      }
                    >
                      {row.specialty}
                    </span>
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-mono tabular-nums ${
                      isDark ? 'text-slate-200' : 'text-[#334155]'
                    }`}
                  >
                    {row.solvedLabs}/6
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums font-bold text-[#65a30d]">
                    {row.xp} XP
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </section>
  );
};
