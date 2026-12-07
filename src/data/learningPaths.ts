import { LearningPathTrack } from '../types/cyber';

export const LEARNING_PATHS: LearningPathTrack[] = [
  {
    id: 'pre-security',
    code: 'PATH 01',
    title: {
      so: 'Bilowga Amniga Internetka (Pre-Security)',
      en: 'Pre-Security Foundations',
    },
    difficulty: {
      so: 'Heerka Bilowga (Beginner)',
      en: 'Beginner',
    },
    estimatedTotalTime: {
      so: '6 Saacadood',
      en: '6 Hours',
    },
    roleOutcome: {
      so: 'Diyaarinta aasaaska shabakadaha, Linux, iyo sirta ka hor tababarka weerarka iyo difaaca.',
      en: 'Build rock-solid networking, Linux CLI, and cryptography fundamentals before specializing in Red or Blue Team tracks.',
    },
    summary: {
      so: 'Waddadan waxay ku baraysaa sida xogtu u dhex marto IP/TCP subnets, sida loo adeegsado terminal-ka Linux, farqiga Encoding iyo Encryption, iyo sida TLS 1.3 u ilaaliso xiriirka web-ka.',
      en: 'Master how packets traverse subnets and perimeter firewalls, gain fluency in the Kali Linux command line, separate reversible encoding from real AES-256 encryption, and trace TLS 1.3 handshakes.',
    },
    accentColor: 'cyan',
    objectivePrefixes: ['net-', 'crypto-'],
    roomIds: ['network', 'crypto'],
    roadmap: [
      {
        stepNumber: 1,
        title: {
          so: 'Aasaaska Shabakadda, CIDR Subnets & DMZ',
          en: 'Networking Fundamentals, CIDR Subnets & DMZ Zones',
        },
        description: {
          so: 'Baro sida shirkaduhu u kala saaraan Internet-ka, DMZ (10.10.2.0/24), iyo Internal Vault (10.10.8.0/24) iyadoo la adeegsanayo Edge Firewall.',
          en: 'Understand IP addressing, subnet isolation, and why public servers live in a DMZ while sensitive databases stay inside protected internal subnets.',
        },
        estimatedTime: { so: '1.5 Saac', en: '1.5 Hours' },
        targetRoomId: 'network',
        skillsCovered: ['IPv4 CIDR', 'DMZ Architecture', 'Firewall Zones'],
      },
      {
        stepNumber: 2,
        title: {
          so: 'Awoodda Terminal-ka Linux & Baaritaanka Port-yada',
          en: 'Linux Command Line & Nmap Port Discovery',
        },
        description: {
          so: 'Ku shaqee amarada aasaasiga ah ee Linux (whoami, ls, cat, ping) kadibna baro sida Nmap u ogaado adeegyada furan.',
          en: 'Navigate Linux filesystems with ls/cat/whoami, verify host reachability with ping, and inspect open TCP ports using Nmap.',
        },
        estimatedTime: { so: '1.5 Saac', en: '1.5 Hours' },
        targetRoomId: 'network',
        skillsCovered: ['Linux CLI', 'TCP/UDP Ports', 'Nmap -sV'],
      },
      {
        stepNumber: 3,
        title: {
          so: 'Encoding (Base64/Hex) vs. Sirta Dhabta ah (AES-GCM)',
          en: 'Data Encoding (Base64/Hex) vs. Authenticated Encryption',
        },
        description: {
          so: 'Faham sababta Base64 aanay sir u ahayn, jebinta Caesar Cipher, iyo sida WebCrypto AES-256-GCM u ilaaliyo xogta.',
          en: 'Distinguish reversible encodings from secret-key cryptography and encrypt messages using modern AES-256-GCM with 96-bit IVs.',
        },
        estimatedTime: { so: '1.5 Saac', en: '1.5 Hours' },
        targetRoomId: 'crypto',
        skillsCovered: ['Base64 & Hex', 'AES-256-GCM', 'Key Hygiene'],
      },
      {
        stepNumber: 4,
        title: {
          so: 'Password Hashing (Argon2id) & TLS 1.3 Handshake',
          en: 'Password Hashing Security & TLS 1.3 Transport',
        },
        description: {
          so: 'Arag sababta MD5 loo jebiyo ilbiriqsiyo gudahood iyo sida Argon2id iyo TLS 1.3 u badbaadiyaan sirta isticmaalaha.',
          en: 'Compare weak unsalted hashes against Argon2id and trace every step of the forward-secret TLS 1.3 1-RTT handshake.',
        },
        estimatedTime: { so: '1.5 Saac', en: '1.5 Hours' },
        targetRoomId: 'crypto',
        skillsCovered: ['Salted Hashing', 'Argon2id', 'TLS 1.3 1-RTT'],
      },
    ],
  },
  {
    id: 'junior-pentester',
    code: 'PATH 02',
    title: {
      so: 'Imtixaanka Jabsiga (Junior Penetration Tester)',
      en: 'Junior Penetration Tester',
    },
    difficulty: {
      so: 'Heerka Dhexe · Red Team',
      en: 'Intermediate · Red Team',
    },
    estimatedTotalTime: {
      so: '10 Saacadood',
      en: '10 Hours',
    },
    roleOutcome: {
      so: 'Awoodda helitaanka daldaloolada shabakadda iyo web-ka, ka faa’iidaysiga xaddidan, iyo qorista talooyinka hagaajinta.',
      en: 'Perform end-to-end network enumeration, exploit OWASP web vulnerabilities, crack weak credentials, and verify remediation.',
    },
    summary: {
      so: 'Waddo dhammaystiran oo Red Team ah oo ka bilaabata sawiridda adeegyada Nmap & Gobuster, u gudubta SQL Injection & XSS, ilaa jebinta hash-yada iyo weerarka Boss Machine-ka.',
      en: 'A practical offensive security path taking you from Nmap and Gobuster reconnaissance through Apache path traversal, SQL Injection, Reflected XSS, hash cracking, and a full multi-stage Boss compromise.',
    },
    accentColor: 'red',
    objectivePrefixes: ['net-', 'web-', 'crypto-', 'cap-'],
    roomIds: ['network', 'webapp', 'crypto', 'capstone'],
    roadmap: [
      {
        stepNumber: 1,
        title: {
          so: 'Sawiridda Adeegyada & Path Traversal (CVE-2021-41773)',
          en: 'Service Enumeration, Gobuster & Apache Path Traversal',
        },
        description: {
          so: 'Ku hel adeegyada duqoobay Nmap -sV, ku baar galalka qarsoon Gobuster, kadibna ku tijaabi curl Path Traversal.',
          en: 'Fingerprint Apache 2.4.49 and Anonymous FTP, enumerate hidden paths with Gobuster, and extract sensitive files using traversal payloads.',
        },
        estimatedTime: { so: '2.5 Saac', en: '2.5 Hours' },
        targetRoomId: 'network',
        skillsCovered: ['Nmap -sV', 'Gobuster', 'CVE-2021-41773'],
      },
      {
        stepNumber: 2,
        title: {
          so: 'Jabsiga Web-ka: SQL Injection & Reflected XSS',
          en: 'Web Application Exploitation: SQLi & Reflected XSS',
        },
        description: {
          so: 'Jebi SQL queries aan la sifayn si aad u soo saarto database-ka, tijaabi XSS payloads, kadibna ku xir Parameterized Queries.',
          en: 'Break out of unsafe SQL string concatenation to dump confidential tables, trigger DOM XSS, and verify parameterized remediation.',
        },
        estimatedTime: { so: '3 Saacadood', en: '3 Hours' },
        targetRoomId: 'webapp',
        skillsCovered: ['SQL Injection', 'Reflected XSS', 'Parameterized Queries'],
      },
      {
        stepNumber: 3,
        title: {
          so: 'Jebinta Hash-yada & Furista Payloads Qarsoon',
          en: 'Dictionary Hash Cracking & Cipher Decoding',
        },
        description: {
          so: 'Jebi password hashes daciif ah adigoo adeegsanaya wordlist, fur Base64/Hex/Caesar C2 payloads qarsoon.',
          en: 'Crack unsalted MD5/SHA-1 password hashes using dictionary attacks and decode multi-layer Base64, Hex, and Caesar beacons.',
        },
        estimatedTime: { so: '2 Saac', en: '2 Hours' },
        targetRoomId: 'crypto',
        skillsCovered: ['Hash Cracking', 'Cipher Analysis', 'Hex/Base64'],
      },
      {
        stepNumber: 4,
        title: {
          so: 'Howlgalka Boss-ka: Operation Blackout Kill-Chain',
          en: 'Capstone Engagement: Operation Blackout Kill-Chain',
        },
        description: {
          so: 'Isku dar Nmap, SQLi (:8080), qabashada calanka admin_root, iyo xannibaadda IP-ga C2 ee mashiinka titan-core-01.',
          en: 'Execute a full simulated engagement against titan-core-01 from initial Nmap scan to vault SQLi extraction and C2 containment.',
        },
        estimatedTime: { so: '2.5 Saac', en: '2.5 Hours' },
        targetRoomId: 'capstone',
        skillsCovered: ['Kill-Chain', 'Full-Scope Recon', 'Reporting'],
      },
    ],
  },
  {
    id: 'soc-level-1',
    code: 'PATH 03',
    title: {
      so: 'Falanqeeyaha Amniga SOC (SOC Level 1 Analyst)',
      en: 'SOC Level 1 Analyst',
    },
    difficulty: {
      so: 'Heerka Dhexe · Blue Team',
      en: 'Intermediate · Blue Team',
    },
    estimatedTotalTime: {
      so: '9 Saacadood',
      en: '9 Hours',
    },
    roleOutcome: {
      so: 'La socodka SIEM, kala saarista dhacdooyinka khatarta ah (Triage), baarista iimeelaha Phishing-ka, iyo xakamaynta weerarrada.',
      en: 'Triage live SIEM alerts, inspect raw packet hex, author surgical firewall ACLs, investigate phishing campaigns, and isolate compromised hosts.',
    },
    summary: {
      so: 'Waddo Blue Team ah oo loogu talagalay difaacayaasha shabakadda: xiritaanka adeegyada cleartext, la-socodka SIEM logs, baaritaanka Packet Hex, iyo falanqaynta madaxa SMTP ee Phishing-ka.',
      en: 'A dedicated defensive operations track teaching host hardening, live SIEM alert triage mapped to MITRE ATT&CK, deep packet inspection, firewall rule authoring, and enterprise email forensics.',
    },
    accentColor: 'green',
    objectivePrefixes: ['net-', 'siem-', 'mail-', 'cap-'],
    roomIds: ['network', 'siem', 'phishing', 'capstone'],
    roadmap: [
      {
        stepNumber: 1,
        title: {
          so: 'Adkaynta Nidaamka & Xiritaanka Port-yada Halista ah',
          en: 'Network Hardening & Closing Cleartext Services',
        },
        description: {
          so: 'Ogaaw adeegyada aan sirta lahayn (Port 21 FTP, Port 23 Telnet) iyo Apache duqoobay, kadibna ku xir difaac shabakadeed.',
          en: 'Identify exposed cleartext protocols and vulnerable Apache versions in the DMZ, then close unsafe ports and apply patches.',
        },
        estimatedTime: { so: '2 Saac', en: '2 Hours' },
        targetRoomId: 'network',
        skillsCovered: ['Port Hardening', 'CVE Patching', 'Attack Surface'],
      },
      {
        stepNumber: 2,
        title: {
          so: 'SOC Triage, SIEM Logs & Deep Packet Inspection',
          en: 'Live SIEM Triage, Packet Hex & Firewall ACLs',
        },
        description: {
          so: 'Baar weerarrada SSH Brute Force, DNS Exfiltration, iyo SMB Ransomware; akhri ASCII payloads; xannib IP-yada cadowga adigoon joojin DNS-ka.',
          en: 'Correlate MITRE ATT&CK alerts, inspect raw packet hex/ASCII payloads, deploy precision BLOCK rules, and isolate infected hosts.',
        },
        estimatedTime: { so: '3 Saac', en: '3 Hours' },
        targetRoomId: 'siem',
        skillsCovered: ['SOC Triage', 'Packet Hex', 'Firewall ACLs'],
      },
      {
        stepNumber: 3,
        title: {
          so: 'Baarista Iimeelaha Phishing-ka (SPF/DKIM/DMARC)',
          en: 'Phishing Forensics, SMTP Headers & Attachment Triage',
        },
        description: {
          so: 'Kala saar iimeelaha saxda ah iyo kuwa been-abuurka ah adigoo eegaya SPF/DKIM/DMARC, typosquatting, link URLs, iyo macros (.docm).',
          en: 'Audit SMTP headers, uncover Reply-To spoofing and lookalike domains, inspect hovered URLs, and quarantine macro-laced attachments.',
        },
        estimatedTime: { so: '2 Saac', en: '2 Hours' },
        targetRoomId: 'phishing',
        skillsCovered: ['SPF/DKIM/DMARC', 'URL Inspection', 'Malware Triage'],
      },
      {
        stepNumber: 4,
        title: {
          so: 'Xakamaynta Dhacdada Ugu Dambeysa (Incident Containment)',
          en: 'End-to-End Incident Containment on titan-core-01',
        },
        description: {
          so: 'La soco xatooyada xogta ee SIEM-ka mashiinka Boss-ka oo xannib xiriirka C2 server-ka si aad u badbaadiso kaydka.',
          en: 'Trace active vault exfiltration telemetry in the capstone SIEM console and enforce egress containment against the C2 server.',
        },
        estimatedTime: { so: '2 Saac', en: '2 Hours' },
        targetRoomId: 'capstone',
        skillsCovered: ['Egress Blocking', 'Containment', 'SOC Response'],
      },
    ],
  },
];
