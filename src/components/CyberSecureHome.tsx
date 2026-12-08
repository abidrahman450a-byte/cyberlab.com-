import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  FlaskConical,
  Lock,
  Map,
  Radar,
  RefreshCw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import { LEARNING_PATHS } from '../data/learningPaths';
import { LabId, Language, ProgressState } from '../types/cyber';
import { LearningPathsAndLeaderboard } from './LearningPathsAndLeaderboard';

interface CyberSecureHomeProps {
  lang: Language;
  progress: ProgressState;
  onNavigateLab: (lab: LabId) => void;
  onOpenAuthModal: () => void;
}

interface CyberNewsItem {
  id: string;
  title: string;
  date: string;
  thumbnail: string;
  summary: string;
  url?: string;
}

const FEATURED_NEWS: CyberNewsItem[] = [
  {
    id: 'news-1',
    title: 'Malaysia Strengthens Cybersecurity Readiness.',
    date: 'Nov 28, 2026',
    thumbnail: '/src/assets/images/news_malaysia_cyber_1795949330439.jpg',
    summary:
      'National Cyber Security Agency expands critical infrastructure threat-sharing exercises and mandatory incident response drills across finance, energy, and telecom operators.',
  },
  {
    id: 'news-2',
    title: 'New Ransomware Targets Businesses in Southeast Asia.',
    date: 'Nov 25, 2026',
    thumbnail: '/src/assets/images/news_ransomware_sea_1795949331092.jpg',
    summary:
      'Threat researchers tracked a fast-moving ransomware variant exploiting unpatched edge VPN appliances and exposed SMB shares across mid-market enterprises.',
  },
  {
    id: 'news-3',
    title: 'Global Cyber Threats Rise in 2026.',
    date: 'Nov 19, 2026',
    thumbnail: '/src/assets/images/news_global_threats_1795949331516.jpg',
    summary:
      'Annual telemetry reports highlight sharp growth in automated credential stuffing, supplier phishing campaigns, and cloud misconfiguration exploits worldwide.',
  },
];

const FALLBACK_THUMBNAILS = [
  '/src/assets/images/news_malaysia_cyber_1795949330439.jpg',
  '/src/assets/images/news_ransomware_sea_1795949331092.jpg',
  '/src/assets/images/news_global_threats_1795949331516.jpg',
];

