import { BilingualText, EmailSample, LabFlagConfig, LabId, NetworkHost, SiemLogEvent } from '../types/cyber';

export interface LabModuleMeta {
  id: LabId;
  index: string;
  track: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  skills: string;
  objectivesCount: number;
}

export const LAB_MODULES: LabModuleMeta[] = [
  {
    id: 'network',
    index: '01',
    track: { so: 'Red & Blue Team', en: 'Network Recon & Hardening' },
    title: { so: 'Baaritaanka Shabakadda & Terminal', en: 'Network Recon & Terminal Range' },
    summary: {
      so: 'Adeegso nmap, ping, curl, iyo ssh si aad u ogaato port-yada furan, u hesho calanka sirta ah, kadibna u xirto adeegyada halista ah.',
      en: 'Run nmap, ping, curl, and ssh against live subnet nodes to uncover exposed services, extract the hidden flag, and harden open ports.',
    },
    skills: 'Nmap · Port Hardening · SSH · Banner Grabbing',
    objectivesCount: 4,
  },
  {
    id: 'webapp',
    index: '02',
    track: { so: 'AppSec Sandbox', en: 'Application Security' },
    title: { so: 'Jabsiga & Hagaajinta Web (SQLi & XSS)', en: 'Web Exploitation & Code Patching' },
    summary: {
      so: 'Arag sida SQL Injection iyo XSS u shaqeeyaan waqtiga dhabta ah, kadibna u beddel koodka si uu u noqdo Prepared Statements ammaan ah.',
      en: 'Watch SQL AST parsing mutate live queries during injection attacks, test XSS payloads, and deploy parameterized code patches.',
    },
    skills: 'SQL Injection · Reflected XSS · Parameterized Queries',
    objectivesCount: 4,
  },
  {
    id: 'siem',
    index: '03',
    track: { so: 'SOC Blue Team', en: 'Threat Hunting & SOC' },
    title: { so: 'SIEM Log Baaris & Xeerarka Firewall', en: 'SIEM Threat Hunting & Firewall' },
    summary: {
      so: 'La soco weerarrada tooska ah (Brute Force, DNS Exfiltration, SMB Ransomware), baar payload-ka, kuna jooji xeerar Firewall oo sax ah.',
      en: 'Monitor streaming security alerts, inspect hex/ASCII packet payloads, isolate infected hosts, and write firewall rules without causing downtime.',
    },
    skills: 'SIEM Triage · Packet Hex · Firewall ACLs · Containment',
    objectivesCount: 4,
  },
  {
    id: 'phishing',
    index: '04',
    track: { so: 'Email Forensics', en: 'Threat Intelligence' },
    title: { so: 'Falanqaynta Phishing & Madaxa SMTP', en: 'Phishing & SMTP Header Forensics' },
    summary: {
      so: 'Baar natiijooyinka SPF, DKIM, DMARC, link-yada la qariyay, iyo lifaaqyada khatarta ah si aad u kala saarto iimeelada dhabta ah iyo been abuurka.',
      en: 'Audit SMTP Received chains, SPF/DKIM/DMARC records, deceptive lookalike URLs, and attachment hashes to quarantine real threats.',
    },
    skills: 'SPF / DKIM / DMARC · Lookalike Domains · IoC Triage',
    objectivesCount: 5,
  },
  {
    id: 'crypto',
    index: '05',
    track: { so: 'Cryptography', en: 'Crypto & TLS' },
    title: { so: 'Sirta, Hash Cracking & TLS 1.3', en: 'Cryptography, Hash Cracking & TLS' },
    summary: {
      so: 'Jebi hash-yada daciifka ah ee MD5/SHA1, fur fariimaha C2 ee Base64/XOR, tijaabi AES-GCM, kuna tababaro tallaabooyinka TLS 1.3.',
      en: 'Crack unsalted hashes with dictionary attacks, decode XOR/Base64 C2 beacons, test AES-GCM encryption, and step through TLS 1.3.',
    },
    skills: 'MD5 / SHA-256 · Salt & Bcrypt · XOR/AES · TLS 1.3',
    objectivesCount: 4,
  },
  {
    id: 'capstone',
    index: '06',
    track: { so: 'Full Incident Chain', en: 'Capstone Mission' },
    title: { so: 'Howlgalka Blackout (Xallin Buuxda)', en: 'Operation Blackout Incident Chain' },
    summary: {
      so: 'Isku dar dhammaan xirfadahaaga: hel meesha weerarku ka soo galay, fur koodka weeraryahanka, xannib IP-ga, oo hagaaji daldaloolka.',
      en: 'Resolve a 4-stage enterprise breach end-to-end by combining SIEM detection, C2 payload decoding, network containment, and web patching.',
    },
    skills: 'Detection · Decoding · Containment · Remediation',
    objectivesCount: 4,
  },
];

