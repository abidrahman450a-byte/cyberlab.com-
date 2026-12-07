import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Pause, Play, Plus, Search, ShieldAlert, Trash2 } from 'lucide-react';
import { SIEM_ATTACK_WAVES, SIEM_BASE_EVENTS } from '../data/simulationData';
import { FirewallRule, LabId, Language, SiemLogEvent } from '../types/cyber';
import { FlagSubmissionCard } from './FlagSubmissionCard';

interface SiemSocLabProps {
  lang: Language;
  completedObjectives: string[];
  isSolved: boolean;
  hintUnlocked: boolean;
  compactLayout?: boolean;
  onCompleteObjective: (id: string) => void;
  onSubmitFlag: (labId: Exclude<LabId, 'home' | 'overview'>, xpReward: number) => void;
  onUnlockHint: (labId: Exclude<LabId, 'home' | 'overview'>, hintCost: number) => void;
}

const OBJECTIVES = [
  {
    id: 'siem-inspect-payload',
    so: 'Guji dhacdo CRITICAL/HIGH ah si aad u baarto Packet Hex & ASCII payload-ka (oo ka hel calanka GAASHAAN{...})',
    en: 'Select a CRITICAL or HIGH alert to inspect its raw Packet Hex & ASCII payload (find the GAASHAAN{...} flag)',
  },
  {
    id: 'siem-block-ssh',
    so: 'Ku dar xeer Firewall ah oo xannibaya IP-ga weerarka SSH Brute Force (185.220.101.45)',
    en: 'Add a Firewall rule blocking the SSH brute-force IP (185.220.101.45)',
  },
  {
    id: 'siem-block-c2',
    so: 'Jooji xiriirka DNS Exfiltration ee u socda C2 server-ka (45.142.212.90)',
    en: 'Block outbound DNS exfiltration toward the external C2 IP (45.142.212.90)',
  },
  {
    id: 'siem-isolate-host',
    so: 'Karantiil (Isolate) mashiinka gudaha ee la jabsaday (10.10.4.77) si loo joojiyo SMB Ransomware',
    en: 'Isolate the compromised internal host (10.10.4.77) to stop SMB lateral movement',
  },
];

function nowTimeStr(): string {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
}