export const CyberSecureHome: React.FC<CyberSecureHomeProps> = ({
  lang,
  progress,
  onNavigateLab,
  onOpenAuthModal,
}) => {
  const isDark = progress.themeMode === 'dark';

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [analystImgFailed, setAnalystImgFailed] = useState(false);
  const [newsSource, setNewsSource] = useState<'featured' | 'live'>('featured');
  const [liveNews, setLiveNews] = useState<CyberNewsItem[]>([]);
  const [isLoadingNews, setIsLoadingNews] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<CyberNewsItem | null>(
    null
  );

  const fetchLiveCyberNews = async () => {
    setIsLoadingNews(true);
    try {
      const res = await fetch(
        'https://hn.algolia.com/api/v1/search_by_date?query=cybersecurity%20OR%20ransomware%20OR%20vulnerability&tags=story&hitsPerPage=3'
      );
      if (!res.ok) throw new Error('Feed error');
      const data = (await res.json()) as {
        hits?: Array<{
          objectID: string;
          title: string;
          created_at: string;
          url?: string;
        }>;
      };
      const items: CyberNewsItem[] = (data.hits || [])
        .slice(0, 3)
        .map((hit, idx) => ({
          id: hit.objectID,
          title: hit.title,
          date: new Date(hit.created_at).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
          thumbnail: FALLBACK_THUMBNAILS[idx % FALLBACK_THUMBNAILS.length],
          summary:
            'Live cybersecurity story retrieved via public threat news feed. Click below to read the original source report.',
          url:
            hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`,
        }));
      setLiveNews(items.length > 0 ? items : FEATURED_NEWS);
    } catch {
      setLiveNews(FEATURED_NEWS);
    } finally {
      setIsLoadingNews(false);
    }
  };

  useEffect(() => {
    if (newsSource === 'live' && liveNews.length === 0) {
      void fetchLiveCyberNews();
    }
  }, [newsSource, liveNews.length]);

  const displayedNews =
    newsSource === 'live' && liveNews.length > 0 ? liveNews : FEATURED_NEWS;

  const calcPathPct = (roomIds: LabId[], prefixes: string[]) => {
    const objDone = progress.completedObjectives.filter((o) =>
      prefixes.some((p) => o.startsWith(p))
    ).length;
    const flagsDone = roomIds.filter((r) => progress.submittedFlags.includes(r)).length;
    const total = prefixes.length * 4 + roomIds.length;
    return Math.min(100, Math.round(((objDone + flagsDone) / total) * 100));
  };

  const pathIcons: Record<string, React.ReactNode> = {
    'pre-security': <Terminal className="h-5 w-5 text-[#0284c7]" aria-hidden="true" />,
    'junior-pentester': <ShieldAlert className="h-5 w-5 text-[#e11d48]" aria-hidden="true" />,
    'soc-level-1': <ShieldCheck className="h-5 w-5 text-[#65a30d]" aria-hidden="true" />,
  };

  const pathBarColors: Record<string, string> = {
    'pre-security': 'bg-[#0284c7]',
    'junior-pentester': 'bg-[#e11d48]',
    'soc-level-1': 'bg-[#88cc14]',
  };

  const featuredPaths = LEARNING_PATHS.map((track) => ({
    id: track.id,
    title: track.title[lang],
    level: track.difficulty[lang],
    estimatedTime: track.estimatedTotalTime[lang],
    stepCount: track.roadmap.length,
    desc: track.roleOutcome[lang],
    pct: calcPathPct(track.roomIds, track.objectivePrefixes),
    barColor: pathBarColors[track.id] || 'bg-[#88cc14]',
    targetLab: track.roadmap[0]?.targetRoomId || 'network',
    icon: pathIcons[track.id] || (
      <Map className="h-5 w-5 text-[#88cc14]" aria-hidden="true" />
    ),
  }));

  const howItWorksSteps = [
    {
      num: '01',
      icon: <BookOpen className="h-6 w-6 text-[#0284c7]" aria-hidden="true" />,
      title:
        lang === 'so'
          ? 'Akhri Casharro Tallaabo-tallaabo ah'
          : 'Read Step-by-Step Lessons',
      desc:
        lang === 'so'
          ? 'Qol kasta wuxuu u kala baxaa Tasks leh sharaxaad cad, jaantusyo muuqaal ah, iyo tusaalooyin dhab ah.'
          : 'Every room breaks complex security concepts into clear numbered steps paired with visual architecture diagrams.',
    },
    {
      num: '02',
      icon: <FlaskConical className="h-6 w-6 text-[#65a30d]" aria-hidden="true" />,
      title:
        lang === 'so'
          ? 'Ku Tababaro Lab-yo Dhab ah'
          : 'Practice in Virtual Labs',
      desc:
        lang === 'so'
          ? 'Fur Goobta Tababarka: ku orod amarada Linux, jebi bogag SQLi ah, ama xannib weerarrada SIEM.'
          : 'Launch the live interactive Kali terminal, vulnerable web app, phishing inbox, or SIEM console anytime.',
    },
    {
      num: '03',
      icon: <Award className="h-6 w-6 text-amber-500" aria-hidden="true" />,
      title:
        lang === 'so'
          ? 'Ka Jawaab Su’aalaha oo Kasbo Darajooyin'
          : 'Answer Questions & Earn Ranks',
      desc:
        lang === 'so'
          ? 'Gudbi jawaabaha su’aalaha iyo calamada GAASHAAN{...} si aad u hesho XP, u korto darajadaada.'
          : 'Submit comprehension answers and GAASHAAN{...} flags to earn XP, level up your rank, and climb the Leaderboard.',
    },
  ];

  const pageShellClass = isDark
    ? 'bg-[#111827] text-slate-100'
    : 'bg-[#ffffff] text-[#0f172a]';

  const cardClass = isDark
    ? 'border-[#28354d] bg-[#182235] text-slate-100'
    : 'border-[#e2e8f0] bg-[#ffffff] text-[#0f172a] shadow-sm';

  const subCardClass = isDark
    ? 'border-[#2a3750] bg-[#11192a]'
    : 'border-[#e2e8f0] bg-[#f8fafc]';

  return (
    <div className={`relative overflow-hidden transition-colors duration-200 ${pageShellClass}`}>
      {/* Animated Ambient Grid & Deep Navy/Lime Motion Aura */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isDark ? 0.35 : 0.45 }}
        transition={{ duration: 1 }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] [mask-image:linear-gradient(to_bottom,black_25%,transparent_100%)]"
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(to right, rgba(136,204,20,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(136,204,20,0.06) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative w-full px-6 lg:px-12 py-14 space-y-24">
        {/* 1. High-Motion Hero Section with Refined Typography */}
        <section className="grid grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-6 space-y-7"
          >
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className={`inline-flex items-center gap-2.5 text-sm font-mono font-bold tracking-wide ${
                isDark ? 'text-[#88cc14]' : 'text-[#4d7c0f]'
              }`}
            >
              <motion.span
                animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="h-2.5 w-2.5 rounded-full bg-[#88cc14]"
              />
              <span>
                {lang === 'so'
                  ? 'Gaashaan Cyber Range · Baro • Ilaali • Difaac'
                  : 'Gaashaan Cyber Range · Learn • Protect • Defend'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className={`font-display text-5xl xl:text-[62px] font-bold tracking-[-0.035em] leading-[1.05] [text-wrap:balance] ${
                isDark ? 'text-white' : 'text-[#0f172a]'
              }`}
            >
              {lang === 'so' ? (
                <>
                  Ku Baro Amniga Internetka{' '}
                  <span className="relative inline-block text-[#65a30d]">
                    Tababar Dhab ah
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.7, delay: 0.45 }}
                      className="absolute -bottom-1.5 left-0 h-1.5 w-full origin-left rounded-full bg-[#88cc14]"
                    />
                  </span>
                </>
              ) : (
                <>
                  Master Cybersecurity Through{' '}
                  <span className="relative inline-block text-[#65a30d]">
                    Hands-On Labs
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.7, delay: 0.45 }}
                      className="absolute -bottom-1.5 left-0 h-1.5 w-full origin-left rounded-full bg-[#88cc14]"
                    />
                  </span>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className={`text-[18.5px] leading-[1.75] max-w-2xl font-normal ${
                isDark ? 'text-slate-300' : 'text-[#475569]'
              }`}
            >
              {lang === 'so'
                ? 'Madal waxbarasho oo u dhisan qaabka TryHackMe — leh casharro ballaaran oo tallaabo-tallaabo ah, terminal Linux ah, sandboxes weerar & difaac ah, iyo su’aalo Af-Soomaali iyo Ingiriisi ah.'
                : 'A TryHackMe-style interactive learning platform combining spacious step-by-step guided lessons, visual diagrams, live Linux terminals, and Red/Blue Team labs in Somali & English.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => {
                  if (!progress.profile) {
                    onOpenAuthModal();
                  } else {
                    onNavigateLab('overview');
                  }
                }}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#88cc14] px-7 py-3.5 text-[15.5px] font-bold text-[#0f172a] shadow-md transition-all hover:brightness-95 whitespace-nowrap shrink-0"
              >
                <span>
                  {progress.profile
                    ? lang === 'so'
                      ? 'Sii Wad Tababarka'
                      : 'Continue Learning'
                    : lang === 'so'
                      ? 'Bilow Bilaash (Start Free)'
                      : 'Start Learning Free'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => onNavigateLab('overview')}
                className={`inline-flex items-center gap-2 rounded-lg border px-7 py-3.5 text-[15.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isDark
                    ? 'border-[#2f3e59] bg-[#161e2e] text-white hover:border-[#88cc14]'
                    : 'border-[#cbd5e1] bg-[#ffffff] text-[#0f172a] hover:border-[#161e2e] hover:bg-[#f8fafc]'
                }`}
              >
                <span>{lang === 'so' ? 'Sahmi Lab-yada' : 'Explore Labs'}</span>
              </motion.button>
            </motion.div>

            {/* Live Animated Platform Statistics Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className={`grid grid-cols-3 gap-6 pt-5 border-t ${
                isDark ? 'border-[#28354d]' : 'border-[#e2e8f0]'
              }`}
            >
              <div>
                <p
                  className={`font-display text-2xl sm:text-3xl font-bold tabular-nums ${
                    isDark ? 'text-white' : 'text-[#0f172a]'
                  }`}
                >
                  24+
                </p>
                <p
                  className={`text-xs font-medium ${
                    isDark ? 'text-slate-400' : 'text-[#64748b]'
                  }`}
                >
                  {lang === 'so' ? 'Tasks & Casharro Buuxa' : 'Guided Tasks & Labs'}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#65a30d]">
                  Red &amp; Blue
                </p>
                <p
                  className={`text-xs font-medium ${
                    isDark ? 'text-slate-400' : 'text-[#64748b]'
                  }`}
                >
                  {lang === 'so' ? 'Waddooyinka Tababarka' : 'Team Learning Paths'}
                </p>
              </div>
              <div>
                <p
                  className={`font-display text-2xl sm:text-3xl font-bold ${
                    isDark ? 'text-white' : 'text-[#0f172a]'
                  }`}
                >
                  100%
                </p>
                <p
                  className={`text-xs font-medium ${
                    isDark ? 'text-slate-400' : 'text-[#64748b]'
                  }`}
                >
                  {lang === 'so' ? 'Af-Soomaali & English' : 'Somali & English'}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Animated Hero Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-6 relative"
          >
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative overflow-hidden rounded-2xl border border-[#2a3b59] bg-[#0e203d] shadow-2xl"
            >
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/cybersecure_hero_shield_1795949329590.jpg"
                  alt="Cybersecurity shield over digital global infrastructure"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="aspect-[4/3] w-full object-cover opacity-90"
                />
              ) : (
                <div className="aspect-[4/3] flex flex-col items-center justify-center bg-[#0e203d] p-8 text-center">
                  <Shield className="h-16 w-16 text-[#88cc14] mb-3" aria-hidden="true" />
                  <p className="text-lg font-semibold text-white">Gaashaan Cyber Range</p>
                </div>
              )}

              {/* Rotating Animated Radar Ring Overlay */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute top-6 right-6 h-24 w-24 rounded-full border border-dashed border-[#88cc14]/50 flex items-center justify-center"
              >
                <span className="h-2 w-2 rounded-full bg-[#88cc14]" />
              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0e203d] via-[#0e203d]/60 to-transparent"
              />

              {/* Animated Floating Telemetry Cards */}
              <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-3">
                <motion.div
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-2.5 rounded-xl border border-[#2d456b] bg-[#161e2e]/95 px-4 py-3 backdrop-blur-md"
                >
                  <Radar className="h-4 w-4 text-[#88cc14] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white whitespace-nowrap">
                    {lang === 'so' ? 'Ogaaw Khataraha' : 'Detect Threats'}
                  </span>
                </motion.div>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-2.5 rounded-xl border border-[#2d456b] bg-[#161e2e]/95 px-4 py-3 backdrop-blur-md"
                >
                  <ShieldAlert className="h-4 w-4 text-[#e11d48] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white whitespace-nowrap">
                    {lang === 'so' ? 'Jooji Weerarrada' : 'Prevent Attacks'}
                  </span>
                </motion.div>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-2.5 rounded-xl border border-[#2d456b] bg-[#161e2e]/95 px-4 py-3 backdrop-blur-md"
                >
                  <Lock className="h-4 w-4 text-[#88cc14] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white whitespace-nowrap">
                    {lang === 'so' ? 'Badbaadi Xogtaada' : 'Keep Data Safe'}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* 2. Featured Learning Paths Cards */}
        <section aria-label="Featured Learning Paths" className="space-y-6">
          <div
            className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-4 ${
              isDark ? 'border-[#28354d]' : 'border-[#e2e8f0]'
            }`}
          >
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#65a30d]">
                {lang === 'so' ? 'Waddooyinka Xirfadaha' : 'Structured Career Tracks'}
              </p>
              <h2
                className={`mt-1 font-display text-3xl font-bold ${
                  isDark ? 'text-white' : 'text-[#0f172a]'
                }`}
              >
                {lang === 'so'
                  ? 'Jidadka Barashada (Learning Paths)'
                  : 'Learning Paths & Roadmaps'}
              </h2>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateLab('paths')}
                className="text-sm font-bold text-[#65a30d] hover:underline whitespace-nowrap shrink-0"
              >
                {lang === 'so'
                  ? 'Eeg Khariidadaha Buuxa →'
                  : 'Explore Full Roadmaps →'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateLab('overview')}
                className={`text-sm font-semibold hover:underline whitespace-nowrap shrink-0 ${
                  isDark ? 'text-slate-300' : 'text-[#161e2e]'
                }`}
              >
                {lang === 'so' ? 'Eeg Dhammaan 6-da Qol →' : 'View All 6 Rooms →'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {featuredPaths.map((path, idx) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`rounded-2xl border p-7 flex flex-col justify-between space-y-6 transition-shadow hover:shadow-lg ${cardClass}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${subCardClass}`}
                    >
                      {path.icon}
                    </div>
                    <span
                      className={`text-xs font-mono font-semibold ${
                        isDark ? 'text-slate-400' : 'text-[#64748b]'
                      }`}
                    >
                      {path.level}
                    </span>
                  </div>
                  <h3
                    className={`font-display text-xl font-bold ${
                      isDark ? 'text-white' : 'text-[#0f172a]'
                    }`}
                  >
                    {path.title}
                  </h3>
                  <div
                    className={`flex items-center gap-4 text-xs font-mono ${
                      isDark ? 'text-slate-400' : 'text-[#64748b]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#65a30d]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {path.estimatedTime}
                    </span>
                    <span>
                      {path.stepCount}{' '}
                      {lang === 'so' ? 'Tallaabooyin' : 'Roadmap Steps'}
                    </span>
                  </div>
                  <p
                    className={`text-[15px] leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-[#475569]'
                    }`}
                  >
                    {path.desc}
                  </p>
                </div>

                <div
                  className={`space-y-3 pt-4 border-t ${
                    isDark ? 'border-[#2a3750]' : 'border-[#e2e8f0]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={isDark ? 'text-slate-400' : 'text-[#64748b]'}>
                      {lang === 'so' ? 'Horumarkaaga' : 'Path Progress'}
                    </span>
                    <span
                      className={`font-bold tabular-nums ${
                        isDark ? 'text-white' : 'text-[#0f172a]'
                      }`}
                    >
                      {path.pct}%
                    </span>
                  </div>
                  <div
                    className={`h-2 w-full overflow-hidden rounded-full ${
                      isDark ? 'bg-[#1c2538]' : 'bg-[#e2e8f0]'
                    }`}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.max(4, path.pct)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, ease: 'easeOut' }}
                      className={`h-full rounded-full ${path.barColor}`}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigateLab('paths')}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isDark
                          ? 'border-[#2f3e59] bg-[#11192a] text-slate-200 hover:border-[#88cc14]'
                          : 'border-[#cbd5e1] bg-[#ffffff] text-[#1e293b] hover:border-[#161e2e]'
                      }`}
                    >
                      <span>{lang === 'so' ? 'Khariidadda' : 'Roadmap'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateLab(path.targetLab)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#88cc14] px-3 py-2.5 text-sm font-bold text-[#0f172a] hover:brightness-95 transition-all whitespace-nowrap shrink-0"
                    >
                      <span>{lang === 'so' ? 'Bilow' : 'Start Track'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3. How It Works — Animated 3-Step Visual Section */}
        <section aria-label="How Gaashaan Works" className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="text-center max-w-3xl mx-auto space-y-2"
          >
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#65a30d]">
              {lang === 'so' ? 'Habka Waxbarashada' : 'How It Works'}
            </p>
            <h2
              className={`font-display text-3xl sm:text-4xl font-bold [text-wrap:balance] ${
                isDark ? 'text-white' : 'text-[#0f172a]'
              }`}
            >
              {lang === 'so'
                ? 'Saddex Tallaabo oo Kugu Gaarsiinaya Khabiirnimo'
                : 'Learn Theory, Practice Live, Earn Your Rank'}
            </h2>
          </motion.div>

          <div className="grid grid-cols-3 gap-8">
            {howItWorksSteps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className={`rounded-2xl border p-7 space-y-4 transition-shadow hover:shadow-md ${cardClass}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${subCardClass}`}
                  >
                    {step.icon}
                  </div>
                  <span
                    className={`font-display text-3xl font-extrabold ${
                      isDark ? 'text-slate-700' : 'text-[#cbd5e1]'
                    }`}
                  >
                    {step.num}
                  </span>
                </div>
                <h3
                  className={`font-display text-xl font-bold ${
                    isDark ? 'text-white' : 'text-[#0f172a]'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-[15px] leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-[#475569]'
                  }`}
                >
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. Learning Paths & Global Somali Leaderboard */}
        <LearningPathsAndLeaderboard
          lang={lang}
          progress={progress}
          onSelectLab={onNavigateLab}
        />

        {/* 5. About & Latest Cyber News */}
        <section
          id="about"
          className="grid grid-cols-12 gap-8 items-stretch pt-2"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="col-span-4 overflow-hidden rounded-2xl border border-[#2a3750] bg-[#161e2e] min-h-[360px]"
          >
            {!analystImgFailed ? (
              <img
                src="/src/assets/images/cybersecure_analyst_center_1795949330412.jpg"
                alt="Cybersecurity analyst monitoring multiple security operations screens"
                referrerPolicy="no-referrer"
                onError={() => setAnalystImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-[#161e2e] p-6 text-center">
                <ShieldCheck className="h-12 w-12 text-[#88cc14] mb-3" aria-hidden="true" />
                <p className="text-sm font-medium text-slate-200">
                  Security Operations Center
                </p>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.08 }}
            className={`col-span-4 rounded-2xl border flex flex-col justify-between p-8 ${cardClass}`}
          >
            <div className="space-y-4">
              <p className="text-sm font-mono font-bold text-[#65a30d]">
                {lang === 'so' ? 'Ku saabsan Gaashaan' : 'About Gaashaan Cyber Range'}
              </p>
              <h2
                className={`font-display text-3xl font-bold tracking-tight [text-wrap:balance] ${
                  isDark ? 'text-white' : 'text-[#0f172a]'
                }`}
              >
                {lang === 'so' ? 'Dhis Xirfado. Jooji Khataraha.' : 'Build Skills. Stop Threats.'}
              </h2>
              <p
                className={`text-[15.5px] leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-[#475569]'
                }`}
              >
                {lang === 'so'
                  ? 'Waa madal aad ku baran karto cybersecurity-ga, ku tababaran karto jawi ammaan ah (Somali & English), kulana jaanqaadi karto weerarrada casriga ah.'
                  : 'Your trusted bilingual platform to learn cybersecurity, practice in safe sandboxed environments, and stay ahead of cyber threats.'}
              </p>

              <ul className="space-y-3 pt-2">
                {(lang === 'so'
                  ? [
                      'Casharro habaysan oo leh su’aalo furaya Tasks-ka.',
                      'Lab-yo dhab ah (TryHackMe-style) oo leh calamo GAASHAAN{...}.',
                      'Sirdoonka khataraha cusub iyo talooyinka difaaca.',
                    ]
                  : [
                      'Structured lessons with comprehension checks unlocking tasks.',
                      'TryHackMe-style split course & live interactive labs.',
                      'Latest threat intelligence & tips.',
                    ]
                ).map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2.5 text-[15px] ${
                      isDark ? 'text-slate-200' : 'text-[#1e293b]'
                    }`}
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-[#88cc14] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => onNavigateLab('overview')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#161e2e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1f2b42] whitespace-nowrap shrink-0"
              >
                <span>{lang === 'so' ? 'Fur Manhajka' : 'Explore Curriculum'}</span>
                <ArrowRight className="h-4 w-4 text-[#88cc14]" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          <motion.div
            id="threat-intel"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.14 }}
            className={`col-span-4 rounded-2xl border flex flex-col justify-between p-7 space-y-4 ${cardClass}`}
          >
            <div
              className={`flex items-center justify-between gap-2 border-b pb-3 ${
                isDark ? 'border-[#2a3750]' : 'border-[#e2e8f0]'
              }`}
            >
              <h2
                className={`font-display text-lg font-bold ${
                  isDark ? 'text-white' : 'text-[#0f172a]'
                }`}
              >
                {lang === 'so' ? 'Wararka Cyber-ka' : 'Latest Cyber News'}
              </h2>
              <div
                className={`flex items-center gap-1 rounded-lg border p-0.5 ${subCardClass}`}
              >
                <button
                  type="button"
                  onClick={() => setNewsSource('featured')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    newsSource === 'featured'
                      ? 'bg-[#88cc14] text-[#0f172a] font-bold'
                      : isDark
                        ? 'text-slate-400 hover:text-white'
                        : 'text-[#64748b] hover:text-[#0f172a]'
                  }`}
                >
                  Briefings
                </button>
                <button
                  type="button"
                  onClick={() => setNewsSource('live')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    newsSource === 'live'
                      ? 'bg-[#88cc14] text-[#0f172a] font-bold'
                      : isDark
                        ? 'text-slate-400 hover:text-white'
                        : 'text-[#64748b] hover:text-[#0f172a]'
                  }`}
                >
                  Live API
                </button>
                {newsSource === 'live' && (
                  <button
                    type="button"
                    onClick={() => void fetchLiveCyberNews()}
                    aria-label="Refresh live news feed"
                    className="p-1 text-[#65a30d] hover:opacity-80"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${isLoadingNews ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3.5 flex-1">
              {isLoadingNews ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className={`flex items-center gap-3 rounded-xl border p-2.5 animate-pulse ${subCardClass}`}
                    >
                      <div className="h-16 w-20 rounded-lg bg-slate-300/30 shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3.5 w-4/5 rounded bg-slate-300/30" />
                        <div className="h-3 w-1/3 rounded bg-slate-300/30" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                displayedNews.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedArticle(item)}
                    className={`w-full flex items-center gap-3.5 rounded-xl border p-2.5 text-left transition-colors ${subCardClass} ${
                      isDark
                        ? 'hover:border-[#88cc14]/60 hover:bg-[#1c2538]'
                        : 'hover:border-[#88cc14] hover:bg-[#ffffff]'
                    }`}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-16 w-20 rounded-lg object-cover shrink-0 border border-slate-700/20"
                    />
                    <div className="min-w-0 flex-1">
                      <h3
                        className={`text-sm font-semibold leading-snug line-clamp-2 ${
                          isDark ? 'text-white' : 'text-[#0f172a]'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-mono font-semibold text-[#65a30d] tabular-nums">
                        {item.date}
                      </p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </section>
      </div>

      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <div
            className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl space-y-4 ${
              isDark
                ? 'border-[#2a3750] bg-[#161e2e] text-white'
                : 'border-[#e2e8f0] bg-[#ffffff] text-[#0f172a]'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono font-bold text-[#65a30d]">
                  {selectedArticle.date}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold">
                  {selectedArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close news briefing"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <img
              src={selectedArticle.thumbnail}
              alt={selectedArticle.title}
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full rounded-xl object-cover border border-slate-700/30"
            />

            <p
              className={`text-sm leading-relaxed ${
                isDark ? 'text-slate-200' : 'text-[#334155]'
              }`}
            >
              {selectedArticle.summary}
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              {selectedArticle.url && (
                <a
                  href={selectedArticle.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#88cc14] px-4 py-2 text-sm font-bold text-[#0f172a] hover:brightness-95"
                >
                  <span>Read Source</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setSelectedArticle(null);
                  onNavigateLab('siem');
                }}
                className="rounded-lg bg-[#161e2e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1f2b42]"
              >
                {lang === 'so' ? 'Ku Tababaro SIEM' : 'Practice Threat Defense'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