export const INITIAL_NETWORK_HOSTS: NetworkHost[] = [
  {
    id: 'attacker',
    name: 'kali-operator',
    ip: '192.168.50.8',
    subnet: 'External Range',
    role: { so: 'Mashiinkaaga Tababarka (Kali)', en: 'Your Operator Workstation' },
    os: 'Kali Linux 2026.2',
    x: 90,
    y: 210,
    status: 'nominal',
    ports: [],
    files: {
      'notes.txt': 'Target Subnet: 10.10.2.0/24 (DMZ) and 10.10.4.0/24 (Internal)\nObjective: Scan hosts, inspect exposed banners, locate flag in legacy staging or web portal, then harden vulnerable ports.',
      'flag.txt': 'GAASHAAN{l1nux_r3c0n_m4st3r_2026}',
      'wordlist.txt': 'admin\nroot\npassword123\ngaashaan2026\nsummer2025',
    },
  },
  {
    id: 'firewall',
    name: 'edge-fw-01',
    ip: '10.10.1.1',
    subnet: 'Perimeter',
    role: { so: 'Ilaaliyaha Xuduudda (Gateway)', en: 'Perimeter Firewall Gateway' },
    os: 'pfSense / FreeBSD 14',
    x: 260,
    y: 210,
    status: 'nominal',
    ports: [
      {
        port: 443,
        protocol: 'TCP',
        service: 'https-mgmt',
        version: 'nginx 1.26',
        state: 'filtered',
        risk: 'nominal',
        note: { so: 'Maamulka gudaha kaliya ayaa u furan.', en: 'Restricted to management VLAN.' },
      },
    ],
  },
  {
    id: 'dmz-web',
    name: 'dmz-portal-01',
    ip: '10.10.2.14',
    subnet: 'DMZ (10.10.2.0/24)',
    role: { so: 'Web Portal-ka Shirkadda', en: 'Public Web Portal' },
    os: 'Ubuntu 22.04 LTS',
    x: 465,
    y: 105,
    status: 'vulnerable',
    ports: [
      {
        port: 80,
        protocol: 'TCP',
        service: 'http',
        version: 'Apache httpd 2.4.49',
        state: 'open',
        risk: 'critical',
        cve: 'CVE-2021-41773',
        note: {
          so: 'Apache 2.4.49 waxay leedahay daldalool Path Traversal ah oo faylasha server-ka lagu akhrisan karo.',
          en: 'Apache 2.4.49 is vulnerable to Path Traversal & RCE if CGI is enabled.',
        },
      },
      {
        port: 443,
        protocol: 'TCP',
        service: 'https',
        version: 'Apache httpd 2.4.49 (TLS 1.3)',
        state: 'open',
        risk: 'elevated',
        note: { so: 'Adeegga HTTPS wuu shaqeynayaa laakiin wuxuu wataa isla Apache duug ah.', en: 'TLS enabled, shares outdated httpd binary.' },
      },
      {
        port: 22,
        protocol: 'TCP',
        service: 'ssh',
        version: 'OpenSSH 8.9p1',
        state: 'open',
        risk: 'nominal',
        note: { so: 'Key-only authentication.', en: 'Public key auth enforced.' },
      },
    ],
    files: {
      '/var/www/html/index.html': '<h1>Gaashaan Corporate Portal</h1><p>Status: Maintenance Window</p>',
      '/etc/app/flag.txt': 'GAASHAAN{p4th_tr4v3rs4l_d1sc0v3r3d_2026}',
    },
  },
  {
    id: 'dmz-ftp',
    name: 'legacy-ftp-02',
    ip: '10.10.2.19',
    subnet: 'DMZ (10.10.2.0/24)',
    role: { so: 'Keydka Faylasha Duugga ah', en: 'Legacy File Staging Server' },
    os: 'Debian 11',
    x: 465,
    y: 315,
    status: 'vulnerable',
    ports: [
      {
        port: 21,
        protocol: 'TCP',
        service: 'ftp',
        version: 'vsftpd 2.3.4 (Anonymous Allowed)',
        state: 'open',
        risk: 'critical',
        cve: 'CVE-2011-2523',
        note: {
          so: 'Gelitaanka Anonymous FTP wuu furan yahay oo xogta qarsoon waa la arki karaa.',
          en: 'Anonymous login permitted; unencrypted plaintext protocol.',
        },
      },
      {
        port: 23,
        protocol: 'TCP',
        service: 'telnet',
        version: 'Linux telnetd',
        state: 'open',
        risk: 'critical',
        note: {
          so: 'Telnet sir ma leh; password-yada waxay ku safraan qoraal cad.',
          en: 'Cleartext remote shell exposed. Replace with SSH and close port 23.',
        },
      },
    ],
    files: {
      'backup_readme.txt': 'CRITICAL: Migrate billing keys off FTP before Friday.\nToken: GAASHAAN{ftp_4n0nym0us_l34k_x92}',
    },
  },
  {
    id: 'internal-api',
    name: 'auth-api-01',
    ip: '10.10.4.22',
    subnet: 'Internal App',
    role: { so: 'Adeegga Xaqiijinta Gudaha', en: 'Internal Auth Microservice' },
    os: 'Alpine Linux 3.19',
    x: 680,
    y: 130,
    status: 'nominal',
    ports: [
      {
        port: 8443,
        protocol: 'TCP',
        service: 'https-alt',
        version: 'Go net/http mTLS',
        state: 'open',
        risk: 'nominal',
        note: { so: 'mTLS ayaa loo baahan yahay.', en: 'Mutual TLS required.' },
      },
    ],
  },
  {
    id: 'vault-db',
    name: 'core-vault-db',
    ip: '10.10.8.100',
    subnet: 'Restricted Vault',
    role: { so: 'Kaydka Xogta Ugu Muhiimsan', en: 'Core PostgreSQL Vault' },
    os: 'RHEL 9',
    x: 680,
    y: 295,
    status: 'nominal',
    ports: [
      {
        port: 5432,
        protocol: 'TCP',
        service: 'postgresql',
        version: 'PostgreSQL 16.2',
        state: 'filtered',
        risk: 'nominal',
        note: { so: 'Kaliya auth-api-01 ayaa la xiriiri kara.', en: 'Accessible only from auth-api-01.' },
      },
    ],
  },
];

