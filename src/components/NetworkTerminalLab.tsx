import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Lock, RefreshCw, ShieldAlert, Terminal as TerminalIcon } from 'lucide-react';
import { INITIAL_NETWORK_HOSTS } from '../data/simulationData';
import { LabId, Language, NetworkHost } from '../types/cyber';
import { FlagSubmissionCard } from './FlagSubmissionCard';

interface NetworkTerminalLabProps {
  lang: Language;
  completedObjectives: string[];
  isSolved: boolean;
  hintUnlocked: boolean;
  compactLayout?: boolean;
  onCompleteObjective: (id: string) => void;
  onSubmitFlag: (labId: Exclude<LabId, 'home' | 'overview'>, xpReward: number) => void;
  onUnlockHint: (labId: Exclude<LabId, 'home' | 'overview'>, hintCost: number) => void;
}

interface TerminalLine {
  id: string;
  type: 'cmd' | 'output' | 'success' | 'warn';
  text: string;
}

const OBJECTIVES = [
  {
    id: 'net-scan-dmz',
    so: 'Ku baar shabakadda DMZ adigoo isticmaalaya nmap ama gobuster (tusaale: nmap -sV 10.10.2.0/24)',
    en: 'Scan the DMZ hosts using nmap or gobuster (e.g., nmap -sV 10.10.2.0/24)',
  },
  {
    id: 'net-extract-flag',
    so: 'Hel calanka GAASHAAN{...} adigoo adeegsanaya cat flag.txt, ftp 10.10.2.19, ama curl',
    en: 'Extract the GAASHAAN{...} flag via cat flag.txt, ftp 10.10.2.19, or curl path traversal',
  },
  {
    id: 'net-close-legacy',
    so: 'Xir port-yada halista ah ee legacy-ftp-02 (Port 21 FTP iyo Port 23 Telnet)',
    en: 'Close legacy cleartext ports on legacy-ftp-02 (Port 21 FTP and Port 23 Telnet)',
  },
  {
    id: 'net-patch-apache',
    so: 'Cusbooneysii oo hagaaji Apache 2.4.49 ee ku jira dmz-portal-01',
    en: 'Patch the vulnerable Apache 2.4.49 service on dmz-portal-01',
  },
];

const COMMAND_SUGGESTIONS = [
  'help',
  'whoami',
  'ls',
  'cat flag.txt',
  'cat notes.txt',
  'nmap -sV 10.10.2.0/24',
  'gobuster dir -u http://10.10.2.14',
  'ping 10.10.2.14',
  'ftp 10.10.2.19',
  'curl http://10.10.2.14/cgi-bin/.%2e/etc/app/flag.txt',
  'clear',
];

