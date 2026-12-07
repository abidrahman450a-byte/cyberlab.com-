import React, { useState } from 'react';
import {
  CheckCircle2,
  Database,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { LAB_FLAG_CONFIGS } from '../data/simulationData';
import { LabId, Language } from '../types/cyber';
import { FlagSubmissionCard } from './FlagSubmissionCard';

interface CapstoneMissionProps {
  lang: Language;
  completedObjectives: string[];
  isSolved: boolean;
  hintUnlocked: boolean;
  compactLayout?: boolean;
  onCompleteObjective: (id: string) => void;
  onSubmitFlag: (labId: Exclude<LabId, 'home' | 'overview'>, xpReward: number) => void;
  onUnlockHint: (labId: Exclude<LabId, 'home' | 'overview'>, hintCost: number) => void;
}

const BOSS_FLAG = LAB_FLAG_CONFIGS.capstone.flag;

export const CapstoneMission: React.FC<CapstoneMissionProps> = ({
  lang,
  completedObjectives,
  isSolved,
  hintUnlocked,
  compactLayout = false,
  onCompleteObjective,
  onSubmitFlag,
  onUnlockHint,
}) => {
  const [phase, setPhase] = useState<1 | 2 | 3 | 4>(1);

  // Stage 1: Nmap Terminal on Boss Machine (10.10.9.50)
  const [nmapCmd, setNmapCmd] = useState('nmap -sV 10.10.9.50');
  const [nmapOutput, setNmapOutput] = useState<string | null>(null);

  // Stage 2: Web SQLi on Boss Portal (:8080)
  const [sqlInput, setSqlInput] = useState('admin');
  const [sqlDumped, setSqlDumped] = useState(false);

  // Stage 3: Verify / Extract Hidden Flag
  const [bossFlagCheck, setBossFlagCheck] = useState('');

  // Stage 4: Block Attacker IP in SIEM (198.51.100.77)
  const [siemIpInput, setSiemIpInput] = useState('');
  const [attackerBlocked, setAttackerBlocked] = useState(false);

  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const phaseDone = (id: string) => completedObjectives.includes(id);
  const allCleared =
    phaseDone('cap-phase-1') &&
    phaseDone('cap-phase-2') &&
    phaseDone('cap-phase-3') &&
    phaseDone('cap-phase-4');

  const runBossNmap = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = nmapCmd.trim().toLowerCase();
    if (clean.includes('nmap') && clean.includes('10.10.9.50')) {
      setNmapOutput(
        [
          'Starting Nmap 7.95 against titan-core-01 (10.10.9.50)',
          'PORT     STATE SERVICE VERSION',
          '22/tcp   open  ssh     OpenSSH 9.2p1 (Key-Only)',
          '8080/tcp open  http    Titan Portal Node.js (Vulnerable /api/vault SQLi)',
          '9090/tcp open  siem    Live Egress Telemetry Active',
        ].join('\n')
      );
      onCompleteObjective('cap-phase-1');
      setFeedback({
        ok: true,
        msg:
          lang === 'so'
            ? 'Nmap wuu helay Port 8080 (Titan Portal SQLi). U gudub Marxaladda 2!'
            : 'Nmap discovered open port 8080 (Titan Portal). Proceed to Phase 2 SQLi!',
      });
    } else {
      setFeedback({
        ok: false,
        msg:
          lang === 'so'
            ? 'Qor amarka saxda ah: nmap -sV 10.10.9.50'
            : 'Run: nmap -sV 10.10.9.50 against the Boss target.',
      });
    }
  };

  const runBossSqli = (payload: string) => {
    setSqlInput(payload);
    if (/('\s*or\s*'1'\s*=\s*'1|'\s*or\s*1\s*=\s*1|\bunion\b\s+select)/i.test(payload)) {
      setSqlDumped(true);
      onCompleteObjective('cap-phase-2');
      setFeedback({
        ok: true,
        msg:
          lang === 'so'
            ? 'SQLi wuu guuleystay! Waxaad soo saartay calanka Boss-ka. Nuqul ka qaado oo geli Marxaladda 3!'
            : 'Boss SQLi succeeded! Hidden admin flag revealed. Copy it to Phase 3 & the Flag Box!',
      });
    } else {
      setSqlDumped(false);
      setFeedback({
        ok: false,
        msg:
          lang === 'so'
            ? "Tijaabi SQLi payload sida `' OR '1'='1` si aad u jebiso query-ga."
            : "Inject a SQL breakout payload like `' OR '1'='1` to dump the vault table.",
      });
    }
  };

  const verifyBossFlagPhase = (e: React.FormEvent) => {
    e.preventDefault();
    if (bossFlagCheck.trim().toUpperCase() === BOSS_FLAG.toUpperCase()) {
      onCompleteObjective('cap-phase-3');
      setFeedback({
        ok: true,
        msg:
          lang === 'so'
            ? 'Calanka Boss-ka waa la xaqiijiyay! Hadda xannib IP-ga weeraryahanka qaybta SIEM (Marxaladda 4).'
            : 'Boss Flag verified! Now neutralize the attacker C2 IP in the SIEM console (Phase 4).',
      });
      setPhase(4);
    } else {
      setFeedback({
        ok: false,
        msg:
          lang === 'so'
            ? 'Calanka saxda ah kama helin Marxaladda 2. Hubi inaad ka soo saartay GAASHAAN{...}.'
            : 'Flag does not match. Extract the GAASHAAN{...} flag from Phase 2 first.',
      });
    }
  };

  const blockBossAttackerIp = (e: React.FormEvent) => {
    e.preventDefault();
    if (siemIpInput.trim() === '198.51.100.77') {
      setAttackerBlocked(true);
      onCompleteObjective('cap-phase-4');
      setFeedback({
        ok: true,
        msg:
          lang === 'so'
            ? 'Weeraryahanka 198.51.100.77 waa la xannibay! Mashiinka Boss-ka si buuxda ayaa loo badbaadiyay.'
            : 'Attacker C2 IP 198.51.100.77 blocked in SIEM! Final Boss threat neutralized.',
      });
    } else {
      setFeedback({
        ok: false,
        msg:
          lang === 'so'
            ? 'Eeg log-ga SIEM: IP-ga dibadda ah ee xogta xadayaa waa 198.51.100.77.'
            : 'Inspect the SIEM alert line and enter the exact external attacker IP: 198.51.100.77.',
      });
    }
  };

  return (
    <div className="space-y-5">
      <div className="cyber-panel rounded-2xl px-5 py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#ff2a5f]">
            {lang === 'so'
              ? 'Qaybta 06 · Final Boss Machine (titan-core-01)'
              : 'Lab Environment · Boss Machine (titan-core-01 · 10.10.9.50)'}
          </p>
          <h2 className="mt-0.5 text-lg font-bold text-white">
            {lang === 'so'
              ? 'Howlgalka Blackout: Nmap → Web SQLi → Flag → SIEM Containment'
              : 'Operation Blackout: Nmap → Web SQLi → Hidden Flag → SIEM Block'}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            setPhase(1);
            setFeedback(null);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0f1626] px-4 py-2 text-xs font-medium text-slate-200 hover:text-white hover:border-[#00f0ff]/50 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'so' ? 'Ku laabo Marxaladda 1' : 'Jump to Phase 1'}</span>
        </button>
      </div>

      {/* 4-Stage Boss Chain Stepper */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {(
          [
            { num: 1, id: 'cap-phase-1', so: '01. Nmap Recon', en: '01. Nmap Scan' },
            { num: 2, id: 'cap-phase-2', so: '02. Web SQLi Exploit', en: '02. Web SQLi' },
            { num: 3, id: 'cap-phase-3', so: '03. Xaqiiji Calanka', en: '03. Hidden Flag' },
            { num: 4, id: 'cap-phase-4', so: '04. Xannib IP (SIEM)', en: '04. Block IP in SIEM' },
          ] as const
        ).map((item) => {
          const active = phase === item.num;
          const done = phaseDone(item.id);
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                setPhase(item.num);
                setFeedback(null);
              }}
              className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                active
                  ? 'border-[#00f0ff] bg-[#00f0ff]/12 text-white shadow-[0_0_20px_rgba(0,240,255,0.16)]'
                  : done
                    ? 'border-[#00ff66]/45 bg-[#081b13] text-[#00ff66]'
                    : 'border-slate-800 bg-[#0f1626] text-slate-300 hover:text-white'
              }`}
            >
              <span>{item[lang]}</span>
              {done && <CheckCircle2 className="h-4 w-4 text-[#00ff66] shrink-0" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <div
        className={
          compactLayout
            ? 'grid grid-cols-1 gap-5'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
        }
      >
        {/* Left: Interactive Boss Workbench */}
        <div
          className={`${
            compactLayout ? '' : 'lg:col-span-8'
          } cyber-panel rounded-2xl p-6 space-y-5`}
        >
          {phase === 1 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-5 w-5 text-[#00f0ff]" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-white">
                  {lang === 'so'
                    ? 'Marxaladda 1: Ku baar Nmap mashiinka Boss-ka (10.10.9.50)'
                    : 'Phase 1: Enumerate Boss Machine Ports with Nmap'}
                </h2>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {lang === 'so'
                  ? 'Adeegso terminal-ka hoose si aad u ogaato port-yada ka furan titan-core-01 (10.10.9.50).'
                  : 'Run an Nmap version scan against titan-core-01 (10.10.9.50) to locate its exposed web portal.'}
              </p>

              <form onSubmit={runBossNmap} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={nmapCmd}
                  onChange={(e) => setNmapCmd(e.target.value)}
                  aria-label="Boss Nmap command"
                  className="flex-1 rounded-xl border border-[#00f0ff]/30 bg-[#000000] px-4 py-2.5 font-mono text-sm text-[#00ff66] focus:border-[#00f0ff] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#00f0ff] px-5 py-2.5 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  {lang === 'so' ? 'Bilaaw Nmap' : 'Run Nmap Scan'}
                </button>
              </form>

              {nmapOutput && (
                <div className="space-y-3">
                  <pre className="rounded-xl border border-slate-800 bg-[#000000] p-4 font-mono text-xs sm:text-sm text-[#00ff66] whitespace-pre-wrap">
                    {nmapOutput}
                  </pre>
                  <button
                    type="button"
                    onClick={() => {
                      setPhase(2);
                      setFeedback(null);
                    }}
                    className="rounded-xl bg-[#00ff66] px-4 py-2 text-sm font-bold text-[#0a0e17]"
                  >
                    {lang === 'so' ? 'U gudub Marxaladda 2: Web SQLi →' : 'Proceed to Phase 2: Web SQLi →'}
                  </button>
                </div>
              )}
            </div>
          )}

          {phase === 2 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Database className="h-5 w-5 text-[#ff2a5f]" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-white">
                  {lang === 'so'
                    ? 'Marxaladda 2: Ku jebi Titan Portal (10.10.9.50:8080) SQL Injection'
                    : 'Phase 2: Exploit Titan Portal (:8080) via SQL Injection'}
                </h2>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {lang === 'so'
                  ? 'Soo saar diiwaanka sirta ah ee admin-ka adigoo adeegsanaya SQL Injection payload.'
                  : 'Inject a SQL bypass payload into the exposed :8080/api/vault lookup to extract the hidden Boss Flag.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={sqlInput}
                  onChange={(e) => setSqlInput(e.target.value)}
                  aria-label="Boss portal SQLi input"
                  className="flex-1 rounded-xl border border-[#00f0ff]/30 bg-[#000000] px-4 py-2.5 font-mono text-sm text-[#00ff66] focus:border-[#00f0ff] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => runBossSqli(sqlInput)}
                  className="rounded-xl bg-[#00f0ff] px-5 py-2.5 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  {lang === 'so' ? 'Dir Query' : 'Execute Query'}
                </button>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => runBossSqli("' OR '1'='1")}
                  className="rounded-lg border border-[#ff2a5f]/40 bg-[#ff2a5f]/10 px-3 py-1.5 font-mono text-[#ff2a5f]"
                >
                  &apos; OR &apos;1&apos;=&apos;1
                </button>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#000000] p-4 font-mono text-xs sm:text-sm space-y-2">
                <p className="text-slate-400">
                  Query: SELECT user, secret FROM vault WHERE user = &apos;{sqlInput}&apos;;
                </p>
                {sqlDumped ? (
                  <div className="pt-2 border-t border-slate-800 space-y-1 text-[#00ff66]">
                    <p>row 1 | admin_root | {BOSS_FLAG}</p>
                    <p>row 2 | soc_relay  | c2_outbound=198.51.100.77</p>
                  </div>
                ) : (
                  <p className="text-slate-500">0 secret vault rows dumped.</p>
                )}
              </div>

              {sqlDumped && (
                <button
                  type="button"
                  onClick={() => {
                    setBossFlagCheck(BOSS_FLAG);
                    setPhase(3);
                    setFeedback(null);
                  }}
                  className="rounded-xl bg-[#00ff66] px-4 py-2 text-sm font-bold text-[#0a0e17]"
                >
                  {lang === 'so' ? 'U gudub Marxaladda 3: Calanka →' : 'Proceed to Phase 3: Verify Flag →'}
                </button>
              )}
            </div>
          )}

          {phase === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white">
                {lang === 'so'
                  ? 'Marxaladda 3: Xaqiiji Calanka Sirta ah ee Boss-ka'
                  : 'Phase 3: Confirm Extracted Boss Flag'}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {lang === 'so'
                  ? 'Geli calanka GAASHAAN{...} ee aad ka heshay Marxaladda 2 (sidoo kale ku gudbi sanduuqa "Submit Lab Flag" si aad u hesho +150 XP).'
                  : 'Verify the extracted GAASHAAN{...} flag here (and submit it in the right-hand Flag Card to unlock +150 XP).'}
              </p>

              <form onSubmit={verifyBossFlagPhase} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={bossFlagCheck}
                  onChange={(e) => setBossFlagCheck(e.target.value)}
                  placeholder="GAASHAAN{...}"
                  aria-label="Boss flag phase verification"
                  className="flex-1 rounded-xl border border-[#00f0ff]/30 bg-[#000000] px-4 py-2.5 font-mono text-sm text-[#00ff66] focus:border-[#00f0ff] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#00f0ff] px-5 py-2.5 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  {lang === 'so' ? 'Xaqiiji Calanka' : 'Verify Flag'}
                </button>
              </form>
            </div>
          )}

          {phase === 4 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-[#ff2a5f]" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-white">
                  {lang === 'so'
                    ? 'Marxaladda 4: Ka Xannib IP-ga Weeraryahanka Qaybta SIEM'
                    : 'Phase 4: Block Attacker C2 IP in SIEM Firewall'}
                </h2>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {lang === 'so'
                  ? 'Eeg log-ga SIEM ee hoose, aqoonso IP-ga dibadda ah ee xogta xadayaa, kadibna ku xannib Firewall-ka.'
                  : 'Inspect the live egress SIEM alert below and deploy a Firewall BLOCK rule against the external attacker IP.'}
              </p>

              <div className="rounded-xl border border-slate-800 bg-[#000000] p-4 font-mono text-xs sm:text-sm space-y-1.5 overflow-x-auto">
                <p className="text-slate-400">
                  06:12:04 ALLOW   10.10.4.18  → 10.10.1.5:53       DNS updates.ubuntu.com
                </p>
                <p className={attackerBlocked ? 'text-[#00ff66]' : 'text-[#ff2a5f]'}>
                  {attackerBlocked
                    ? '06:14:22 DENIED  10.10.9.50  → 198.51.100.77:443 [BLOCKED BY ANALYST ACL]'
                    : '06:14:22 ALERT   10.10.9.50  → 198.51.100.77:443 EXFIL /vault_dump.tar.gz'}
                </p>
              </div>

              <form onSubmit={blockBossAttackerIp} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={siemIpInput}
                  onChange={(e) => setSiemIpInput(e.target.value)}
                  placeholder="BLOCK IP (e.g. 198.51.100.77)"
                  aria-label="Attacker IP to block"
                  className="flex-1 rounded-xl border border-[#00f0ff]/30 bg-[#000000] px-4 py-2.5 font-mono text-sm text-[#00ff66] focus:border-[#00f0ff] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#ff2a5f] px-5 py-2.5 text-sm font-bold text-white hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  {lang === 'so' ? 'Xannib IP-ga (BLOCK)' : 'Block Attacker IP'}
                </button>
              </form>
            </div>
          )}

          {feedback && (
            <div
              className={`rounded-xl border p-4 text-sm leading-relaxed ${
                feedback.ok
                  ? 'border-[#00ff66]/45 bg-[#00ff66]/10 text-emerald-100'
                  : 'border-[#ff2a5f]/45 bg-[#ff2a5f]/10 text-rose-100'
              }`}
            >
              {feedback.msg}
            </div>
          )}
        </div>

        {/* Right: Flag Submission Card + Boss Mission Status */}
        <div className={compactLayout ? 'space-y-5' : 'lg:col-span-4 space-y-6'}>
          <FlagSubmissionCard
            labId="capstone"
            lang={lang}
            isSolved={isSolved}
            hintUnlocked={hintUnlocked}
            onSubmitFlag={onSubmitFlag}
            onUnlockHint={onUnlockHint}
          />

          <div className="cyber-panel rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              {allCleared ? (
                <ShieldCheck className="h-5 w-5 text-[#00ff66]" aria-hidden="true" />
              ) : (
                <Lock className="h-5 w-5 text-[#00f0ff]" aria-hidden="true" />
              )}
              <h2 className="text-base font-semibold text-white">
                {allCleared
                  ? lang === 'so'
                    ? 'Boss Machine Waa La Qabtay!'
                    : 'Boss Machine Neutralized'
                  : lang === 'so'
                    ? 'Xaaladda Howlgalka Boss-ka'
                    : 'Boss Chain Status'}
              </h2>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {allCleared
                ? lang === 'so'
                  ? 'Hambalyo! Waxaad isku dartay Nmap, SQL Injection, Helitaanka Calanka, iyo Xannibaadda SIEM.'
                  : 'Outstanding work! You chained Nmap recon, SQLi exploitation, Flag capture, and SIEM IP blocking end-to-end.'
                : lang === 'so'
                  ? 'Dhameystir dhammaan 4-ta tallaabo ee mashiinka titan-core-01 kuna gudbi calanka.'
                  : 'Complete all 4 chain phases on titan-core-01 and submit the captured flag above.'}
            </p>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-sm font-mono">
              <span className="text-slate-400">Chain Phases</span>
              <span className="text-[#00ff66] font-bold">
                {completedObjectives.filter((id) => id.startsWith('cap-')).length} / 4
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