export interface SqlUserRow {
  id: number;
  username: string;
  role: string;
  department: string;
  secretNote: string;
}

export const MOCK_SQL_USERS: SqlUserRow[] = [
  { id: 1, username: 'amina.hassan', role: 'SOC Analyst', department: 'Defense Ops', secretNote: 'GAASHAAN{sql_1nj3ct10n_auth_byp4ss}' },
  { id: 2, username: 'yusuf.ali', role: 'Admin', department: 'Infrastructure', secretNote: 'SSH_KEY_ID: rsa-prod-991a' },
  { id: 3, username: 'hodan.farah', role: 'Finance Lead', department: 'Treasury', secretNote: 'SWIFT_APPROVAL_LIMIT: $250,000' },
  { id: 4, username: 'omar.warsame', role: 'Developer', department: 'Platform API', secretNote: 'STAGING_TOKEN: dev_8821_internal' },
];

export const SIEM_BASE_EVENTS: Omit<SiemLogEvent, 'id' | 'timestamp'>[] = [
  {
    sourceIp: '10.10.4.18',
    destIp: '10.10.1.5',
    destPort: 53,
    protocol: 'DNS',
    action: 'ALLOW',
    severity: 'low',
    category: 'DNS Query',
    message: 'Standard internal DNS A-record lookup for updates.ubuntu.com',
    payloadHex: '4a 12 01 00 00 01 00 00 00 00 00 00 07 75 70 64 61 74 65 73',
    payloadAscii: 'J........updates.ubuntu.com',
    geo: 'Internal LAN',
    isMalicious: false,
    scenarioId: 'normal',
  },
  {
    sourceIp: '10.10.4.25',
    destIp: '10.10.8.100',
    destPort: 5432,
    protocol: 'TCP',
    action: 'ALLOW',
    severity: 'low',
    category: 'DB Session',
    message: 'Authorized service account mTLS session established with core-vault-db',
    payloadHex: '16 03 03 00 f4 01 00 00 f0 03 03 66 a1 92 10',
    payloadAscii: 'TLSv1.3 ClientHello -> core-vault-db:5432',
    geo: 'Internal LAN',
    isMalicious: false,
    scenarioId: 'normal',
  },
  {
    sourceIp: '192.168.1.50',
    destIp: '10.10.2.14',
    destPort: 443,
    protocol: 'HTTP',
    action: 'ALLOW',
    severity: 'low',
    category: 'Admin Healthcheck',
    message: 'SOC Admin workstation polling /api/health (HTTP 200 OK)',
    payloadHex: '47 45 54 20 2f 61 70 69 2f 68 65 61 6c 74 68 20 48 54 54 50',
    payloadAscii: 'GET /api/health HTTP/1.1 Host: portal.gaashaan.local',
    geo: 'Admin VPN',
    isMalicious: false,
    scenarioId: 'normal',
  },
];

