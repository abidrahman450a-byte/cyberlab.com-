import React from 'react';
import { Language, RoomTask } from '../types/cyber';

interface LessonVisualDiagramProps {
  type: RoomTask['diagramType'];
  lang: Language;
  theme?: 'light' | 'dark';
}

export const LessonVisualDiagram: React.FC<LessonVisualDiagramProps> = ({
  type,
  lang,
  theme = 'light',
}) => {
  const isLight = theme === 'light';
  const wrapClass = isLight
    ? 'rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4'
    : 'rounded-xl border border-[#00f0ff]/20 bg-[#070b13] p-3';
  const captionClass = isLight
    ? 'mb-2.5 text-xs font-mono font-semibold text-[#475569]'
    : 'mb-2 text-xs font-mono text-[#00f0ff]';

  if (type === 'network') {
    return (
      <div className={wrapClass}>
        <p className={captionClass}>
          {lang === 'so'
            ? 'Jaantuska Shabakadda: Kali → Edge Firewall → DMZ → Internal Vault'
            : 'Network Flow Diagram: Kali → Edge Firewall → DMZ → Internal Vault'}
        </p>
        <svg viewBox="0 0 600 132" className="w-full h-auto" role="img" aria-label="Network segmentation diagram">
          <defs>
            <marker id="arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={isLight ? '#0284c7' : '#00f0ff'} />
            </marker>
            <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={isLight ? '#dc2626' : '#ff2a5f'} />
            </marker>
            <marker id="arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={isLight ? '#16a34a' : '#00ff66'} />
            </marker>
          </defs>

          <line x1="125" y1="66" x2="170" y2="66" stroke={isLight ? '#0284c7' : '#00f0ff'} strokeWidth="2" markerEnd="url(#arrow-sky)" />
          <line x1="290" y1="66" x2="335" y2="66" stroke={isLight ? '#dc2626' : '#ff2a5f'} strokeWidth="2" markerEnd="url(#arrow-red)" />
          <line x1="460" y1="66" x2="496" y2="66" stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#arrow-green)" />

          <rect x="12" y="32" width="112" height="68" rx="8" fill={isLight ? '#ffffff' : '#0f1626'} stroke={isLight ? '#0284c7' : '#00f0ff'} strokeWidth="1.6" />
          <text x="68" y="59" textAnchor="middle" fill={isLight ? '#0f172a' : '#fff'} fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans">Kali Linux</text>
          <text x="68" y="79" textAnchor="middle" fill={isLight ? '#0284c7' : '#00f0ff'} fontSize="10" fontFamily="JetBrains Mono">192.168.50.8</text>

          <rect x="174" y="32" width="115" height="68" rx="8" fill={isLight ? '#ffffff' : '#0f1626'} stroke={isLight ? '#475569' : '#00f0ff'} strokeWidth="1.6" />
          <text x="231" y="59" textAnchor="middle" fill={isLight ? '#0f172a' : '#fff'} fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans">Edge Firewall</text>
          <text x="231" y="79" textAnchor="middle" fill={isLight ? '#475569' : '#94a3b8'} fontSize="10" fontFamily="JetBrains Mono">10.10.1.1</text>

          <rect x="339" y="32" width="120" height="68" rx="8" fill={isLight ? '#fef2f2' : '#1e0e18'} stroke={isLight ? '#dc2626' : '#ff2a5f'} strokeWidth="1.6" />
          <text x="399" y="59" textAnchor="middle" fill={isLight ? '#991b1b' : '#fff'} fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans">DMZ Portal</text>
          <text x="399" y="79" textAnchor="middle" fill={isLight ? '#dc2626' : '#ff2a5f'} fontSize="10" fontFamily="JetBrains Mono">10.10.2.0/24</text>

          <rect x="500" y="32" width="88" height="68" rx="8" fill={isLight ? '#f0fdf4' : '#081b13'} stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="1.6" />
          <text x="544" y="59" textAnchor="middle" fill={isLight ? '#166534' : '#fff'} fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans">Vault DB</text>
          <text x="544" y="79" textAnchor="middle" fill={isLight ? '#16a34a' : '#00ff66'} fontSize="10" fontFamily="JetBrains Mono">10.10.8.100</text>
        </svg>
      </div>
    );
  }

  if (type === 'sqli') {
    return (
      <div className={wrapClass}>
        <p className={captionClass}>
          {lang === 'so'
            ? 'Jaantuska SQL Injection vs. Parameterized ($1)'
            : 'SQLi AST Breakout vs. Parameterized Binding ($1)'}
        </p>
        <svg viewBox="0 0 600 136" className="w-full h-auto" role="img" aria-label="SQL Injection comparison diagram">
          <rect x="10" y="12" width="580" height="50" rx="8" fill={isLight ? '#fef2f2' : '#1e0e18'} stroke={isLight ? '#dc2626' : '#ff2a5f'} strokeWidth="1.5" />
          <text x="24" y="32" fill={isLight ? '#dc2626' : '#ff2a5f'} fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">VULNERABLE · String Concatenation</text>
          <text x="24" y="50" fill={isLight ? '#0f172a' : '#f8fafc'} fontSize="11" fontFamily="JetBrains Mono">WHERE username = &apos; &apos; OR &apos;1&apos;=&apos;1 &apos;  --&gt; Dumps All Rows</text>

          <rect x="10" y="74" width="580" height="50" rx="8" fill={isLight ? '#f0fdf4' : '#081b13'} stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="1.5" />
          <text x="24" y="94" fill={isLight ? '#16a34a' : '#00ff66'} fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">PATCHED · Parameterized Query ($1)</text>
          <text x="24" y="112" fill={isLight ? '#0f172a' : '#f8fafc'} fontSize="11" fontFamily="JetBrains Mono">WHERE username = $1  |  Literal Input = &quot;&apos; OR &apos;1&apos;=&apos;1&quot;</text>
        </svg>
      </div>
    );
  }

  if (type === 'xss') {
    return (
      <div className={wrapClass}>
        <p className={captionClass}>
          {lang === 'so'
            ? 'Jaantuska XSS: innerHTML vs. HTML Entity Encoding'
            : 'XSS DOM Sink vs. Safe textContent / Encoding'}
        </p>
        <svg viewBox="0 0 600 130" className="w-full h-auto" role="img" aria-label="XSS sanitization flow">
          <rect x="14" y="28" width="160" height="72" rx="8" fill={isLight ? '#fef2f2' : '#0f1626'} stroke={isLight ? '#dc2626' : '#00f0ff'} strokeWidth="1.5" />
          <text x="94" y="56" textAnchor="middle" fill={isLight ? '#0f172a' : '#fff'} fontSize="11.5" fontWeight="700">User Input</text>
          <text x="94" y="75" textAnchor="middle" fill={isLight ? '#dc2626' : '#ff2a5f'} fontSize="10" fontFamily="JetBrains Mono">&lt;script&gt;...&lt;/script&gt;</text>

          <line x1="174" y1="64" x2="224" y2="64" stroke={isLight ? '#64748b' : '#00f0ff'} strokeWidth="2" />

          <rect x="224" y="28" width="158" height="72" rx="8" fill={isLight ? '#ffffff' : '#0f1626'} stroke={isLight ? '#0284c7' : '#00ff66'} strokeWidth="1.5" />
          <text x="303" y="56" textAnchor="middle" fill={isLight ? '#0284c7' : '#00ff66'} fontSize="11.5" fontWeight="700">HTML Escaper</text>
          <text x="303" y="75" textAnchor="middle" fill={isLight ? '#334155' : '#cbd5e1'} fontSize="10" fontFamily="JetBrains Mono">&lt; --&gt; &amp;lt;</text>

          <line x1="382" y1="64" x2="430" y2="64" stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="2" />

          <rect x="430" y="28" width="156" height="72" rx="8" fill={isLight ? '#f0fdf4' : '#081b13'} stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="1.5" />
          <text x="508" y="56" textAnchor="middle" fill={isLight ? '#166534' : '#fff'} fontSize="11.5" fontWeight="700">Safe Browser DOM</text>
          <text x="508" y="75" textAnchor="middle" fill={isLight ? '#16a34a' : '#00ff66'} fontSize="10" fontFamily="JetBrains Mono">Plain Text Only</text>
        </svg>
      </div>
    );
  }

  if (type === 'siem') {
    return (
      <div className={wrapClass}>
        <p className={captionClass}>
          {lang === 'so'
            ? 'Jaantuska SOC: Telemetry → SIEM Correlation → Firewall ACL'
            : 'SOC Pipeline: Telemetry → SIEM Correlation → Firewall ACL'}
        </p>
        <svg viewBox="0 0 600 125" className="w-full h-auto" role="img" aria-label="SIEM and Firewall containment flow">
          <rect x="16" y="28" width="165" height="68" rx="8" fill={isLight ? '#fef2f2' : '#1e0e18'} stroke={isLight ? '#dc2626' : '#ff2a5f'} strokeWidth="1.5" />
          <text x="98" y="55" textAnchor="middle" fill={isLight ? '#dc2626' : '#ff2a5f'} fontSize="11.5" fontWeight="700">Threat Wave</text>
          <text x="98" y="74" textAnchor="middle" fill={isLight ? '#334155' : '#e2e8f0'} fontSize="10" fontFamily="JetBrains Mono">SSH:22 · DNS:53 · SMB:445</text>

          <line x1="181" y1="62" x2="220" y2="62" stroke={isLight ? '#0284c7' : '#00f0ff'} strokeWidth="2" />

          <rect x="220" y="28" width="165" height="68" rx="8" fill={isLight ? '#ffffff' : '#0f1626'} stroke={isLight ? '#0284c7' : '#00f0ff'} strokeWidth="1.5" />
          <text x="302" y="55" textAnchor="middle" fill={isLight ? '#0284c7' : '#00f0ff'} fontSize="11.5" fontWeight="700">SIEM Inspector</text>
          <text x="302" y="74" textAnchor="middle" fill={isLight ? '#334155' : '#cbd5e1'} fontSize="10" fontFamily="JetBrains Mono">Hex &amp; ASCII Triage</text>

          <line x1="385" y1="62" x2="424" y2="62" stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="2" />

          <rect x="424" y="28" width="160" height="68" rx="8" fill={isLight ? '#f0fdf4' : '#081b13'} stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="1.5" />
          <text x="504" y="55" textAnchor="middle" fill={isLight ? '#16a34a' : '#00ff66'} fontSize="11.5" fontWeight="700">Firewall BLOCK</text>
          <text x="504" y="74" textAnchor="middle" fill={isLight ? '#334155' : '#e2e8f0'} fontSize="10" fontFamily="JetBrains Mono">Isolate &amp; Mitigate</text>
        </svg>
      </div>
    );
  }

  if (type === 'phishing') {
    return (
      <div className={wrapClass}>
        <p className={captionClass}>
          {lang === 'so'
            ? 'Jaantuska Xaqiijinta Iimeelka (SPF / DKIM / DMARC)'
            : 'Email Gateway Verification Chain (SPF / DKIM / DMARC)'}
        </p>
        <svg viewBox="0 0 600 125" className="w-full h-auto" role="img" aria-label="Email authentication verification diagram">
          <rect x="16" y="28" width="160" height="68" rx="8" fill={isLight ? '#ffffff' : '#0f1626'} stroke={isLight ? '#0284c7' : '#00f0ff'} strokeWidth="1.5" />
          <text x="96" y="54" textAnchor="middle" fill={isLight ? '#0f172a' : '#fff'} fontSize="11.5" fontWeight="700">Sender Relay</text>
          <text x="96" y="73" textAnchor="middle" fill={isLight ? '#0284c7' : '#00f0ff'} fontSize="10" fontFamily="JetBrains Mono">SMTP Envelope</text>

          <line x1="176" y1="62" x2="215" y2="62" stroke={isLight ? '#0284c7' : '#00f0ff'} strokeWidth="2" />

          <rect x="215" y="28" width="175" height="68" rx="8" fill={isLight ? '#fffbeb' : '#0f1626'} stroke={isLight ? '#d97706' : '#00f0ff'} strokeWidth="1.5" />
          <text x="302" y="53" textAnchor="middle" fill={isLight ? '#b45309' : '#00f0ff'} fontSize="11.5" fontWeight="700">Header Auth Checks</text>
          <text x="302" y="73" textAnchor="middle" fill={isLight ? '#334155' : '#cbd5e1'} fontSize="10" fontFamily="JetBrains Mono">SPF · DKIM · DMARC</text>

          <line x1="390" y1="62" x2="425" y2="62" stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="2" />

          <rect x="425" y="28" width="160" height="68" rx="8" fill={isLight ? '#f0fdf4' : '#081b13'} stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="1.5" />
          <text x="505" y="53" textAnchor="middle" fill={isLight ? '#16a34a' : '#00ff66'} fontSize="11.5" fontWeight="700">Verdict</text>
          <text x="505" y="73" textAnchor="middle" fill={isLight ? '#dc2626' : '#ff2a5f'} fontSize="10" fontFamily="JetBrains Mono">Phishing vs Safe</text>
        </svg>
      </div>
    );
  }

  if (type === 'crypto') {
    return (
      <div className={wrapClass}>
        <p className={captionClass}>
          {lang === 'so'
            ? 'Jaantuska Sirta: Encoding vs. Hashing vs. AES-GCM'
            : 'Cryptography Layers: Encoding vs. Hashing vs. AES-GCM'}
        </p>
        <svg viewBox="0 0 600 125" className="w-full h-auto" role="img" aria-label="Cryptography concepts diagram">
          <rect x="16" y="26" width="170" height="72" rx="8" fill={isLight ? '#ffffff' : '#0f1626'} stroke={isLight ? '#0284c7' : '#00f0ff'} strokeWidth="1.5" />
          <text x="101" y="53" textAnchor="middle" fill={isLight ? '#0284c7' : '#00f0ff'} fontSize="11.5" fontWeight="700">Encoding (2-Way)</text>
          <text x="101" y="73" textAnchor="middle" fill={isLight ? '#334155' : '#cbd5e1'} fontSize="10" fontFamily="JetBrains Mono">Base64 · Hex · Caesar</text>

          <rect x="215" y="26" width="170" height="72" rx="8" fill={isLight ? '#fef2f2' : '#1e0e18'} stroke={isLight ? '#dc2626' : '#ff2a5f'} strokeWidth="1.5" />
          <text x="300" y="53" textAnchor="middle" fill={isLight ? '#dc2626' : '#ff2a5f'} fontSize="11.5" fontWeight="700">Hash (1-Way)</text>
          <text x="300" y="73" textAnchor="middle" fill={isLight ? '#334155' : '#cbd5e1'} fontSize="10" fontFamily="JetBrains Mono">MD5 Weak vs Argon2id</text>

          <rect x="414" y="26" width="170" height="72" rx="8" fill={isLight ? '#f0fdf4' : '#081b13'} stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="1.5" />
          <text x="499" y="53" textAnchor="middle" fill={isLight ? '#16a34a' : '#00ff66'} fontSize="11.5" fontWeight="700">Encryption (Key)</text>
          <text x="499" y="73" textAnchor="middle" fill={isLight ? '#334155' : '#cbd5e1'} fontSize="10" fontFamily="JetBrains Mono">AES-256-GCM · TLS 1.3</text>
        </svg>
      </div>
    );
  }

  return (
    <div className={wrapClass}>
      <p className={captionClass}>
        {lang === 'so'
          ? 'Silsiladda Howlgalka Boss-ka (4 Waji)'
          : 'Final Boss Incident Chain (4 Stages)'}
      </p>
      <svg viewBox="0 0 600 120" className="w-full h-auto" role="img" aria-label="Boss mission 4-stage kill chain">
        <rect x="14" y="30" width="125" height="60" rx="8" fill={isLight ? '#ffffff' : '#0f1626'} stroke={isLight ? '#0284c7' : '#00f0ff'} strokeWidth="1.5" />
        <text x="76" y="56" textAnchor="middle" fill={isLight ? '#0284c7' : '#00f0ff'} fontSize="11" fontWeight="700">1. Nmap Scan</text>
        <text x="76" y="73" textAnchor="middle" fill={isLight ? '#334155' : '#cbd5e1'} fontSize="10" fontFamily="JetBrains Mono">10.10.9.50</text>

        <line x1="139" y1="60" x2="164" y2="60" stroke={isLight ? '#64748b' : '#00f0ff'} strokeWidth="2" />

        <rect x="164" y="30" width="125" height="60" rx="8" fill={isLight ? '#fef2f2' : '#1e0e18'} stroke={isLight ? '#dc2626' : '#ff2a5f'} strokeWidth="1.5" />
        <text x="226" y="56" textAnchor="middle" fill={isLight ? '#dc2626' : '#ff2a5f'} fontSize="11" fontWeight="700">2. Web SQLi</text>
        <text x="226" y="73" textAnchor="middle" fill={isLight ? '#334155' : '#cbd5e1'} fontSize="10" fontFamily="JetBrains Mono">:8080/vault</text>

        <line x1="289" y1="60" x2="314" y2="60" stroke={isLight ? '#64748b' : '#00f0ff'} strokeWidth="2" />

        <rect x="314" y="30" width="125" height="60" rx="8" fill={isLight ? '#f0fdf4' : '#0f1626'} stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="1.5" />
        <text x="376" y="56" textAnchor="middle" fill={isLight ? '#16a34a' : '#00ff66'} fontSize="11" fontWeight="700">3. Flag Capture</text>
        <text x="376" y="73" textAnchor="middle" fill={isLight ? '#334155' : '#cbd5e1'} fontSize="10" fontFamily="JetBrains Mono">GAASHAAN{}</text>

        <line x1="439" y1="60" x2="464" y2="60" stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="2" />

        <rect x="464" y="30" width="122" height="60" rx="8" fill={isLight ? '#f0fdf4' : '#081b13'} stroke={isLight ? '#16a34a' : '#00ff66'} strokeWidth="1.5" />
        <text x="525" y="56" textAnchor="middle" fill={isLight ? '#16a34a' : '#00ff66'} fontSize="11" fontWeight="700">4. SIEM Block</text>
        <text x="525" y="73" textAnchor="middle" fill={isLight ? '#334155' : '#cbd5e1'} fontSize="10" fontFamily="JetBrains Mono">198.51.100.77</text>
      </svg>
    </div>
  );
};