export const SiemSocLab: React.FC<SiemSocLabProps> = ({
  lang,
  completedObjectives,
  isSolved,
  hintUnlocked,
  compactLayout = false,
  onCompleteObjective,
  onSubmitFlag,
  onUnlockHint,
}) => {
  const [isStreaming, setIsStreaming] = useState(true);
  const [activeWave, setActiveWave] = useState<'all' | 'ssh_bruteforce' | 'dns_exfil' | 'ransomware_smb'>('all');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'critical' | 'high'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isolatedHosts, setIsolatedHosts] = useState<string[]>([]);
  const [falsePositiveWarning, setFalsePositiveWarning] = useState<string | null>(null);

  const [rules, setRules] = useState<FirewallRule[]>([
    {
      id: 'rule-default-1',
      action: 'ALLOW',
      sourceIp: '10.10.0.0/16',
      destPort: '53',
      protocol: 'DNS',
      description: 'Allow internal corporate DNS resolution',
    },
  ]);

  const [ruleAction, setRuleAction] = useState<'BLOCK' | 'RATE_LIMIT'>('BLOCK');
  const [ruleIp, setRuleIp] = useState('185.220.101.45');
  const [rulePort, setRulePort] = useState('ANY');

  const [events, setEvents] = useState<SiemLogEvent[]>(() => {
    const initial: SiemLogEvent[] = [
      ...SIEM_ATTACK_WAVES.ssh_bruteforce,
      ...SIEM_BASE_EVENTS,
      ...SIEM_ATTACK_WAVES.dns_exfil,
      ...SIEM_ATTACK_WAVES.ransomware_smb,
    ].map((e, idx) => ({
      ...e,
      id: `seed-${idx}`,
      timestamp: nowTimeStr(),
    }));
    return initial;
  });

  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id || '');

  const isEventBlockedByControls = (ev: Omit<SiemLogEvent, 'id' | 'timestamp'>) => {
    if (isolatedHosts.includes(ev.sourceIp)) return true;
    return rules.some((r) => {
      if (r.action !== 'BLOCK' && r.action !== 'RATE_LIMIT') return false;
      const ipMatch = r.sourceIp === ev.sourceIp || r.sourceIp === ev.destIp;
      const portMatch = r.destPort === 'ANY' || Number(r.destPort) === ev.destPort;
      return ipMatch && portMatch;
    });
  };

  useEffect(() => {
    if (!isStreaming) return;
    const interval = setInterval(() => {
      const pool: Omit<SiemLogEvent, 'id' | 'timestamp'>[] = [...SIEM_BASE_EVENTS];

      if (activeWave === 'all' || activeWave === 'ssh_bruteforce') {
        pool.push(...SIEM_ATTACK_WAVES.ssh_bruteforce);
      }
      if (activeWave === 'all' || activeWave === 'dns_exfil') {
        pool.push(...SIEM_ATTACK_WAVES.dns_exfil);
      }
      if (activeWave === 'all' || activeWave === 'ransomware_smb') {
        pool.push(...SIEM_ATTACK_WAVES.ransomware_smb);
      }

      const template = pool[Math.floor(Math.random() * pool.length)];
      const blocked = isEventBlockedByControls(template);
      const nextEvent: SiemLogEvent = {
        ...template,
        action: blocked ? 'DENY' : template.action,
        severity: blocked ? 'low' : template.severity,
        message: blocked ? `[MITIGATED BY RULE] ${template.message}` : template.message,
        id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: nowTimeStr(),
      };

      setEvents((prev) => [nextEvent, ...prev.slice(0, 44)]);
    }, 2600);

    return () => clearInterval(interval);
  }, [isStreaming, activeWave, rules, isolatedHosts]);

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (severityFilter === 'critical' && e.severity !== 'critical') return false;
      if (severityFilter === 'high' && e.severity !== 'high' && e.severity !== 'critical') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          e.sourceIp.toLowerCase().includes(q) ||
          e.destIp.toLowerCase().includes(q) ||
          e.message.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          String(e.destPort).includes(q)
        );
      }
      return true;
    });
  }, [events, severityFilter, searchQuery]);

  const selectedEvent =
    events.find((e) => e.id === selectedEventId) || filteredEvents[0] || events[0];

  const handleSelectEvent = (ev: SiemLogEvent) => {
    setSelectedEventId(ev.id);
    if (ev.severity === 'critical' || ev.severity === 'high' || ev.isMalicious) {
      onCompleteObjective('siem-inspect-payload');
    }
  };

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanIp = ruleIp.trim();
    const cleanPort = rulePort.trim().toUpperCase() || 'ANY';
    if (!cleanIp) return;

    if (cleanIp === '10.10.1.5' || cleanIp === '192.168.1.50' || cleanIp === '10.10.4.25') {
      setFalsePositiveWarning(
        lang === 'so'
          ? `Digniin: ${cleanIp} waa adeeg muhiim ah oo shirkadda leedahay! Ha xannibin traffic-ga saxda ah.`
          : `False-Positive Alert: ${cleanIp} is a critical legitimate corporate service. Avoid blocking production traffic.`
      );
      return;
    }

    setFalsePositiveWarning(null);
    const newRule: FirewallRule = {
      id: `rule-${Date.now()}`,
      action: ruleAction,
      sourceIp: cleanIp,
      destPort: cleanPort,
      protocol: 'ANY',
      description: `SOC Analyst ${ruleAction} rule for ${cleanIp}`,
    };
    setRules((prev) => [newRule, ...prev]);

    if (cleanIp === '185.220.101.45') {
      onCompleteObjective('siem-block-ssh');
    }
    if (cleanIp === '45.142.212.90') {
      onCompleteObjective('siem-block-c2');
    }
  };

  const toggleIsolateHost = (ip: string) => {
    setIsolatedHosts((prev) => {
      const exists = prev.includes(ip);
      const next = exists ? prev.filter((x) => x !== ip) : [...prev, ip];
      if (!exists && ip === '10.10.4.77') {
        onCompleteObjective('siem-isolate-host');
      }
      return next;
    });
  };

  const activeAlertsCount = events.filter(
    (e) => e.isMalicious && e.action !== 'DENY'
  ).length;

  return (
    <div className="space-y-5">
      <div className="cyber-panel rounded-2xl px-5 py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#00f0ff]">
            {lang === 'so' ? 'Qaybta 03 · SOC & SIEM' : 'Lab Environment · SOC & Firewall'}
          </p>
          <h2 className="mt-0.5 text-lg font-bold text-white">
            {lang === 'so'
              ? 'Xarunta La-Socodka Weerarrada (SIEM & Firewall)'
              : 'Live SIEM Event Triage & Containment Console'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-[#00f0ff]/20 bg-[#0f1626] p-1">
            {(
              [
                { id: 'all', label: lang === 'so' ? 'Dhammaan' : 'All Waves' },
                { id: 'ssh_bruteforce', label: 'SSH Brute' },
                { id: 'dns_exfil', label: 'DNS Exfil' },
                { id: 'ransomware_smb', label: 'SMB Lateral' },
              ] as const
            ).map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setActiveWave(w.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeWave === w.id
                    ? 'bg-[#00f0ff] text-[#0a0e17] font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsStreaming((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#00f0ff]/30 bg-[#0f1626] px-4 py-2 text-xs font-semibold text-white hover:border-[#00f0ff] transition-colors whitespace-nowrap shrink-0"
          >
            {isStreaming ? (
              <>
                <Pause className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>{lang === 'so' ? 'Haki Log-ga' : 'Pause Stream'}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#00ff66]" aria-hidden="true" />
                <span>{lang === 'so' ? 'Sii Wad Log-ga' : 'Resume Stream'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div
        className={
          compactLayout
            ? 'grid grid-cols-1 gap-5'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
        }
      >
        {/* Left: SIEM Event Feed */}
        <div className={compactLayout ? 'space-y-4' : 'lg:col-span-7 space-y-4'}>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'so'
                    ? 'Ku raadi IP, port, ama fariin (tusaale: 185.220)...'
                    : 'Filter by IP, port, category, or message...'
                }
                aria-label="Filter SIEM logs"
                className="w-full rounded-xl border border-[#00f0ff]/25 bg-[#070b13] py-2.5 pl-9 pr-3 text-sm font-mono text-[#00ff66] placeholder:text-slate-500 focus:border-[#00f0ff] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1 rounded-xl border border-[#00f0ff]/20 bg-[#0f1626] p-1 shrink-0">
              {(['all', 'high', 'critical'] as const).map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setSeverityFilter(sev)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                    severityFilter === sev
                      ? 'bg-[#00f0ff]/20 text-[#00f0ff] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          <div className="cyber-panel rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 bg-[#070b13] px-4 py-3 text-sm text-slate-300">
              <span>
                {lang === 'so' ? 'Dhacdooyinka Tooska ah' : 'Event Stream'} ({filteredEvents.length})
              </span>
              <span
                className={`font-mono text-xs font-bold ${
                  activeAlertsCount > 0 ? 'text-[#ff2a5f]' : 'text-[#00ff66]'
                }`}
              >
                {activeAlertsCount > 0
                  ? `${activeAlertsCount} UNMITIGATED ALERTS`
                  : 'THREATS CONTAINED'}
              </span>
            </div>

            <div className="max-h-[540px] overflow-y-auto divide-y divide-slate-800/70 bg-[#05080f]">
              {filteredEvents.map((ev) => {
                const isSelected = selectedEvent?.id === ev.id;
                const sevColor =
                  ev.action === 'DENY'
                    ? 'text-[#00ff66]'
                    : ev.severity === 'critical'
                      ? 'text-[#ff2a5f]'
                      : ev.severity === 'high'
                        ? 'text-amber-400'
                        : 'text-slate-400';

                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => handleSelectEvent(ev)}
                    className={`w-full text-left px-4 py-3.5 transition-colors hover:bg-[#00f0ff]/5 ${
                      isSelected ? 'bg-[#00f0ff]/10' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-mono">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-slate-500 tabular-nums shrink-0">
                          {ev.timestamp}
                        </span>
                        <span className={`font-bold shrink-0 ${sevColor}`}>
                          [{ev.action === 'DENY' ? 'BLOCKED' : ev.severity.toUpperCase()}]
                        </span>
                        <span className="text-[#00f0ff] truncate">
                          {ev.sourceIp} → {ev.destIp}:{ev.destPort}
                        </span>
                      </div>
                      <span className="text-slate-400 shrink-0">{ev.protocol}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-200 line-clamp-1">
                      {ev.message}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Flag Submission + Deep Packet Inspector + Firewall Rule Builder */}
        <div className={compactLayout ? 'space-y-5' : 'lg:col-span-5 space-y-5'}>
          <FlagSubmissionCard
            labId="siem"
            lang={lang}
            isSolved={isSolved}
            hintUnlocked={hintUnlocked}
            onSubmitFlag={onSubmitFlag}
            onUnlockHint={onUnlockHint}
          />

          {selectedEvent && (
            <div className="cyber-panel rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <h2 className="text-base font-semibold text-white">
                  {lang === 'so' ? 'Baaraha Packet & Payload' : 'Deep Packet Inspector'}
                </h2>
                <span className="font-mono text-xs text-[#00f0ff]">
                  {selectedEvent.category}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm font-mono">
                <div className="rounded-xl bg-[#070b13] px-3 py-2 border border-slate-800">
                  <span className="text-slate-400 block text-xs">SRC IP</span>
                  <span className="text-white">{selectedEvent.sourceIp}</span>
                </div>
                <div className="rounded-xl bg-[#070b13] px-3 py-2 border border-slate-800">
                  <span className="text-slate-400 block text-xs">DEST</span>
                  <span className="text-white">
                    {selectedEvent.destIp}:{selectedEvent.destPort}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#000000] p-4 font-mono text-xs sm:text-sm space-y-1.5">
                <p className="text-emerald-400/80">HEX: {selectedEvent.payloadHex}</p>
                <p className="text-[#00ff66] break-all">
                  ASCII: {selectedEvent.payloadAscii}
                </p>
                <p className="text-slate-400">Origin: {selectedEvent.geo}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const target =
                    selectedEvent.sourceIp === '10.10.4.77' &&
                    selectedEvent.destIp === '45.142.212.90'
                      ? '45.142.212.90'
                      : selectedEvent.sourceIp;
                  setRuleIp(target);
                }}
                className="rounded-lg border border-[#00f0ff]/35 bg-[#070b13] px-3.5 py-2 text-xs font-semibold text-[#00f0ff] hover:border-[#00f0ff] transition-colors"
              >
                {lang === 'so' ? 'Ku buuxi Firewall-ka' : 'Copy IP to Firewall Rule'}
              </button>
            </div>
          )}

          <div className="cyber-panel rounded-2xl p-5 space-y-4">
            <h2 className="text-base font-semibold text-white">
              {lang === 'so' ? 'Samee Xeer Firewall (ACL)' : 'Firewall Rule Builder'}
            </h2>

            <form onSubmit={handleAddRule} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <select
                value={ruleAction}
                onChange={(e) => setRuleAction(e.target.value as 'BLOCK' | 'RATE_LIMIT')}
                aria-label="Firewall action"
                className="sm:col-span-4 rounded-xl border border-slate-700 bg-[#070b13] px-2.5 py-2 font-mono text-xs text-[#00f0ff] focus:border-[#00f0ff] focus:outline-none"
              >
                <option value="BLOCK">BLOCK</option>
                <option value="RATE_LIMIT">RATE_LIMIT</option>
              </select>
              <input
                type="text"
                value={ruleIp}
                onChange={(e) => setRuleIp(e.target.value)}
                placeholder="IP Address"
                aria-label="Target IP"
                className="sm:col-span-5 rounded-xl border border-slate-700 bg-[#070b13] px-3 py-2 font-mono text-xs text-[#00ff66] focus:border-[#00f0ff] focus:outline-none"
              />
              <input
                type="text"
                value={rulePort}
                onChange={(e) => setRulePort(e.target.value)}
                placeholder="Port/ANY"
                aria-label="Target Port"
                className="sm:col-span-3 rounded-xl border border-slate-700 bg-[#070b13] px-2.5 py-2 font-mono text-xs text-[#00ff66] focus:border-[#00f0ff] focus:outline-none"
              />
              <button
                type="submit"
                className="sm:col-span-12 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#00f0ff] px-4 py-2.5 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'so' ? 'Hirgeli Xeerka' : 'Deploy Firewall Rule'}</span>
              </button>
            </form>

            {falsePositiveWarning && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
                {falsePositiveWarning}
              </div>
            )}

            <div className="space-y-1.5 max-h-36 overflow-y-auto">
              {rules.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#070b13] px-3 py-2 font-mono text-xs"
                >
                  <span className="text-slate-200 truncate">
                    <span
                      className={
                        r.action === 'ALLOW' ? 'text-[#00ff66]' : 'text-[#ff2a5f]'
                      }
                    >
                      {r.action}
                    </span>{' '}
                    {r.sourceIp} · PORT {r.destPort}
                  </span>
                  {r.id !== 'rule-default-1' && (
                    <button
                      type="button"
                      onClick={() => setRules((prev) => prev.filter((x) => x.id !== r.id))}
                      aria-label="Delete rule"
                      className="text-slate-500 hover:text-[#ff2a5f] transition-colors"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
              <div className="text-xs sm:text-sm">
                <p className="font-medium text-white">
                  {lang === 'so' ? 'Karantiilka Mashiinka (10.10.4.77)' : 'Endpoint Containment (10.10.4.77)'}
                </p>
                <p className="text-slate-400">
                  {lang === 'so' ? 'Ka saar shabakadda haddii SMB ransomware jiro' : 'Quarantine host from internal VLAN'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleIsolateHost('10.10.4.77')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  isolatedHosts.includes('10.10.4.77')
                    ? 'bg-[#00ff66]/15 text-[#00ff66] border border-[#00ff66]/50'
                    : 'bg-[#ff2a5f]/15 text-[#ff2a5f] border border-[#ff2a5f]/50 hover:bg-[#ff2a5f]/25'
                }`}
              >
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isolatedHosts.includes('10.10.4.77')
                    ? lang === 'so'
                      ? 'Waa La Karantiilay'
                      : 'Host Isolated'
                    : lang === 'so'
                      ? 'Karantiil Host'
                      : 'Isolate Host'}
                </span>
              </button>
            </div>
          </div>

          <div className="cyber-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">
                {lang === 'so' ? 'Hadafyada Layliga' : 'Lab Objectives'}
              </h2>
              <span className="text-sm font-mono tabular-nums text-[#00f0ff]">
                {completedObjectives.filter((id) => id.startsWith('siem-')).length} /{' '}
                {OBJECTIVES.length}
              </span>
            </div>
            <ul className="space-y-2.5">
              {OBJECTIVES.map((obj) => {
                const done = completedObjectives.includes(obj.id);
                return (
                  <li
                    key={obj.id}
                    className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                      done ? 'text-[#00ff66]' : 'text-slate-200'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 mt-1 ${
                        done ? 'text-[#00ff66]' : 'text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{obj[lang]}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