export const SIEM_ATTACK_WAVES: Record<string, Omit<SiemLogEvent, 'id' | 'timestamp'>[]> = {
  ssh_bruteforce: [
    {
      sourceIp: '185.220.101.45',
      destIp: '10.10.2.14',
      destPort: 22,
      protocol: 'SSH',
      action: 'ALERT',
      severity: 'high',
      category: 'Credential Access · T1110',
      message: 'Failed SSH login for user "root" (attempt 48/min) from Tor exit relay',
      payloadHex: '53 53 48 2d 32 2e 30 2d 4f 70 65 6e 53 53 48 5f 38 2e 39',
      payloadAscii: 'SSH-2.0-libssh_0.9.6 user=root auth=password FAIL',
      geo: 'DE · Frankfurt (Tor Exit)',
      isMalicious: true,
      scenarioId: 'ssh_bruteforce',
    },
    {
      sourceIp: '185.220.101.45',
      destIp: '10.10.2.14',
      destPort: 22,
      protocol: 'SSH',
      action: 'ALERT',
      severity: 'critical',
      category: 'Credential Access · T1110',
      message: 'Rapid dictionary spray detected against admin/ubuntu/deploy accounts on 10.10.2.14',
      payloadHex: '75 73 65 72 3d 64 65 70 6c 6f 79 20 70 61 73 73 3d 31 32 33',
      payloadAscii: 'SSH_MSG_USERAUTH_REQUEST user=deploy method=password',
      geo: 'DE · Frankfurt (Tor Exit)',
      isMalicious: true,
      scenarioId: 'ssh_bruteforce',
    },
  ],
  dns_exfil: [
    {
      sourceIp: '10.10.4.77',
      destIp: '45.142.212.90',
      destPort: 53,
      protocol: 'DNS',
      action: 'ALERT',
      severity: 'critical',
      category: 'Exfiltration · T1048.003',
      message: 'High-entropy Base64 subdomain tunneling to uncategorized external DNS C2',
      payloadHex: '47 41 41 53 48 41 41 4e 7b 73 31 33 6d 5f 64 6e 73 5f 63 32 7d',
      payloadAscii: 'R0FBU0hBQU57czEzbV9kbnNfYzJ9.c2-tunnel.evil-node.net TXT? [Flag: GAASHAAN{s13m_dns_c2}]',
      geo: 'NL · Amsterdam',
      isMalicious: true,
      scenarioId: 'dns_exfil',
    },
  ],
  ransomware_smb: [
    {
      sourceIp: '10.10.4.77',
      destIp: '10.10.8.100',
      destPort: 445,
      protocol: 'SMB',
      action: 'ALERT',
      severity: 'critical',
      category: 'Lateral Movement · T1021.002',
      message: 'Abnormal SMBv3 tree connect & PsExec service creation attempt toward Core Vault',
      payloadHex: 'fe 53 4d 42 40 00 00 00 00 00 00 00 09 00 01 00',
      payloadAscii: '.SMB@.....\\10.10.8.100\\ADMIN$\\PSEXESVC.exe',
      geo: 'Internal Lateral (Compromised Host)',
      isMalicious: true,
      scenarioId: 'ransomware_smb',
    },
  ],
};

