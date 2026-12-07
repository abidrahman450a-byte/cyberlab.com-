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
        so: 'Baro sida shirkaduhu u kala saaraan mashiinnada dadweynaha u furan (DMZ) iyo kaydka xogta gudaha ee ammaanka ah (Vault).',
        en: 'Learn how perimeter firewalls separate public-facing DMZ servers from restricted internal databases.',
      },
      diagramType: 'network',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Kala Saarista Aagagga Shabakadda (Subnetting)',
            en: 'Segmenting Network Zones with Subnets',
          },
          body: {
            so: 'Shirkaduhu waxay geliyaan server-rada dadweynaha u furan aagga DMZ (10.10.2.0/24), halka kaydka xogta muhiimka ah (core-vault-db) lagu qariyo gudaha dambe ee 10.10.8.0/24 si aan si toos ah looga soo gelin internet-ka.',
            en: 'Organizations isolate public-facing web portals inside a DMZ subnet (10.10.2.0/24) while placing sensitive PostgreSQL databases in an internal Vault subnet (10.10.8.0/24) behind strict firewall rules.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Doorka Gateway Firewall (edge-fw-01)',
            en: 'The Perimeter Firewall Gateway',
          },
          body: {
            so: 'Xirmo kasta oo ka timaadda mashiinkaaga Kali Linux (192.168.50.8) waxay marka hore soo martaa edge-fw-01 (10.10.1.1), kaasoo go’aamiya port-yada loo oggol yahay inay gudbaan.',
            en: 'Every packet traveling from your Kali workstation (192.168.50.8) passes through edge-fw-01 (10.10.1.1), which enforces allow/deny policies across zones.',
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
              so: '192.168.50.8 — Mashiinkaaga Kali Linux ee aad ka soo bilaabayso baaritaanka.',
              en: '192.168.50.8 — Your external Kali operator workstation used for reconnaissance.',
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
              so: '10.10.8.100 — Kaydka xogta shirkadda oo ka xiran gelitaanka tooska ah ee dibadda.',
              en: '10.10.8.100 — Restricted core PostgreSQL vault unreachable from external networks.',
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
        en: 'Port Discovery & Service Enumeration (Nmap)',
      },
      summary: {
        so: 'Adeegso Nmap iyo Gobuster si aad u ogaato port-yada furan, noocyada software-ka, iyo waddooyinka web-ka qarsoon.',
        en: 'Use Nmap service probing and Gobuster directory brute-forcing to uncover exposed attack surfaces.',
      },
      diagramType: 'network',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Sawiridda Nooca Adeegga (Nmap -sV)',
            en: 'Service Version Fingerprinting (Nmap -sV)',
          },
          body: {
            so: 'Calanka -sV ee Nmap wuxuu soo saaraa nooca dhabta ah ee software-ka shaqeynaya, sida Apache httpd 2.4.49 ama vsftpd 2.3.4, taasoo kuu sahlaysa helitaanka daldaloolada CVE.',
            en: 'Adding the -sV flag instructs Nmap to interrogate open TCP ports and return exact software banners such as Apache httpd 2.4.49 or vsftpd 2.3.4.',
          },
          codeSnippet: 'nmap -sV 10.10.2.0/24',
        },
        {
          stepNumber: 2,
          title: {
            so: 'Helitaanka Galalka Qarsoon (Gobuster)',
            en: 'Web Directory Brute-Forcing (Gobuster)',
          },
          body: {
            so: 'Gobuster wuxuu tijaabiyaa liis ereyo ah si uu u helo bogag qarsoon oo aan ku jirin bogga hore, sida /cgi-bin/ ama /admin.',
            en: 'Gobuster sends rapid HTTP requests using a wordlist to discover hidden paths like /cgi-bin/ or /backup.',
          },
          codeSnippet: 'gobuster dir -u http://10.10.2.14',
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
              so: 'Wuxuu baaraa port-yada furan iyo nooca software-ka si loogu xiro CVE-yada.',
              en: 'Detects open ports and running service versions for vulnerability matching.',
            },
          },
          {
            label: { so: 'gobuster dir', en: 'gobuster dir' },
            description: {
              so: 'Wuxuu ogaadaa waddooyinka qarsoon ee web-ka (sida /cgi-bin/).',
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
        en: 'Cleartext Protocols & Apache Path Traversal',
      },
      summary: {
        so: 'Faham sababta FTP/Telnet iyo Apache 2.4.49 ay halis u yihiin iyo sida Blue Team-ku u xiraan.',
        en: 'Understand why unencrypted FTP/Telnet and unpatched Apache 2.4.49 expose secrets, and how defenders patch them.',
      },
      diagramType: 'network',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Halisaha Port 21 (FTP) & Port 23 (Telnet)',
            en: 'Risks of Port 21 (FTP) and Port 23 (Telnet)',
          },
          body: {
            so: 'FTP iyo Telnet waxay xogta iyo password-yada ku diraan qoraal cad (cleartext). Haddii Anonymous FTP uu furan yahay, qof kasta wuu la bixi karaa faylasha kaydka.',
            en: 'Telnet (Port 23) and FTP (Port 21) transmit credentials in plaintext. Anonymous FTP lets unauthenticated users download staging backups.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Daldaloolka Apache 2.4.49 (CVE-2021-41773)',
            en: 'Apache 2.4.49 Path Traversal (CVE-2021-41773)',
          },
          body: {
            so: 'Apache 2.4.49 wuxuu oggolaadaa in .%2e looga baxo galka web-ka loona akhriyo faylasha server-ka sida /etc/app/flag.txt. Fur Lab-ka oo tijaabi curl!',
            en: 'Apache 2.4.49 fails to normalize URL-encoded dots (.%2e), letting attackers read files outside the web root like /etc/app/flag.txt.',
          },
          codeSnippet: 'curl http://10.10.2.14/cgi-bin/.%2e/etc/app/flag.txt',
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
              so: 'Gelitaan Anonymous ah & sir la’aan — ku xir amarka close-port.',
              en: 'Plaintext & anonymous access — disable and replace with SFTP.',
            },
          },
          {
            label: { so: '23/TCP · Telnet', en: '23/TCP · Telnet' },
            description: {
              so: 'Sir ma laha; password-ku wuu muuqdaa — u beddel SSH (Port 22).',
              en: 'Unencrypted shell — close Port 23 and enforce key-based SSH.',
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
        en: 'Terminal Exploitation & Flag Capture',
      },
      summary: {
        so: 'Guji badhanka "Fur Lab-ka" (Open Lab) ee midigta sare, ku orod amarada terminal-ka Kali Linux, hel calanka GAASHAAN{...}, kadibna hoos ku hubi.',
        en: 'Click Open Lab in the top-right, run commands inside the Kali Linux terminal to uncover the hidden flag, harden legacy ports, and verify the flag below.',
      },
      diagramType: 'network',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Fur Lab-ka oo Orod Amarada Reconnaissance',
            en: 'Open the Lab Terminal and Capture the Flag',
          },
          body: {
            so: 'Ku qor terminal-ka: "ls", "cat flag.txt", "nmap -sV 10.10.2.0/24", ama ku baar server-ka DMZ adigoo adeegsanaya curl/ftp. Kadib xir port-yada 21/23 oo hagaaji Apache.',
            en: 'Run "ls", "cat flag.txt", and "nmap -sV 10.10.2.0/24" inside the terminal, or exploit 10.10.2.14 via curl. Then harden ports 21/23 and patch Apache.',
          },
          codeSnippet: 'ls && cat flag.txt',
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
            so: 'Fur Lab-ka kadibna ku qor "cat flag.txt" terminal-ka dhexdiisa.',
            en: 'Open the Lab and run "cat flag.txt" in the Kali Linux terminal.',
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
        so: 'Baro sida xogta isticmaalaha ee aan la sifayn ay u beddesho amarka SQL una daabacdo xogta sirta ah.',
        en: 'Discover how unescaped single quotes break out of SQL string literals and alter query logic.',
      },
      diagramType: 'sqli',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Isku-darka Qoraalka (Unsafe String Concatenation)',
            en: 'Unsafe String Concatenation in Queries',
          },
          body: {
            so: 'Marka backend-ku si toos ah ugu daro waxa isticmaaluhu qoray gudaha SQL query-ga, calaamadda (\') waxay xirtaa qoraalka hore waxayna furtaa amar cusub.',
            en: 'When backend code builds SQL via string concatenation, a single quote (\') closes the username literal and injects arbitrary SQL predicates.',
          },
          codeSnippet: "SELECT * FROM employees WHERE username = '' OR '1'='1';",
        },
        {
          stepNumber: 2,
          title: {
            so: 'Xaaladda Runta Mar Walba (Tautology)',
            en: 'The Always-True Tautology Bypass',
          },
          body: {
            so: 'Maadaama \'1\'=\'1\' ay mar walba run (TRUE) tahay, WHERE clause-ku wuxuu qabanayaa dhammaan shaqaalaha wuxuuna soo bandhigayaa tiirka secret_note.',
            en: 'Because \'1\'=\'1\' always evaluates to TRUE, the database returns every employee record and leaks confidential secret_note fields.',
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
            so: 'Fiiri Tallaabada 1: calaamadda ( \' ) waxaa loo yaqaan single quote.',
            en: 'Check Step 1: it is called a single quote (\').',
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
        so: 'Arag sababta Prepared Statements ($1) ay u joojiyaan dhammaan weerarrada SQL Injection.',
        en: 'Learn why separating SQL templates from bound parameters neutralizes injection payloads completely.',
      },
      diagramType: 'sqli',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Kala Saarista Koodka & Xogta ($1)',
            en: 'Separating Code Structure from User Data ($1)',
          },
          body: {
            so: 'Marka la isticmaalo Parameterized Query, database-ku wuxuu marka hore diyaariyaa qaabka amarka, kadibna waxa isticmaaluhu qoray wuxuu u qaataa qoraal caadi ah ($1).',
            en: 'With parameterized queries, the database compiles the SQL AST first and binds user input strictly as a literal string parameter ($1).',
          },
          codeSnippet: 'db.query("SELECT * FROM employees WHERE username = $1", [input]);',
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
              so: 'HALIS: Xogta isticmaaluhu waxay noqon kartaa amar SQL ah.',
              en: 'VULNERABLE: User input can alter SQL execution logic.',
            },
          },
          {
            label: { so: 'Parameterized ($1)', en: 'Parameterized ($1)' },
            description: {
              so: 'AMMAAN: Xogta waxaa loo akhriyaa qoraal ahaan oo keliya.',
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
        so: 'Faham sida <script> tags loogu xado cookies marka boggu adeegsado innerHTML iyo sida textContent u badbaadiyo.',
        en: 'See how unsanitized DOM sinks execute malicious JavaScript and how HTML entity encoding neutralizes it.',
      },
      diagramType: 'xss',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Qatarta innerHTML ee Browser-ka',
            en: 'Raw innerHTML Sinks & Cookie Theft',
          },
          body: {
            so: 'Haddii koodku qoro ticketNode.innerHTML = userInput, browser-ku wuxuu fulinayaa <script> ama <img onerror=...> taasoo xadi karta document.cookie.',
            en: 'Writing untrusted input to innerHTML lets the browser parse <script> or <img onerror=...> tags as executable JavaScript capable of stealing session cookies.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Adeegsiga textContent & HTML Escaping',
            en: 'Safe DOM Rendering via textContent',
          },
          body: {
            so: 'U beddelidda < una rogidda &lt; ama adeegsiga textContent waxay ka dhigtaa script-ga qoraal aan waxyeello lahayn.',
            en: 'Using textContent or entity-encoding < and > into &lt; and &gt; ensures the browser displays payloads strictly as plain text.',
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
            so: 'Eeg Tallaabada 2: adeegsiga ___________.',
            en: 'Look at Step 2: using ___________.',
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
        en: 'Exploit the AppSec Sandbox & Submit the Flag',
      },
      summary: {
        so: 'Guji "View Site" (Fur Lab-ka), ku orod SQL injection sanduuqa shaqaalaha si aad u hesho calanka, kadibna hagaaji SQL iyo XSS labadaba.',
        en: 'Click View Site to open the live AppSec Sandbox, dump the employee directory with SQLi, deploy both patches, and check the flag below.',
      },
      diagramType: 'sqli',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Soo Saaro Calanka & Hagaaji Koodka',
            en: 'Extract the Secret Note Flag and Patch Both Bugs',
          },
          body: {
            so: 'Ku tijaabi \' OR \'1\'=\'1 sanduuqa Employee Directory si aad u aragto calanka GAASHAAN{...}, kadibna u wareeji Server-ka Parameterized Query oo daarna HTML Encoding.',
            en: 'Inject \' OR \'1\'=\'1 in the Employee Directory to reveal the flag in row 1, then switch to Parameterized Query and Safe textContent.',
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
            so: "Ku dhufo View Site, ka dibna guji badhanka `' OR '1'='1`.",
            en: "Click View Site, then trigger the `' OR '1'='1` quick payload.",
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
        so: 'La-Socodka SIEM & Falanqaynta Weerarrada',
        en: 'SIEM Event Streaming & Threat Categories',
      },
      summary: {
        so: 'Baro sida khubarada SOC u kala saaraan weerarrada SSH Brute Force, DNS Tunneling, iyo SMB Ransomware.',
        en: 'Learn how SOC analysts triage real-time telemetry across SSH, DNS, and SMB protocols.',
      },
      diagramType: 'siem',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Iskuxirka Dhacdooyinka & MITRE ATT&CK',
            en: 'Correlating Live Alerts with MITRE ATT&CK',
          },
          body: {
            so: 'Xogta ka imanaysa firewall-ka iyo server-rada waxay soo gashaa SIEM-ka. Iskudayga badan ee SSH (Port 22) waa T1110 Brute Force, halka DNS TXT queries (Port 53) ee u socda dibadda ay yihiin T1048 Exfiltration.',
            en: 'Firewalls and endpoints stream logs to the SIEM. Rapid SSH failures on Port 22 indicate Brute Force (T1110), while encoded DNS queries on Port 53 point to Data Exfiltration (T1048).',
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
        en: 'Deep Packet Inspection (Hex & ASCII)',
      },
      summary: {
        so: 'Akhri xogta dhabta ah ee ku dhex jirta xirmooyinka shabakadda si aad u xaqiijiso weerarka dhabta ah.',
        en: 'Decode packet payloads from Hexadecimal to ASCII inside SIEM alerts to recover leaked secrets.',
      },
      diagramType: 'siem',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Falanqaynta ASCII-ga Qarsoon',
            en: 'Inspecting Decoded ASCII Payloads',
          },
          body: {
            so: 'Marka aad gujiso dhacdo CRITICAL ah sida Exfiltration · T1048.003, Deep Packet Inspector wuxuu kuu turjumayaa Hex-ka una beddelayaa ASCII akhriskiisu fudud yahay.',
            en: 'Selecting a CRITICAL alert inside the SIEM opens the Deep Packet Inspector, translating raw packet bytes into readable ASCII text containing the C2 beacon.',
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
        so: 'Jooji IP-yada cadowga adigoo ka fogaanaya xannibaadda adeegyada muhiimka ah ee shirkadda (False Positives).',
        en: 'Deploy targeted BLOCK rules and isolate infected workstations without disrupting legitimate internal DNS.',
      },
      diagramType: 'siem',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Xannibaadda IP-ga saxda ah & Ka fogaanshaha False Positives',
            en: 'Targeting Malicious IPs Without Production Downtime',
          },
          body: {
            so: 'Weligaa ha xannibin DNS-ka gudaha (10.10.1.5). Kaliya xannib 185.220.101.45 iyo 45.142.212.90, kana karantiil mashiinka 10.10.4.77 si loo joojiyo SMB lateral movement.',
            en: 'Never block internal DNS (10.10.1.5). Block external attackers (185.220.101.45 and 45.142.212.90) and click Isolate Host on compromised 10.10.4.77.',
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
            so: 'Eeg Tallaabada 1: mashiinka gudaha waa 10.10.4.__.',
            en: 'Check Step 1: compromised workstation is 10.10.4.__.',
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
        en: 'Investigate Live Alerts & Submit the SIEM Flag',
      },
      summary: {
        so: 'Fur Lab-ka SIEM, baar dhacdada DNS Exfil ee CRITICAL ah si aad u akhrido calanka ASCII-ga, kuna xannib weerarrada.',
        en: 'Open the SIEM Console, inspect the CRITICAL DNS Exfil alert to uncover the GAASHAAN{...} flag, block the threats, and check the flag below.',
      },
      diagramType: 'siem',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Baar Alert-ka oo Xaqiiji Calanka',
            en: 'Inspect Payload & Contain Threats',
          },
          body: {
            so: 'Dooro filter-ka "DNS Exfil" ama "CRITICAL" kadibna eeg Deep Packet Inspector si aad u aragto calanka GAASHAAN{...}.',
            en: 'Filter by "DNS Exfil" or "CRITICAL", click the event, and copy the flag from the ASCII payload box.',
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
            so: 'Fur Lab-ka, guji dhacdada "DNS Exfil", kadibna eeg ASCII-ga Deep Packet Inspector.',
            en: 'Open the Lab, click the DNS Exfil CRITICAL log, and read the ASCII field.',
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
        so: 'Baro sida loogu baaro madaxa qarsoon ee iimeelka si loo ogaado been abuurka iyo is-ekeysiinta.',
        en: 'Audit SMTP headers to spot spoofed senders, Reply-To mismatches, and failed authentication checks.',
      },
      diagramType: 'phishing',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Sida SPF, DKIM iyo DMARC u Shaqeeyaan',
            en: 'How SPF, DKIM, and DMARC Verify Senders',
          },
          body: {
            so: 'SPF waxay hubisaa in IP-ga dirayaa uu fasax u leeyahay domain-ka; DKIM waxay xaqiijisaa saxiixa dhijitaalka ah; DMARC waxay iswaafajisaa labadooda. Haddii ay FAIL yihiin, waa calaamad khatar ah.',
            en: 'SPF verifies sending IP authorization, DKIM validates cryptographic message signatures, and DMARC enforces alignment between From headers and authentication results.',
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
        so: 'Ogaaw sababta xitaa iimeel leh SPF PASS uu weli u noqon karo Phishing khatar ah.',
        en: 'Learn how attackers abuse Reply-To routing and register lookalike domains (micros0ft) that pass SPF/DKIM.',
      },
      diagramType: 'phishing',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Dabinka Typosquatting-ka (micros0ft)',
            en: 'Spotting Lookalike Domains (0 vs o)',
          },
          body: {
            so: 'Weeraryahannadu waxay iibsadaan domain u eg shirkad caan ah sida micros0ft-auth-help.com (oo eber 0 leh halkii o). Maadaama ay leeyihiin domain-kaas, SPF iyo DKIM way u shaqayn karaan!',
            en: 'Attackers register lookalike domains like micros0ft-auth-help.com (zero "0" instead of "o"). Because they control that domain, SPF and DKIM can both show PASS.',
          },
        },
        {
          stepNumber: 2,
          title: {
            so: 'Dul Istaagidda Link-ga (Hover URL Inspection)',
            en: 'Hover-to-Inspect Destination URLs',
          },
          body: {
            so: 'Had iyo jeer dul istaag badhanka ama link-ga ka hor intaanad gujin si aad u aragto domain-ka dhabta ah ee URL Inspector Status Bar.',
            en: 'Always inspect the underlying destination URL by hovering before clicking, comparing the visible anchor label against the actual target host.',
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
        en: 'Malicious Attachments & Macro Lures',
      },
      summary: {
        so: 'Kala saar lifaaqyada nadiifka ah (PDF) iyo kuwa sida qarsoon u fuliya koodka (.docm ama .pdf.exe).',
        en: 'Identify weaponized Office macros (.docm) and double-extension executables compared against verified SHA-256 hashes.',
      },
      diagramType: 'phishing',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Hubinta Kordhinta Faylka & SHA-256',
            en: 'Auditing File Extensions & Hash Reputation',
          },
          body: {
            so: 'Faylasha leh .docm waxay wataan VBA Macros fulin kara PowerShell, halka Invoice_Nov.pdf.exe uu yahay barnaamij qarsoon. Lifaaqyada PDF ee saxda ah waxay leeyihiin SHA-256 la hubo iyo SPF/DKIM PASS.',
            en: 'Files ending in .docm contain executable macros, while double extensions like .pdf.exe disguise Windows binaries. Legitimate corporate PDFs pass full domain auth.',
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
        so: 'Guji "View Site" (Fur Lab-ka), baar dhammaan 5-ta iimeel ee ku jira Sanduuqa Shirkadda, kadibna calaamadee Phishing ama Safe si uu u furmo calanka.',
        en: 'Click View Site to open the Email Inbox Simulator, classify all 5 messages accurately, and check the unlocked forensic flag below.',
      },
      diagramType: 'phishing',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Gaar Saxnaan 5/5 si aad u Furto Calanka',
            en: 'Achieve 5/5 Accuracy to Unlock the Flag',
          },
          body: {
            so: 'Marka aad 5/5 si sax ah u kala saarto (Phishing vs. Safe), calanka GAASHAAN{...} wuxuu isla markiiba ka soo muuqanayaa dusha sare ee Inbox-ka.',
            en: 'Once all 5 emails are classified correctly, the GAASHAAN{...} flag banner automatically appears above the inbox.',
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
            so: 'Fur Lab-ka (View Site) kadibna baar Headers iyo URL-ka dhammaan 5-ta iimeel.',
            en: 'Open View Site and classify all 5 messages using SMTP headers and hover URL inspection.',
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
        so: 'Baro sababta Base64 iyo Hexadecimal aanay u ahayn sir amni oo qarsoon furaha la’aan.',
        en: 'Understand why Base64 and Hex are reversible encodings rather than cryptographic protection.',
      },
      diagramType: 'crypto',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Base64 iyo Hex waa Laba-Dhinac (Reversible)',
            en: 'Reversible Representations Without a Secret Key',
          },
          body: {
            so: 'Base64 iyo Hex waxay kaliya u beddelaan xogta qaab qoraal ah oo nidaamyadu isugu gudbin karaan. Qof kasta wuu furi karaa furaha la’aan.',
            en: 'Base64 and Hex convert binary bytes into safe ASCII characters for transport. Anyone can decode them instantly without any secret key.',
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
        so: 'Kala saar tabar-darrida Caesar Shift iyo xoogga authenticated encryption ee AES-GCM.',
        en: 'Compare weak classical shift ciphers against modern 256-bit AES-GCM with 96-bit random IVs.',
      },
      diagramType: 'crypto',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Sida Caesar Shift u Shaqeeyo',
            en: 'Breaking Caesar Shift Ciphers',
          },
          body: {
            so: 'Caesar Cipher wuxuu xaraf kasta u wareejiyaa dhowr boos (tusaale Shift +3: A waxay noqotaa D). Maadaama alifbeetada Ingiriisku tahay 26 xaraf, 26 tijaabo gudahood ayaa lagu furaa.',
            en: 'Caesar shifts each alphabet letter by a constant offset (e.g., +3 turns G into J). Because only 26 shifts exist, brute-forcing takes milliseconds.',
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
            so: 'Tirada xarfaha alifbeetada Ingiriiska (ku qoran Tallaabada 1).',
            en: 'Total letters in the English alphabet (stated in Step 1).',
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
        so: 'Sababta unsalted MD5/SHA-1 u fashilmaan iyo sida TLS 1.3 (1-RTT) u dhisto xiriir sir ah.',
        en: 'Learn why fast unsalted hashes fall to wordlists and how TLS 1.3 establishes forward-secret keys.',
      },
      diagramType: 'crypto',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Sababta Argon2id loogu Beddelay MD5',
            en: 'Why Modern Systems Mandate Argon2id',
          },
          body: {
            so: 'Hash-yada degdegga ah ee MD5 iyo SHA-1 waxay u nugul yihiin Dictionary Attacks. Nidaamyada casriga ah waxay adeegsadaan Argon2id oo leh Salt u gaar ah.',
            en: 'Fast unsalted hashes (MD5, SHA-1) can be brute-forced at billions of guesses per second. Modern applications store salted Argon2id hashes.',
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
            so: 'Eeg Tallaabada 1: Nidaamyada casriga ah waxay adeegsadaan A______d.',
            en: 'Check Step 1: Modern apps use A______d.',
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
        en: 'Decode the Cipher Payload & Submit the Flag',
      },
      summary: {
        so: 'Fur Lab-ka Cryptography, tijaabi furista Base64/Hex/Caesar Shift +3, jebi hash, kadibna hoos ku hubi calanka.',
        en: 'Open the Cryptography Workbench, decode the intercepted Base64/Hex/Caesar payload, crack a weak hash, and verify the flag below.',
      },
      diagramType: 'crypto',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Ku Fur Base64, Hex ama Caesar Shift +3',
            en: 'Reveal the Flag on the Crypto Workbench',
          },
          body: {
            so: 'Guji "Open Lab" (Fur Lab-ka), taabo "Decode Base64" ama "Decode Hex" si aad u aragto calanka qarsoon GAASHAAN{...}.',
            en: 'Click Open Lab, then click Decode Base64, Decode Hex, or set Caesar Shift to 3 to reveal the GAASHAAN{...} flag.',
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
            so: 'Fur Lab-ka kadibna ku dhufo badhanka "Decode Base64".',
            en: 'Open the Lab and click the Decode Base64 button.',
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
        so: 'Isku dar dhammaan xirfadahaaga Red Team iyo Blue Team si aad u xalliso howlgalka ugu dambeeya ee titan-core-01.',
        en: 'Combine port scanning, SQL exploitation, flag verification, and SIEM egress blocking against titan-core-01.',
      },
      diagramType: 'capstone',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Helitaanka Port-yada titan-core-01 (10.10.9.50)',
            en: 'Enumerating Exposed Services on 10.10.9.50',
          },
          body: {
            so: 'Marka hore ku baar mashiinka Boss-ka amarka nmap -sV 10.10.9.50 si aad u ogaato in Port 8080 (Titan Portal) uu furan yahay oo leeyahay /api/vault SQLi.',
            en: 'Start by running nmap -sV 10.10.9.50 to discover open Port 8080 hosting the vulnerable Titan Portal Node.js service.',
          },
          codeSnippet: 'nmap -sV 10.10.9.50',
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
            so: 'Eeg Tallaabada 1: nmap -sV 10.10.9.__.',
            en: 'Check Step 1: nmap -sV 10.10.9.__.',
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
        so: 'Ka faa’iidayso daldaloolka SQLi ee Port 8080 si aad u soo saarto sirta admin_root iyo IP-ga soc_relay.',
        en: 'Inject a boolean bypass payload into /api/vault to reveal both the admin flag and the attacker egress IP.',
      },
      diagramType: 'sqli',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Daabacaadda Miiska Vault',
            en: 'Dumping the Vault Table Rows',
          },
          body: {
            so: 'Geli \' OR \'1\'=\'1 sanduuqa Titan Portal gudaha Lab-ka si aad u soo saarto labada saf: admin_root (oo wata calanka) iyo soc_relay (oo muujinaya IP-ga xogta xadayaa).',
            en: 'Submit \' OR \'1\'=\'1 in Phase 2 of the Boss Machine to extract row 1 (admin_root flag) and row 2 (c2_outbound IP).',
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
        so: 'Aqoonso IP-ga dibadda ah ee /vault_dump.tar.gz u xadayaa una samee Firewall BLOCK.',
        en: 'Inspect the live SIEM alert line to pinpoint the external exfiltration IP and block it.',
      },
      diagramType: 'siem',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Joojinta Xatooyada Xogta (Egress Containment)',
            en: 'Halting Data Exfiltration to C2',
          },
          body: {
            so: 'Log-ga SIEM wuxuu muujinayaa: 10.10.9.50 → 198.51.100.77:443 EXFIL /vault_dump.tar.gz. Ku xannib 198.51.100.77 Marxaladda 4.',
            en: 'The SIEM alert reads 10.10.9.50 → 198.51.100.77:443 EXFIL /vault_dump.tar.gz. Enter 198.51.100.77 in Phase 4 to block it.',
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
            so: 'Eeg Tallaabada 1: 198.51.100.__.',
            en: 'Check Step 1: 198.51.100.__.',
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
        so: 'Fur Lab-ka Boss-ka (Open Lab), dhameystir dhammaan 4-ta marxaladood, kadibna hoos ku hubi calanka ugu dambeeya.',
        en: 'Click Open Lab to complete all 4 stages on titan-core-01 and submit the final Boss Flag below for +150 XP.',
      },
      diagramType: 'capstone',
      steps: [
        {
          stepNumber: 1,
          title: {
            so: 'Gudbinta Calanka Ugu Dambeeya (+150 XP)',
            en: 'Verify the Boss Machine Flag (+150 XP)',
          },
          body: {
            so: 'Markaad Marxaladda 2 SQLi ka hesho calanka GAASHAAN{...}, ku qor sanduuqa hoose kadibna guji Hubi (Check).',
            en: 'Once Phase 2 reveals the GAASHAAN{...} flag from admin_root, enter it below and click Check.',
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
            so: 'Fur Lab-ka, orod Nmap Marxaladda 1, kadibna samee SQLi Marxaladda 2 si aad u aragto calanka.',
            en: 'Open the Lab, run Nmap in Phase 1, then run SQLi in Phase 2 to dump the Boss flag.',
          },
          xpReward: 150,
          isFlagQuestion: true,
        },
      ],
      includesFlagBox: true,
    },
  ],
};
