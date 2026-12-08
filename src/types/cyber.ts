export type Language = 'so' | 'en';

export type LabId =
  | 'home'
  | 'overview'
  | 'paths'
  | 'network'
  | 'webapp'
  | 'siem'
  | 'phishing'
  | 'crypto'
  | 'capstone';

export type RoomId = Exclude<LabId, 'home' | 'overview' | 'paths'>;

export interface BilingualText {
  so: string;
  en: string;
}

export interface PortInfo {
  port: number;
  protocol: 'TCP' | 'UDP';
  service: string;
  version: string;
  state: 'open' | 'filtered' | 'closed';
  risk: 'critical' | 'elevated' | 'nominal';
  cve?: string;
  note: BilingualText;
}

export interface NetworkHost {
  id: string;
  name: string;
  ip: string;
  subnet: string;
  role: BilingualText;
  os: string;
  x: number;
  y: number;
  status: 'nominal' | 'vulnerable' | 'compromised' | 'isolated' | 'hardened';
  ports: PortInfo[];
  files?: Record<string, string>;
}

export interface SiemLogEvent {
  id: string;
  timestamp: string;
  sourceIp: string;
  destIp: string;
  destPort: number;
  protocol: 'TCP' | 'UDP' | 'HTTP' | 'DNS' | 'SMB' | 'SSH';
  action: 'ALLOW' | 'ALERT' | 'DENY';
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  message: string;
  payloadHex: string;
  payloadAscii: string;
  geo: string;
  isMalicious: boolean;
  scenarioId: string;
}

export interface FirewallRule {
  id: string;
  action: 'BLOCK' | 'RATE_LIMIT' | 'ALLOW';
  sourceIp: string;
  destPort: string;
  protocol: 'ANY' | 'TCP' | 'UDP' | 'DNS' | 'SMB';
  description: string;
}

export interface EmailSample {
  id: string;
  subject: string;
  fromDisplay: string;
  fromAddress: string;
  replyTo: string;
  returnPath: string;
  date: string;
  spf: 'PASS' | 'FAIL' | 'SOFTFAIL';
  dkim: 'PASS' | 'FAIL' | 'NONE';
  dmarc: 'PASS' | 'FAIL';
  receivedChain: string[];
  bodyParagraphs: string[];
  linkText?: string;
  actualUrl?: string;
  attachmentName?: string;
  attachmentSha256?: string;
  attachmentRisk?: 'malicious_macro' | 'clean_pdf' | 'executable_zip';
  isPhishing: boolean;
  correctAction: 'quarantine' | 'release';
  iocs: string[];
  explanation: BilingualText;
}

export interface LabFlagConfig {
  labId: RoomId;
  flag: string;
  xpReward: number;
  hintCost: number;
  hint: BilingualText;
}

export type AvatarId = 'shield' | 'terminal' | 'radar' | 'lock' | 'cpu' | 'globe';

export interface UserProfile {
  username: string;
  email: string;
  avatarId: AvatarId;
  joinedAt: string;
}

export interface RoomTaskStep {
  stepNumber: number;
  title: BilingualText;
  body: BilingualText;
  codeSnippet?: string;
}

export interface RoomComparisonRow {
  label: BilingualText;
  description: BilingualText;
}

export interface RoomComparisonTable {
  headers: [BilingualText, BilingualText];
  rows: RoomComparisonRow[];
}

export interface RoomTaskQuestion {
  id: string;
  prompt: BilingualText;
  placeholder: BilingualText;
  acceptedAnswers: string[];
  hint: BilingualText;
  xpReward: number;
  isFlagQuestion?: boolean;
}

export interface RoomTask {
  id: string;
  taskNumber: number;
  title: BilingualText;
  summary: BilingualText;
  diagramType: 'network' | 'sqli' | 'xss' | 'siem' | 'phishing' | 'crypto' | 'capstone';
  steps: RoomTaskStep[];
  comparisonTable?: RoomComparisonTable;
  questions: RoomTaskQuestion[];
  includesFlagBox?: boolean;
}

export interface LearningPathStep {
  stepNumber: number;
  title: BilingualText;
  description: BilingualText;
  estimatedTime: BilingualText;
  targetRoomId: RoomId;
  skillsCovered: string[];
}

export interface LearningPathTrack {
  id: string;
  code: string;
  title: BilingualText;
  difficulty: BilingualText;
  estimatedTotalTime: BilingualText;
  roleOutcome: BilingualText;
  summary: BilingualText;
  accentColor: 'cyan' | 'red' | 'green';
  objectivePrefixes: string[];
  roomIds: RoomId[];
  roadmap: LearningPathStep[];
}

export type ThemeMode = 'light' | 'dark';

export interface ProgressState {
  lang: Language;
  themeMode: ThemeMode;
  soundEffects: boolean;
  savedRooms: RoomId[];
  profile: UserProfile | null;
  completedObjectives: string[];
  completedLabs: LabId[];
  completedTasks: string[];
  answeredQuestions: string[];
  submittedFlags: LabId[];
  unlockedHints: LabId[];
  score: number;
  streakDays: number;
  lastActiveDate: string;
}