export const EMAIL_SAMPLES: EmailSample[] = [
  {
    id: 'mail-1',
    subject: 'URGENT: Payroll Direct Deposit Verification Required Today',
    fromDisplay: 'HR Payroll Portal',
    fromAddress: 'payroll@gaashaan-corp.com',
    replyTo: 'finance-update@mail-verify-portal.ru',
    returnPath: 'bounce-991@mail-verify-portal.ru',
    date: 'Thu, 19 Nov 2026 08:14:22 +0000',
    spf: 'FAIL',
    dkim: 'NONE',
    dmarc: 'FAIL',
    receivedChain: [
      'from mx-gateway.gaashaan.local (10.10.1.12) by mail.gaashaan.local',
      'from unknown (91.214.124.88) by mail-verify-portal.ru with ESMTP',
    ],
    bodyParagraphs: [
      'Dear Employee,',
      'Our banking processor failed to validate your direct deposit routing number for the November payroll cycle.',
      'Please verify your corporate SSO credentials before 14:00 today to prevent salary delay.',
    ],
    linkText: 'https://portal.gaashaan.com/payroll/verify',
    actualUrl: 'http://xn--gaashan-corp-99a.mail-verify-portal.ru/sso-login',
    isPhishing: true,
    correctAction: 'quarantine',
    iocs: [
      'SPF FAIL & DMARC FAIL',
      'Reply-To & Return-Path mismatch (.ru external domain)',
      'Deceptive link (displays gaashaan.com, routes to Punycode/external domain)',
    ],
    explanation: {
      so: 'Kani waa weerar Phishing ah (Credential Harvesting). Waxaa caddaynaya: SPF iyo DMARC way fashilmeen, Reply-To wuxuu aadayaa domain dibadda ah (.ru), link-guna wuxuu u egyahay shirkadda laakiin wuxuu ku geynayaa bog been abuur ah.',
      en: 'Classic credential-harvesting phish. SPF and DMARC both fail, Reply-To/Return-Path point to an unrelated .ru domain, and the anchor text masks a deceptive external URL.',
    },
  },
  {
    id: 'mail-2',
    subject: 'Q4 Security Patch Maintenance Window — Saturday 02:00 UTC',
    fromDisplay: 'Infrastructure Operations',
    fromAddress: 'noc@gaashaan.com',
    replyTo: 'noc@gaashaan.com',
    returnPath: 'noc@gaashaan.com',
    date: 'Thu, 19 Nov 2026 07:45:10 +0000',
    spf: 'PASS',
    dkim: 'PASS',
    dmarc: 'PASS',
    receivedChain: [
      'from internal-relay.gaashaan.com (10.10.2.30) by mail.gaashaan.local',
    ],
    bodyParagraphs: [
      'Team,',
      'This is a scheduled reminder that core database patches will be applied this Saturday between 02:00 and 03:30 UTC.',
      'No action or password entry is required from staff. Check the internal status page for live updates.',
    ],
    linkText: 'https://status.gaashaan.com/maintenance/q4',
    actualUrl: 'https://status.gaashaan.com/maintenance/q4',
    attachmentName: 'Q4_Maintenance_Schedule.pdf',
    attachmentSha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    attachmentRisk: 'clean_pdf',
    isPhishing: false,
    correctAction: 'release',
    iocs: [],
    explanation: {
      so: 'Iimeelkan waa mid sax ah (Legitimate). SPF, DKIM, iyo DMARC dhammaan way guuleysteen (PASS), domain-ka diraha iyo link-ga way iswaafaqsan yihiin, mana codsanayo password ama xog sir ah.',
      en: 'Legitimate operational notice. SPF, DKIM, and DMARC all pass cleanly, headers align with gaashaan.com, the URL matches its anchor text, and no credentials are requested.',
    },
  },
  {
    id: 'mail-3',
    subject: 'Invoice #INV-88412 Overdue — Remittance Advice Attached',
    fromDisplay: 'Vendor Billing Desk',
    fromAddress: 'billing@swift-logistics-eu.com',
    replyTo: 'billing@swift-logistics-eu.com',
    returnPath: 'bounce@swift-logistics-eu.com',
    date: 'Thu, 19 Nov 2026 09:02:51 +0000',
    spf: 'SOFTFAIL',
    dkim: 'FAIL',
    dmarc: 'FAIL',
    receivedChain: [
      'from mx-gateway.gaashaan.local (10.10.1.12) by mail.gaashaan.local',
      'from relay-19.compromised-vps.net (194.36.191.112) with SMTP',
    ],
    bodyParagraphs: [
      'Hello Accounts Payable,',
      'Please open the attached macro-enabled remittance document and click "Enable Content" to view the wire details.',
    ],
    attachmentName: 'Remittance_INV88412.docm',
    attachmentSha256: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
    attachmentRisk: 'malicious_macro',
    isPhishing: true,
    correctAction: 'quarantine',
    iocs: [
      'Macro-enabled Word file (.docm) instructing user to Enable Content',
      'DKIM & DMARC FAIL; relayed from compromised VPS',
    ],
    explanation: {
      so: 'Waa Malware Delivery (Phishing leh lifaaq khatar ah). Faylka .docm wuxuu wataa VBA macro khatar ah oo la rabo in la furo ("Enable Content"), DKIM iyo DMARC-na way dhaceen.',
      en: 'Malware delivery attempt. A .docm file urging users to "Enable Content" combined with failed DKIM/DMARC signatures and an untrusted VPS relay is a high-confidence threat.',
    },
  },
  {
    id: 'mail-4',
    subject: 'Security Alert: New SSH Key Added to Your GitHub Account',
    fromDisplay: 'GitHub',
    fromAddress: 'noreply@github.com',
    replyTo: 'noreply@github.com',
    returnPath: 'bounce@github.com',
    date: 'Thu, 19 Nov 2026 09:30:04 +0000',
    spf: 'PASS',
    dkim: 'PASS',
    dmarc: 'PASS',
    receivedChain: [
      'from mx-gateway.gaashaan.local (10.10.1.12) by mail.gaashaan.local',
      'from out-22.smtp.github.com (192.30.252.205) with ESMTPS',
    ],
    bodyParagraphs: [
      'Hi Engineer,',
      'An SSH key titled "workstation-laptop-2026" was added to your account.',
      'If this was you, you can safely ignore this message. Otherwise review your security settings directly at github.com.',
    ],
    linkText: 'https://github.com/settings/keys',
    actualUrl: 'https://github.com/settings/keys',
    isPhishing: false,
    correctAction: 'release',
    iocs: [],
    explanation: {
      so: 'Kani waa ogeysiis run ah oo ka yimid GitHub. IP-ga diraha (192.30.252.205) waa kan rasmiga ah ee GitHub, SPF/DKIM/DMARC way ansaxeen, link-guna wuxuu toos u tagayaa github.com.',
      en: 'Authentic security notification from GitHub verified via official SMTP IP range, passing SPF/DKIM/DMARC, and direct HTTPS link to github.com.',
    },
  },
  {
    id: 'mail-5',
    subject: 'Action Required: Microsoft 365 Password Expiry Notice',
    fromDisplay: 'IT Support Desk',
    fromAddress: 'support@micros0ft-auth-help.com',
    replyTo: 'harvest@micros0ft-auth-help.com',
    returnPath: 'harvest@micros0ft-auth-help.com',
    date: 'Thu, 19 Nov 2026 10:11:39 +0000',
    spf: 'PASS',
    dkim: 'PASS',
    dmarc: 'PASS',
    receivedChain: [
      'from mx-gateway.gaashaan.local (10.10.1.12) by mail.gaashaan.local',
      'from mail.micros0ft-auth-help.com (104.21.48.202) with ESMTPS',
    ],
    bodyParagraphs: [
      'Your corporate Microsoft 365 password expires in 2 hours.',
      'Keep your current password by signing in below immediately.',
    ],
    linkText: 'Keep Current Password',
    actualUrl: 'https://login.micros0ft-auth-help.com/oauth/token',
    isPhishing: true,
    correctAction: 'quarantine',
    iocs: [
      'Lookalike / Typosquatted domain: micros0ft-auth-help.com (zero instead of o)',
      'Creates false urgency ("expires in 2 hours")',
    ],
    explanation: {
      so: 'Xitaa haddii SPF/DKIM ay PASS yihiin (sababtoo ah weeraryahanku wuxuu iibsaday domain u gaar ah), domain-ku waa mid la isku ekeysiiyay (Typosquatting): "micros0ft" oo eber (0) lagu qoray halkii "o" laga qori lahaa!',
      en: 'Notice the trap: attackers can pass SPF/DKIM on domains they register themselves! The decisive IoC here is the typosquatted lookalike domain "micros0ft-auth-help.com" combined with urgency.',
    },
  },
];

