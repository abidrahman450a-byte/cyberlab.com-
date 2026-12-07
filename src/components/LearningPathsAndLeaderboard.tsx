import React from 'react';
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
  const isLabCleared = (id: LabId) =>
    progress.completedLabs.includes(id) || progress.submittedFlags.includes(id);

  const redObjectiveTotal = 16; // 4 net + 4 web + 4 crypto + 4 cap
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

  const blueObjectiveTotal = 17; // 4 net + 4 siem + 5 phishing + 4 cap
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

  return (
    <section
      aria-label="Learning paths and global leaderboard"
      className="grid grid-cols-12 gap-8 items-stretch"
    >
      {/* Learning Paths: Red Team vs Blue Team */}
      <div className="col-span-5 cyber-panel rounded-2xl p-7 flex flex-col justify-between space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00f0ff]">
            {lang === 'so'
              ? 'Waddooyinka Waxbarashada'
              : 'Specialization Learning Paths'}
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            {lang === 'so'
              ? 'Red Team (Weerar) vs. Blue Team (Difaac)'
              : 'Red Team Offensive vs. Blue Team Defensive'}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {lang === 'so'
              ? 'Horumarkaaga wuxuu si toos ah uga tarjumayaa hadafyada iyo calamada GAASHAAN{...} ee aad xallisay.'
              : 'Progress tracks live across your solved objectives and captured GAASHAAN{...} lab flags.'}
          </p>
        </div>

        <div className="space-y-5">
          {/* Red Team Progress */}
          <div className="rounded-xl border border-[#ff2a5f]/25 bg-[#0a0e17]/90 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sword className="h-4 w-4 text-[#ff2a5f]" aria-hidden="true" />
                <span className="text-sm font-semibold text-white">
                  {lang === 'so'
                    ? 'Red Team · Weerarka & Jabsiga'
                    : 'Red Team · Offensive Security'}
                </span>
              </div>
              <span className="font-mono text-sm font-bold tabular-nums text-[#ff2a5f]">
                {redPercent}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#ff2a5f] to-amber-400 transition-all duration-500"
                style={{ width: `${Math.max(4, redPercent)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Nmap · SQLi/XSS · Hash Cracking · Boss Exploit</span>
              {onSelectLab && (
                <button
                  type="button"
                  onClick={() => onSelectLab('webapp')}
                  className="font-semibold text-[#ff2a5f] hover:underline whitespace-nowrap shrink-0"
                >
                  {lang === 'so' ? 'Tababar →' : 'Train →'}
                </button>
              )}
            </div>
          </div>

          {/* Blue Team Progress */}
          <div className="rounded-xl border border-[#00f0ff]/25 bg-[#0a0e17]/90 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-[#00f0ff]" aria-hidden="true" />
                <span className="text-sm font-semibold text-white">
                  {lang === 'so'
                    ? 'Blue Team · Difaaca & SOC'
                    : 'Blue Team · Defense & SOC'}
                </span>
              </div>
              <span className="font-mono text-sm font-bold tabular-nums text-[#00f0ff]">
                {bluePercent}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00f0ff] to-[#00ff66] transition-all duration-500"
                style={{ width: `${Math.max(4, bluePercent)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Port Hardening · SIEM &amp; ACL · Phishing · Containment</span>
              {onSelectLab && (
                <button
                  type="button"
                  onClick={() => onSelectLab('siem')}
                  className="font-semibold text-[#00f0ff] hover:underline whitespace-nowrap shrink-0"
                >
                  {lang === 'so' ? 'Difaac →' : 'Defend →'}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <Award className="h-4 w-4 text-[#00ff66]" aria-hidden="true" />
            <span>
              {lang === 'so' ? 'Darajadaada Hadda:' : 'Current Rank:'}{' '}
              <strong className="text-white">{userRank.title[lang]}</strong>
            </span>
          </div>
          <span className="font-mono text-[#00ff66]">{userRank.tierCode}</span>
        </div>
      </div>

      {/* Simulated Global Leaderboard */}
      <div className="col-span-7 cyber-panel rounded-2xl p-7 flex flex-col justify-between space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#00ff66]">
              {lang === 'so'
                ? 'Horyaalka Ardayda Soomaaliyeed'
                : 'Global Leaderboard · Somali Cyber Community'}
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-white">
              {lang === 'so'
                ? 'Kaalmaha Ugu Sarreeya (Top Learners)'
                : 'Top Cybersecurity Operators'}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-mono text-amber-300">
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span>Season 2026</span>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800/90 bg-[#070b13]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-[#0a0e17] text-xs font-mono uppercase text-slate-400">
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
            <tbody className="divide-y divide-slate-800/70">
              {combinedLeaderboard.map((row, idx) => (
                <tr
                  key={row.id}
                  className={
                    row.isUser
                      ? 'bg-[#00f0ff]/10 text-white'
                      : 'hover:bg-slate-900/50 transition-colors'
                  }
                >
                  <td className="px-4 py-3 font-mono tabular-nums font-bold text-slate-300">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg border shrink-0 ${
                          row.isUser
                            ? 'border-[#00f0ff]/45 bg-[#00f0ff]/15 text-[#00f0ff]'
                            : 'border-slate-800 bg-[#0a0e17] text-slate-400'
                        }`}
                      >
                        {renderAvatarIcon(row.avatarId, 'h-3.5 w-3.5')}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span
                          className={`font-semibold truncate ${
                            row.isUser ? 'text-[#00f0ff]' : 'text-white'
                          }`}
                        >
                          {row.name}
                        </span>
                        <span className="text-xs text-slate-400 truncate">{row.city}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-mono">
                    <span
                      className={
                        row.specialty === 'Red Team'
                          ? 'text-[#ff2a5f]'
                          : row.specialty === 'Blue Team'
                            ? 'text-[#00f0ff]'
                            : 'text-[#00ff66]'
                      }
                    >
                      {row.specialty}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-200">
                    {row.solvedLabs}/6
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums font-bold text-[#00ff66]">
                    {row.xp} XP
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