export const NetworkTerminalLab: React.FC<NetworkTerminalLabProps> = ({
  lang,
  completedObjectives,
  isSolved,
  hintUnlocked,
  compactLayout = false,
  onCompleteObjective,
  onSubmitFlag,
  onUnlockHint,
}) => {
  const [hosts, setHosts] = useState<NetworkHost[]>(() =>
    JSON.parse(JSON.stringify(INITIAL_NETWORK_HOSTS))
  );
  const [selectedHostId, setSelectedHostId] = useState<string>('dmz-web');
  const [inputCmd, setInputCmd] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [activePacketEdge, setActivePacketEdge] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      type: 'output',
      text: 'Gaashaan Kali Linux Terminal · Operator: kali@gaashaan-range (192.168.50.8)',
    },
    {
      id: 'init-2',
      type: 'output',
      text:
        lang === 'so'
          ? 'Qor "help" si aad u aragto amarrada (ls, cat flag.txt, whoami, ping, nmap, gobuster, clear).'
          : 'Type "help" for commands (ls, cat flag.txt, whoami, ping, nmap, gobuster, clear).',
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((tId) => window.clearTimeout(tId));
    };
  }, []);

  const selectedHost = hosts.find((h) => h.id === selectedHostId) || hosts[0];

  const appendLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l, idx) => ({
        ...l,
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      })),
    ]);
  };

  // Realistic line-by-line progressive typing output
  const streamOutputLines = (rows: { type: TerminalLine['type']; text: string }[], stepMs = 75) => {
    setIsTyping(true);
    rows.forEach((row, idx) => {
      const timer = window.setTimeout(() => {
        appendLines([row]);
        if (idx === rows.length - 1) {
          setIsTyping(false);
        }
      }, idx * stepMs);
      timersRef.current.push(timer);
    });
  };

  const triggerEdgeAnimation = (targetId: string) => {
    setActivePacketEdge(targetId);
    setTimeout(() => setActivePacketEdge(null), 1100);
  };

  const handleClosePort = (hostId: string, portNum: number) => {
    setHosts((prev) =>
      prev.map((h) => {
        if (h.id !== hostId) return h;
        const updatedPorts = h.ports.map((p) =>
          p.port === portNum
            ? { ...p, state: 'closed' as const, risk: 'nominal' as const }
            : p
        );
        const anyCritical = updatedPorts.some(
          (p) => p.state === 'open' && p.risk === 'critical'
        );
        return {
          ...h,
          ports: updatedPorts,
          status: anyCritical ? h.status : 'hardened',
        };
      })
    );

    if (hostId === 'dmz-ftp') {
      const target = hosts.find((h) => h.id === 'dmz-ftp');
      const otherPortClosed = target?.ports.some(
        (p) => p.port !== portNum && p.state === 'closed'
      );
      if (otherPortClosed) {
        onCompleteObjective('net-close-legacy');
      }
    }
  };

  const handlePatchApache = () => {
    setHosts((prev) =>
      prev.map((h) => {
        if (h.id !== 'dmz-web') return h;
        return {
          ...h,
          status: 'hardened',
          ports: h.ports.map((p) =>
            p.port === 80 || p.port === 443
              ? {
                  ...p,
                  version:
                    p.port === 443
                      ? 'Apache httpd 2.4.62 (Patched TLS 1.3)'
                      : 'Apache httpd 2.4.62 (Patched)',
                  risk: 'nominal',
                  cve: undefined,
                }
              : p
          ),
        };
      })
    );
    onCompleteObjective('net-patch-apache');
    appendLines([
      {
        type: 'success',
        text: '[BLUE TEAM] Upgraded dmz-portal-01 (10.10.2.14) Apache httpd 2.4.49 -> 2.4.62. CVE-2021-41773 remediated.',
      },
    ]);
  };

  const executeCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);
    appendLines([{ type: 'cmd', text: `operator@kali:~$ ${cmd}` }]);

    const parts = cmd.split(/\s+/);
    const bin = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (bin === 'clear') {
      timersRef.current.forEach((tId) => window.clearTimeout(tId));
      timersRef.current = [];
      setIsTyping(false);
      setLines([]);
      return;
    }

    if (bin === 'whoami') {
      appendLines([
        {
          type: 'output',
          text: 'kali-operator (uid=1000(operator) gid=1000(operator) groups=1000(operator),27(sudo),132(wireshark))',
        },
      ]);
      return;
    }

    if (bin === 'help') {
      appendLines([
        {
          type: 'output',
          text: [
            'Supported Linux & Pentest Commands:',
            '  whoami                           Print current operator user & privileges',
            '  ls                               List files in /home/operator',
            '  cat <file>                       Read local file (try: cat flag.txt)',
            '  ping <ip>                        Verify ICMP reachability to target host',
            '  nmap [-sV] <ip | 10.10.2.0/24>   Enumerate open ports & service versions',
            '  gobuster dir -u <url>            Brute-force hidden web directories',
            '  curl <url>                       Fetch HTTP page or test path traversal',
            '  ftp <ip>                         Connect to FTP service (10.10.2.19)',
            '  ssh <user@ip>                    Test SSH public-key configuration',
            '  close-port <ip> <port>           Blue Team: firewall-block port on host',
            '  patch <ip>                       Blue Team: upgrade Apache on 10.10.2.14',
            '  clear                            Clear terminal screen',
          ].join('\n'),
        },
      ]);
      return;
    }

    if (bin === 'ls') {
      const localFiles = Object.keys(hosts[0].files || {}).join('   ');
      appendLines([{ type: 'output', text: localFiles }]);
      return;
    }

    if (bin === 'cat') {
      const file = args[0];
      const content = hosts[0].files?.[file];
      if (!content) {
        appendLines([{ type: 'warn', text: `cat: ${file || ''}: No such file or directory` }]);
      } else {
        const isFlagFile = file === 'flag.txt';
        if (isFlagFile) {
          onCompleteObjective('net-extract-flag');
        }
        appendLines([{ type: isFlagFile ? 'success' : 'output', text: content }]);
      }
      return;
    }

    if (bin === 'ping') {
      const targetIp = args[0];
      const host = hosts.find((h) => h.ip === targetIp);
      if (!host) {
        appendLines([
          { type: 'warn', text: `PING ${targetIp || '?'}: Destination Host Unreachable` },
        ]);
        return;
      }
      triggerEdgeAnimation(host.id);
      setSelectedHostId(host.id);
      streamOutputLines([
        { type: 'output', text: `PING ${host.ip} (${host.name}): 56(84) bytes of data.` },
        { type: 'output', text: `64 bytes from ${host.ip}: icmp_seq=1 ttl=63 time=1.42 ms` },
        { type: 'output', text: `64 bytes from ${host.ip}: icmp_seq=2 ttl=63 time=1.35 ms` },
        { type: 'output', text: `64 bytes from ${host.ip}: icmp_seq=3 ttl=63 time=1.29 ms` },
        { type: 'success', text: `--- ${host.ip} ping statistics: 3 packets transmitted, 3 received, 0% packet loss ---` },
      ]);
      return;
    }

    if (bin === 'gobuster') {
      const urlArg = args.find((a) => a.includes('10.10.')) || 'http://10.10.2.14';
      if (!urlArg.includes('10.10.2.14')) {
        appendLines([
          { type: 'warn', text: 'Gobuster: Target unreachable. Try: gobuster dir -u http://10.10.2.14' },
        ]);
        return;
      }
      onCompleteObjective('net-scan-dmz');
      triggerEdgeAnimation('dmz-web');
      setSelectedHostId('dmz-web');
      streamOutputLines([
        { type: 'output', text: '===============================================================' },
        { type: 'output', text: 'Gobuster v3.6 · Directory Enumeration Mode' },
        { type: 'output', text: `Target: ${urlArg} | Wordlist: /usr/share/wordlists/common.txt` },
        { type: 'output', text: '===============================================================' },
        { type: 'output', text: '/index.html           (Status: 200) [Size: 1420]' },
        { type: 'warn', text: '/cgi-bin/             (Status: 403) [Apache 2.4.49 traversal vector]' },
        { type: 'output', text: '/assets               (Status: 301) [--> http://10.10.2.14/assets/]' },
        { type: 'success', text: '/admin-backup         (Status: 200) [Hint: curl http://10.10.2.14/cgi-bin/.%2e/etc/app/flag.txt]' },
      ], 90);
      return;
    }

    if (bin === 'nmap') {
      const targetArg = args.find((a) => !a.startsWith('-')) || '';
      const isSubnet = targetArg === '10.10.2.0/24' || targetArg === '10.10.0.0/16';
      const targets = isSubnet
        ? hosts.filter((h) => h.ip.startsWith('10.10.2.'))
        : hosts.filter((h) => h.ip === targetArg);

      if (targets.length === 0) {
        appendLines([
          {
            type: 'warn',
            text: `Nmap: Specify a valid target IP (e.g. 10.10.2.14, 10.10.2.19) or 10.10.2.0/24.`,
          },
        ]);
        return;
      }

      onCompleteObjective('net-scan-dmz');
      triggerEdgeAnimation(targets[0].id);
      setSelectedHostId(targets[0].id);

      const scanRows: { type: TerminalLine['type']; text: string }[] = [
        { type: 'output', text: `Starting Nmap 7.95 ( https://nmap.org ) against ${targetArg}` },
      ];

      targets.forEach((h) => {
        const rows =
          h.ports.length === 0
            ? '  No open ports.'
            : h.ports
                .map(
                  (p) =>
                    `  ${String(p.port + '/' + p.protocol.toLowerCase()).padEnd(10)} ${p.state.padEnd(10)} ${p.service.padEnd(12)} ${p.version}${p.cve ? ` [${p.cve}]` : ''}`
                )
                .join('\n');
        scanRows.push({
          type: 'output',
          text: `Nmap scan report for ${h.name} (${h.ip})\nPORT       STATE      SERVICE      VERSION\n${rows}`,
        });
      });

      scanRows.push({
        type: 'success',
        text: `Nmap done: ${targets.length} IP address(es) scanned in 1.18 seconds`,
      });

      streamOutputLines(scanRows, 110);
      return;
    }

    if (bin === 'ftp') {
      const targetIp = args[0];
      const ftpHost = hosts.find((h) => h.ip === targetIp && h.id === 'dmz-ftp');
      if (!ftpHost) {
        appendLines([{ type: 'warn', text: `ftp: connect to ${targetIp || '?'}: Connection refused` }]);
        return;
      }
      const port21 = ftpHost.ports.find((p) => p.port === 21);
      if (!port21 || port21.state === 'closed') {
        appendLines([{ type: 'warn', text: `ftp: connect to ${targetIp} port 21: Connection refused (port closed)` }]);
        return;
      }
      triggerEdgeAnimation('dmz-ftp');
      setSelectedHostId('dmz-ftp');
      onCompleteObjective('net-extract-flag');
      streamOutputLines([
        { type: 'output', text: 'Connected to 10.10.2.19 (vsftpd 2.3.4).' },
        { type: 'output', text: '230 Login successful using anonymous credentials.' },
        { type: 'output', text: 'ftp> get backup_readme.txt' },
        { type: 'success', text: ftpHost.files?.['backup_readme.txt'] || '' },
      ]);
      return;
    }

    if (bin === 'curl') {
      const url = args[0] || '';
      const webHost = hosts.find((h) => h.id === 'dmz-web')!;
      if (!url.includes('10.10.2.14')) {
        appendLines([{ type: 'warn', text: `curl: (7) Failed to connect to host ${url}` }]);
        return;
      }
      triggerEdgeAnimation('dmz-web');
      setSelectedHostId('dmz-web');

      const port80 = webHost.ports.find((p) => p.port === 80);
      const isPatched = !port80?.cve;

      if (url.includes('/cgi-bin/.%2e') || url.includes('/etc/app/flag.txt')) {
        if (isPatched) {
          appendLines([
            {
              type: 'output',
              text: 'HTTP/1.1 403 Forbidden\nServer: Apache/2.4.62\nPath traversal blocked by patched server.',
            },
          ]);
        } else {
          onCompleteObjective('net-extract-flag');
          appendLines([
            {
              type: 'success',
              text: `HTTP/1.1 200 OK (CVE-2021-41773 Path Traversal)\n${webHost.files?.['/etc/app/flag.txt']}`,
            },
          ]);
        }
        return;
      }

      appendLines([
        {
          type: 'output',
          text: `HTTP/1.1 200 OK\nServer: ${port80?.version}\n${webHost.files?.['/var/www/html/index.html']}\nTip: Inspect /cgi-bin/.%2e/etc/app/flag.txt`,
        },
      ]);
      return;
    }

    if (bin === 'ssh') {
      appendLines([
        {
          type: 'warn',
          text: 'Permission denied (publickey). Password authentication is disabled on OpenSSH 8.9p1.',
        },
      ]);
      return;
    }

    if (bin === 'close-port') {
      const ip = args[0];
      const portNum = Number(args[1]);
      const target = hosts.find((h) => h.ip === ip);
      if (!target || !portNum) {
        appendLines([{ type: 'warn', text: 'Usage: close-port <ip> <port>' }]);
        return;
      }
      const exists = target.ports.some((p) => p.port === portNum);
      if (!exists) {
        appendLines([{ type: 'warn', text: `Port ${portNum} not found on ${ip}` }]);
        return;
      }
      handleClosePort(target.id, portNum);
      appendLines([
        {
          type: 'success',
          text: `[BLUE TEAM] Closed ${ip}:${portNum} via host firewall rule.`,
        },
      ]);
      return;
    }

    if (bin === 'patch') {
      const ip = args[0];
      if (ip === '10.10.2.14') {
        handlePatchApache();
      } else {
        appendLines([
          { type: 'warn', text: 'No pending vendor patch for that IP. Try: patch 10.10.2.14' },
        ]);
      }
      return;
    }

    appendLines([
      {
        type: 'warn',
        text: `bash: ${bin}: command not found. Type "help" for supported commands.`,
      },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputCmd);
      setInputCmd('');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = COMMAND_SUGGESTIONS.find((c) =>
        c.startsWith(inputCmd.trim().toLowerCase())
      );
      if (match) setInputCmd(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(nextIdx);
        setInputCmd(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputCmd(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInputCmd('');
      }
    }
  };

  const resetLab = () => {
    setHosts(JSON.parse(JSON.stringify(INITIAL_NETWORK_HOSTS)));
    setSelectedHostId('dmz-web');
    appendLines([
      {
        type: 'output',
        text: lang === 'so' ? 'Shabakadda dib ayaa loo dejiyay.' : 'Lab topology reset to initial state.',
      },
    ]);
  };

  const connections: { from: string; to: string }[] = [
    { from: 'attacker', to: 'firewall' },
    { from: 'firewall', to: 'dmz-web' },
    { from: 'firewall', to: 'dmz-ftp' },
    { from: 'dmz-web', to: 'internal-api' },
    { from: 'internal-api', to: 'vault-db' },
  ];

  const getHostColor = (status: NetworkHost['status']) => {
    switch (status) {
      case 'vulnerable':
        return { stroke: '#ff2a5f', fill: '#1e0e18', label: 'VULNERABLE' };
      case 'hardened':
        return { stroke: '#00ff66', fill: '#081b13', label: 'HARDENED' };
      case 'compromised':
        return { stroke: '#ff2a5f', fill: '#220b14', label: 'ALERT' };
      default:
        return { stroke: '#00f0ff', fill: '#0a1628', label: 'NOMINAL' };
    }
  };

  return (
    <div className="space-y-5">
      <div className="cyber-panel rounded-2xl px-5 py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#00f0ff]">
            {lang === 'so' ? 'Qaybta 01 · Shabakadda & Terminal' : 'Lab Environment · Network & Terminal'}
          </p>
          <h2 className="mt-0.5 text-lg font-bold text-white">
            {lang === 'so'
              ? 'Baaritaanka Shabakadda & Terminal-ka Linux'
              : 'Live Subnet Reconnaissance & Linux Terminal'}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => executeCommand('nmap -sV 10.10.2.0/24')}
            className="rounded-xl border border-[#00f0ff]/30 bg-[#070b13] px-3.5 py-2 text-xs font-mono text-[#00f0ff] hover:border-[#00f0ff] transition-colors whitespace-nowrap shrink-0"
          >
            nmap -sV 10.10.2.0/24
          </button>
          <button
            type="button"
            onClick={() => executeCommand('gobuster dir -u http://10.10.2.14')}
            className="rounded-xl border border-[#00f0ff]/30 bg-[#070b13] px-3.5 py-2 text-xs font-mono text-[#00f0ff] hover:border-[#00f0ff] transition-colors whitespace-nowrap shrink-0"
          >
            gobuster dir
          </button>
          <button
            type="button"
            onClick={() => executeCommand('cat flag.txt')}
            className="rounded-xl border border-[#00ff66]/35 bg-[#070b13] px-3.5 py-2 text-xs font-mono text-[#00ff66] hover:border-[#00ff66] transition-colors whitespace-nowrap shrink-0"
          >
            cat flag.txt
          </button>
          <button
            type="button"
            onClick={resetLab}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0f1626] px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white hover:border-[#00f0ff]/50 transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'so' ? 'Dib u celi' : 'Reset Topology'}</span>
          </button>
        </div>
      </div>

      {/* Main Split Stage */}
      <div
        className={
          compactLayout
            ? 'grid grid-cols-1 gap-5'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
        }
      >
        <div className={compactLayout ? 'space-y-5' : 'lg:col-span-8 space-y-6'}>
          {/* Interactive Network Topology Canvas */}
          <div className="cyber-panel rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-2">
              <span className="text-sm font-semibold text-white">
                {lang === 'so'
                  ? 'Khariidadda Shabakadda (Guji mashiin si aad u baarto)'
                  : 'Interactive Network Topology (Click any node to inspect)'}
              </span>
              <span className="text-xs font-mono text-[#00f0ff]">
                192.168.50.0/24 → DMZ 10.10.2.0/24 → Vault 10.10.8.0/24
              </span>
            </div>
            <svg
              viewBox="0 0 780 410"
              className="w-full h-auto rounded-xl bg-[#060911] border border-[#00f0ff]/15"
              role="img"
              aria-label="Network topology map"
            >
              <rect x="20" y="24" width="150" height="360" rx="8" fill="#0b1222" fillOpacity="0.65" stroke="#1b2b4b" />
              <text x="34" y="46" fill="#00f0ff" fillOpacity="0.7" fontSize="11" fontFamily="JetBrains Mono">EXTERNAL</text>

              <rect x="355" y="24" width="215" height="360" rx="8" fill="#0b1222" fillOpacity="0.65" stroke="#1b2b4b" />
              <text x="370" y="46" fill="#00f0ff" fillOpacity="0.7" fontSize="11" fontFamily="JetBrains Mono">DMZ 10.10.2.0/24</text>

              <rect x="590" y="24" width="170" height="360" rx="8" fill="#0b1222" fillOpacity="0.65" stroke="#1b2b4b" />
              <text x="604" y="46" fill="#00f0ff" fillOpacity="0.7" fontSize="11" fontFamily="JetBrains Mono">INTERNAL VAULT</text>

              {connections.map((edge) => {
                const src = hosts.find((h) => h.id === edge.from)!;
                const dst = hosts.find((h) => h.id === edge.to)!;
                const isActive =
                  activePacketEdge === edge.to || activePacketEdge === edge.from;
                return (
                  <g key={`${edge.from}-${edge.to}`}>
                    <line
                      x1={src.x}
                      y1={src.y}
                      x2={dst.x}
                      y2={dst.y}
                      stroke={isActive ? '#00f0ff' : '#243659'}
                      strokeWidth={isActive ? 2.5 : 1.5}
                      strokeDasharray={isActive ? '6 4' : undefined}
                    />
                  </g>
                );
              })}

              {hosts.map((host) => {
                const style = getHostColor(host.status);
                const isSelected = host.id === selectedHostId;
                return (
                  <g
                    key={host.id}
                    onClick={() => setSelectedHostId(host.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={host.x - 64}
                      y={host.y - 34}
                      width="128"
                      height="68"
                      rx="8"
                      fill={style.fill}
                      stroke={isSelected ? '#00f0ff' : style.stroke}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                    <text
                      x={host.x}
                      y={host.y - 9}
                      textAnchor="middle"
                      fill="#F8FAFC"
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans"
                    >
                      {host.name}
                    </text>
                    <text
                      x={host.x}
                      y={host.y + 10}
                      textAnchor="middle"
                      fill="#00f0ff"
                      fontSize="11"
                      fontFamily="JetBrains Mono"
                    >
                      {host.ip}
                    </text>
                    <text
                      x={host.x}
                      y={host.y + 25}
                      textAnchor="middle"
                      fill={style.stroke}
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="JetBrains Mono"
                    >
                      {style.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Kali Linux Terminal */}
          <div className="rounded-2xl border border-[#00f0ff]/25 bg-[#000000] overflow-hidden shadow-[0_0_32px_rgba(0,240,255,0.08)]">
            <div className="flex items-center justify-between border-b border-slate-800 bg-[#070b13] px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-mono text-[#00ff66]">
                <TerminalIcon className="h-4 w-4 text-[#00f0ff]" aria-hidden="true" />
                <span>operator@kali-workstation:~</span>
                {isTyping && (
                  <span className="text-xs text-[#00f0ff]">executing...</span>
                )}
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {lang === 'so' ? 'Tab: Buuxi · Up/Down: Taariikh' : 'Tab: Autocomplete · Up/Down: History'}
              </span>
            </div>

            <div className="h-[420px] overflow-y-auto p-5 bg-[#000000] font-mono text-sm leading-relaxed space-y-2.5">
              {lines.map((line) => (
                <pre
                  key={line.id}
                  className={`whitespace-pre-wrap break-words ${
                    line.type === 'cmd'
                      ? 'text-[#00f0ff] font-semibold'
                      : line.type === 'success'
                        ? 'text-[#00ff66] font-medium'
                        : line.type === 'warn'
                          ? 'text-[#ff2a5f]'
                          : 'text-emerald-300/90'
                  }`}
                >
                  {line.text}
                </pre>
              ))}
              <div ref={terminalEndRef} />
            </div>

            <div className="flex items-center gap-2.5 border-t border-slate-800 bg-[#05080f] px-4 py-3.5">
              <span className="font-mono text-sm font-semibold text-[#00ff66] shrink-0">
                operator@kali:~$
              </span>
              <input
                type="text"
                value={inputCmd}
                onChange={(e) => setInputCmd(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  lang === 'so'
                    ? 'Qor amar (ls, cat flag.txt, whoami, ping, nmap, gobuster, clear)'
                    : 'Enter command (ls, cat flag.txt, whoami, ping, nmap, gobuster, clear)'
                }
                aria-label="Terminal command input"
                className="w-full bg-transparent font-mono text-sm text-[#00ff66] placeholder:text-slate-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  executeCommand(inputCmd);
                  setInputCmd('');
                }}
                className="rounded-lg bg-[#00ff66] px-4 py-1.5 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
              >
                {lang === 'so' ? 'Dir' : 'Run'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: Flag Submission + Objectives + Host Inspector */}
        <div className={compactLayout ? 'space-y-5' : 'lg:col-span-4 space-y-6'}>
          <FlagSubmissionCard
            labId="network"
            lang={lang}
            isSolved={isSolved}
            hintUnlocked={hintUnlocked}
            acceptedFlags={[
              'GAASHAAN{l1nux_r3c0n_m4st3r_2026}',
              'GAASHAAN{p4th_tr4v3rs4l_d1sc0v3r3d_2026}',
              'GAASHAAN{ftp_4n0nym0us_l34k_x92}',
            ]}
            onSubmitFlag={onSubmitFlag}
            onUnlockHint={onUnlockHint}
          />

          {/* Objectives Checklist */}
          <div className="cyber-panel rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">
                {lang === 'so' ? 'Hadafyada Layliga' : 'Lab Objectives'}
              </h2>
              <span className="text-sm font-mono tabular-nums text-[#00f0ff]">
                {completedObjectives.filter((id) => id.startsWith('net-')).length} /{' '}
                {OBJECTIVES.length}
              </span>
            </div>

            <ul className="space-y-3">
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

          {/* Host Inspector & Blue Team Controls */}
          <div className="cyber-panel rounded-2xl p-5 space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">
                  {selectedHost.name}
                </h2>
                <span className="font-mono text-sm text-[#00f0ff]">
                  {selectedHost.ip}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-300">
                {selectedHost.role[lang]} · {selectedHost.os}
              </p>
            </div>

            {selectedHost.ports.length === 0 ? (
              <p className="text-sm text-slate-300">
                {lang === 'so'
                  ? 'Mashiinkani waa xaruntaada tababarka mana laha port dibadda u furan.'
                  : 'Operator workstation with no exposed inbound services.'}
              </p>
            ) : (
              <div className="space-y-3">
                {selectedHost.ports.map((port) => (
                  <div
                    key={port.port}
                    className="rounded-xl border border-slate-800 bg-[#070b13] p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold text-white">
                        {port.port}/{port.protocol} · {port.service}
                      </span>
                      <span
                        className={`text-xs font-mono font-bold ${
                          port.state === 'closed'
                            ? 'text-[#00ff66]'
                            : port.risk === 'critical'
                              ? 'text-[#ff2a5f]'
                              : port.risk === 'elevated'
                                ? 'text-amber-400'
                                : 'text-[#00f0ff]'
                        }`}
                      >
                        {port.state.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-xs font-mono text-slate-300">
                      {port.version} {port.cve ? `· ${port.cve}` : ''}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {port.note[lang]}
                    </p>

                    {port.state === 'open' && (port.port === 21 || port.port === 23) && (
                      <button
                        type="button"
                        onClick={() => handleClosePort(selectedHost.id, port.port)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 transition-colors"
                      >
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {lang === 'so'
                            ? `Xir Port ${port.port}`
                            : `Close Port ${port.port}`}
                        </span>
                      </button>
                    )}

                    {port.cve === 'CVE-2021-41773' && selectedHost.id === 'dmz-web' && (
                      <button
                        type="button"
                        onClick={handlePatchApache}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#00ff66] px-3.5 py-1.5 text-xs font-bold text-[#0a0e17] hover:brightness-110 transition-all"
                      >
                        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {lang === 'so'
                            ? 'Hagaaji Apache (Patch 2.4.62)'
                            : 'Apply Patch (Apache 2.4.62)'}
                        </span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