export const CRYPTO_CRACK_TARGETS = [
  {
    id: 'hash-1',
    user: 'legacy_admin',
    algo: 'MD5 (Unsalted)',
    hash: '21232f297a57a5a743894a0e4a801fc3',
    plaintext: 'admin',
    crackTime: '0.001 ms (Rainbow table)',
  },
  {
    id: 'hash-2',
    user: 'backup_svc',
    algo: 'SHA-1 (Unsalted)',
    hash: 'cbfdac6008f9cab4083784cbd1874f76618d2a97',
    plaintext: 'password123',
    crackTime: '0.02 ms (Dictionary)',
  },
  {
    id: 'hash-3',
    user: 'dev_ops_intern',
    algo: 'SHA-256 (Unsalted)',
    hash: '9e8e9d6a3c0336f99f514f06eb6b0e57f4b2520e3f2317a4eb981928378e97f9',
    plaintext: 'gaashaan2026',
    crackTime: '0.18 ms (Targeted wordlist)',
  },
];

export const CRYPTO_DICTIONARY = [
  '123456',
  'password',
  'admin',
  'password123',
  'letmein',
  'qwerty',
  'welcome1',
  'gaashaan2026',
  'summer2025',
  'root1234',
  'cybersec',
];

export const LAB_FLAG_CONFIGS: Record<Exclude<LabId, 'home' | 'overview'>, LabFlagConfig> = {
  network: {
    labId: 'network',
    flag: 'GAASHAAN{l1nux_r3c0n_m4st3r_2026}',
    xpReward: 100,
    hintCost: 15,
    hint: {
      so: 'Ku qor terminal-ka "ls" kadibna "cat flag.txt" ama ku baar server-ka 10.10.2.14 adigoo adeegsanaya gobuster / curl.',
      en: 'Run "ls" and "cat flag.txt" in the Kali terminal, or scan 10.10.2.14 / 10.10.2.19 to uncover the exposed flag.',
    },
  },
  webapp: {
    labId: 'webapp',
    flag: 'GAASHAAN{sql_1nj3ct10n_auth_byp4ss}',
    xpReward: 100,
    hintCost: 15,
    hint: {
      so: "Ku tijaabi `' OR '1'='1` sanduuqa raadinta shaqaalaha kadibna eeg safka koowaad ee Secret Note.",
      en: "Inject `' OR '1'='1` in the Employee Directory search bar and read the Secret Note column for the first row.",
    },
  },
  siem: {
    labId: 'siem',
    flag: 'GAASHAAN{s13m_dns_c2}',
    xpReward: 100,
    hintCost: 15,
    hint: {
      so: 'Guji dhacdada CRITICAL ee "Exfiltration · T1048.003" (DNS Exfil wave) kadibna ka akhri calanka qaybta ASCII ee Deep Packet Inspector.',
      en: 'Click the CRITICAL "Exfiltration · T1048.003" DNS tunnel alert and read the decoded flag from the Deep Packet Inspector ASCII field.',
    },
  },
  phishing: {
    labId: 'phishing',
    flag: 'GAASHAAN{ph1sh_h34d3r_d3t3ct1v3}',
    xpReward: 100,
    hintCost: 15,
    hint: {
      so: 'U kala saar dhammaan 5-ta iimeel si sax ah (Karantiil kuwa SPF/DKIM fashilmeen ama domain-ka is-ekeysiinta wata). Calanku wuxuu soo baxayaa marka 5/5 sax noqdaan!',
      en: 'Classify all 5 emails accurately (Quarantine spoofed headers & typosquatted domains, Release legitimate notices). The forensic flag unlocks at 5/5!',
    },
  },
  crypto: {
    labId: 'crypto',
    flag: 'GAASHAAN{cr7pt0_c43s4r_h3x_br34k}',
    xpReward: 100,
    hintCost: 15,
    hint: {
      so: 'Fur tab-ka "Base64, Hex & Caesar", ku dhufo "Decode Base64", ama u wareeji Caesar Shift-ka ilaa +3 si aad u akhrido calanka qarsoon.',
      en: 'Open the "Base64, Hex & Caesar" workbench tab, run Base64 decode on the intercepted payload, or test Caesar Shift +3 / Hex decode.',
    },
  },
  capstone: {
    labId: 'capstone',
    flag: 'GAASHAAN{b0ss_ch41n_pwn3d_2026}',
    xpReward: 150,
    hintCost: 25,
    hint: {
      so: 'Ku bilow "nmap -sV 10.10.9.50" Marxaladda 1, ku samee SQLi Marxaladda 2 si aad u hesho calanka Boss-ka, kadibna ku xannib IP-ga 198.51.100.77 qaybta SIEM.',
      en: 'Run "nmap -sV 10.10.9.50" in Phase 1, execute SQLi in Phase 2 to reveal the Boss Flag, and block attacker IP 198.51.100.77 in Phase 4.',
    },
  },
};

export interface RankTier {
  minXp: number;
  title: BilingualText;
  tierCode: string;
}

export const USER_RANK_TIERS: RankTier[] = [
  { minXp: 0, title: { so: 'Bilowga (Script Kiddie)', en: 'Script Kiddie' }, tierCode: 'RANK I' },
  { minXp: 150, title: { so: 'Falanqeeye Hoose (Junior Analyst)', en: 'Junior Analyst' }, tierCode: 'RANK II' },
  { minXp: 350, title: { so: 'Hawlwadeenka Amniga (Cyber Operator)', en: 'Cyber Operator' }, tierCode: 'RANK III' },
  { minXp: 600, title: { so: 'Difaace Sare (Elite Defender)', en: 'Elite Defender' }, tierCode: 'RANK IV' },
  { minXp: 900, title: { so: 'Khabiirka Amniga (Pro Hacker)', en: 'Pro Hacker' }, tierCode: 'RANK V' },
];

export function getUserRank(xp: number): { current: RankTier; next: RankTier | null } {
  let current = USER_RANK_TIERS[0];
  let next: RankTier | null = USER_RANK_TIERS[1];
  for (let i = 0; i < USER_RANK_TIERS.length; i++) {
    if (xp >= USER_RANK_TIERS[i].minXp) {
      current = USER_RANK_TIERS[i];
      next = USER_RANK_TIERS[i + 1] ?? null;
    }
  }
  return { current, next };
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  city: string;
  xp: number;
  solvedLabs: number;
  streak: number;
  specialty: 'Red Team' | 'Blue Team' | 'Full Stack Sec';
}

export const SOMALI_LEADERBOARD_SEED: LeaderboardEntry[] = [
  { id: 'lb-1', name: 'Amina Hassan', city: 'Muqdisho', xp: 1125, solvedLabs: 6, streak: 19, specialty: 'Blue Team' },
  { id: 'lb-2', name: 'Cabdiraxmaan Maxamed', city: 'Hargeysa', xp: 940, solvedLabs: 6, streak: 14, specialty: 'Red Team' },
  { id: 'lb-3', name: 'Hodan Faarax', city: 'Garowe', xp: 720, solvedLabs: 5, streak: 11, specialty: 'Full Stack Sec' },
  { id: 'lb-4', name: 'Yuusuf Cali', city: 'Kismaayo', xp: 480, solvedLabs: 3, streak: 7, specialty: 'Blue Team' },
  { id: 'lb-5', name: 'Fartuun Warsame', city: 'Baydhabo', xp: 260, solvedLabs: 2, streak: 5, specialty: 'Red Team' },
];

