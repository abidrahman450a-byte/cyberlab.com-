import React, { useEffect, useState } from 'react';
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
import { LabId, Language, ProgressState } from '../types/cyber';
import { LEARNING_PATHS } from '../data/learningPaths';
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
    'pre-security': <Terminal className="h-5 w-5 text-[#00f0ff]" aria-hidden="true" />,
    'junior-pentester': <ShieldAlert className="h-5 w-5 text-[#ff2a5f]" aria-hidden="true" />,
    'soc-level-1': <ShieldCheck className="h-5 w-5 text-[#00ff66]" aria-hidden="true" />,
  };

  const pathGradients: Record<string, string> = {
    'pre-security': 'from-[#00f0ff] to-cyan-400',
    'junior-pentester': 'from-[#ff2a5f] to-amber-400',
    'soc-level-1': 'from-[#00ff66] to-emerald-400',
  };

  const featuredPaths = LEARNING_PATHS.map((track) => ({
    id: track.id,
    title: track.title[lang],
    level: track.difficulty[lang],
    estimatedTime: track.estimatedTotalTime[lang],
    stepCount: track.roadmap.length,
    desc: track.roleOutcome[lang],
    pct: calcPathPct(track.roomIds, track.objectivePrefixes),
    accent: pathGradients[track.id] || 'from-[#00f0ff] to-cyan-400',
    targetLab: track.roadmap[0]?.targetRoomId || 'network',
    icon: pathIcons[track.id] || (
      <Map className="h-5 w-5 text-[#00f0ff]" aria-hidden="true" />
    ),
  }));

  const howItWorksSteps = [
    {
      num: '01',
      icon: <BookOpen className="h-6 w-6 text-[#00f0ff]" aria-hidden="true" />,
      title:
        lang === 'so'
          ? 'Akhri Casharro Tallaabo-tallaabo ah'
          : 'Read Step-by-Step Lessons',
      desc:
        lang === 'so'
          ? 'Qol kasta wuxuu u kala baxaa Tasks leh sharaxaad cad, jaantusyo muuqaal ah (SVG diagrams), iyo tusaalooyin kood ah.'
          : 'Every room breaks complex security concepts into clear numbered steps paired with visual architecture diagrams.',
    },
    {
      num: '02',
      icon: <FlaskConical className="h-6 w-6 text-[#00ff66]" aria-hidden="true" />,
      title:
        lang === 'so'
          ? 'Ku Tababaro Lab-yo Dhab ah'
          : 'Practice in Virtual Labs',
      desc:
        lang === 'so'
          ? 'Fur Goobta Tababarka dhinaca midig: ku orod amarada Linux, jebi bogag SQLi ah, ama xannib weerarrada SIEM.'
          : 'Launch the live interactive Kali terminal, vulnerable web app, phishing inbox, or SIEM console right beside your lesson.',
    },
    {
      num: '03',
      icon: <Award className="h-6 w-6 text-amber-300" aria-hidden="true" />,
      title:
        lang === 'so'
          ? 'Ka Jawaab Su’aalaha oo Kasbo Darajooyin'
          : 'Answer Questions & Earn Ranks',
      desc:
        lang === 'so'
          ? 'Gudbi jawaabaha su’aalaha iyo calamada GAASHAAN{...} si aad u hesho XP, u korto darajadaada, ugana muuqato Leaderboard-ka.'
          : 'Submit comprehension answers and GAASHAAN{...} flags to earn XP, level up your rank, and climb the Leaderboard.',
    },
  ];

  return (
    <div className="relative overflow-hidden bg-[#0a0e17]">
      {/* Animated Cyber Grid & Radial Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] cyber-grid-bg opacity-65 [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-[#00f0ff]/12 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-0 h-[440px] w-[440px] rounded-full bg-[#00ff66]/8 blur-[150px]"
      />

      <div className="relative w-full px-6 lg:px-12 py-14 space-y-24">
        {/* 1. Hero Section */}
        <section className="grid grid-cols-12 gap-12 items-center">
          <div className="col-span-6 space-y-7">
            <p className="text-base font-mono tracking-wide text-[#00f0ff]">
              {lang === 'so'
                ? 'Gaashaan Cyber Range · Baro • Ilaali • Difaac'
                : 'Gaashaan Cyber Range · Learn • Protect • Defend'}
            </p>

            <h1 className="text-5xl xl:text-[58px] font-extrabold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
              {lang === 'so' ? (
                <>
                  Ku Baro Amniga Internetka{' '}
                  <span className="bg-gradient-to-r from-[#00f0ff] via-sky-400 to-[#00ff66] bg-clip-text text-transparent">
                    Tababar Dhab ah
                  </span>
                </>
              ) : (
                <>
                  Master Cybersecurity Through{' '}
                  <span className="bg-gradient-to-r from-[#00f0ff] via-sky-400 to-[#00ff66] bg-clip-text text-transparent">
                    Hands-On Labs
                  </span>
                </>
              )}
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
              {lang === 'so'
                ? 'Madal waxbarasho oo u dhisan qaabka TryHackMe — leh casharro tallaabo-tallaabo ah, terminal Linux ah, sandboxes weerar & difaac ah, iyo su’aalo Af-Soomaali iyo Ingiriisi ah.'
                : 'A TryHackMe-style interactive learning platform combining step-by-step guided lessons, visual diagrams, live Linux terminals, and Red/Blue Team labs in Somali & English.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (!progress.profile) {
                    onOpenAuthModal();
                  } else {
                    onNavigateLab('overview');
                  }
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00f0ff] to-cyan-400 px-6 py-3 text-sm font-bold text-[#0a0e17] shadow-[0_0_28px_rgba(0,240,255,0.4)] transition-all hover:brightness-110 whitespace-nowrap shrink-0"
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
              </button>

              <button
                type="button"
                onClick={() => onNavigateLab('overview')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#00f0ff]/35 bg-[#0f1626]/90 px-6 py-3 text-sm font-semibold text-[#00f0ff] backdrop-blur-md transition-colors hover:border-[#00f0ff] hover:text-white whitespace-nowrap shrink-0"
              >
                <span>{lang === 'so' ? 'Sahmi Lab-yada' : 'Explore Labs'}</span>
              </button>
            </div>

            {/* Live Platform Statistics Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800/80">
              <div>
                <p className="font-mono text-xl sm:text-2xl font-extrabold tabular-nums text-white">
                  15+
                </p>
                <p className="text-xs text-slate-400">
                  {lang === 'so' ? 'Lab-yo & Tasks Toos ah' : 'Interactive Labs & Tasks'}
                </p>
              </div>
              <div>
                <p className="font-mono text-xl sm:text-2xl font-extrabold text-[#00f0ff]">
                  Red &amp; Blue
                </p>
                <p className="text-xs text-slate-400">
                  {lang === 'so' ? 'Waddooyinka Tababarka' : 'Team Learning Paths'}
                </p>
              </div>
              <div>
                <p className="font-mono text-xl sm:text-2xl font-extrabold text-[#00ff66]">
                  100%
                </p>
                <p className="text-xs text-slate-400">
                  {lang === 'so' ? 'Af-Soomaali & English' : 'Somali & English'}
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-6 relative">
            <div className="relative overflow-hidden rounded-2xl border border-[#00f0ff]/30 bg-[#070b13] shadow-[0_0_60px_rgba(0,240,255,0.16)]">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/cybersecure_hero_shield_1795949329590.jpg"
                  alt="Glowing futuristic blue cybersecurity shield with central padlock over digital world map"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="aspect-[4/3] flex flex-col items-center justify-center bg-gradient-to-br from-[#0e1b36] via-[#0a0e17] to-[#081b15] p-8 text-center">
                  <Shield className="h-16 w-16 text-[#00f0ff] mb-3" aria-hidden="true" />
                  <p className="text-lg font-semibold text-white">Gaashaan Cyber Range</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a0e17]/95 via-[#0a0e17]/50 to-transparent"
              />

              <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-3">
                <div className="flex items-center gap-2.5 rounded-xl border border-[#00f0ff]/30 bg-[#0a0e17]/90 px-4 py-3 backdrop-blur-md">
                  <Radar className="h-4 w-4 text-[#00f0ff] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-slate-100 whitespace-nowrap">
                    {lang === 'so' ? 'Ogaaw Khataraha' : 'Detect Threats'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-[#ff2a5f]/35 bg-[#0a0e17]/90 px-4 py-3 backdrop-blur-md">
                  <ShieldAlert className="h-4 w-4 text-[#ff2a5f] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-slate-100 whitespace-nowrap">
                    {lang === 'so' ? 'Jooji Weerarrada' : 'Prevent Attacks'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-[#00ff66]/35 bg-[#0a0e17]/90 px-4 py-3 backdrop-blur-md">
                  <Lock className="h-4 w-4 text-[#00ff66] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-slate-100 whitespace-nowrap">
                    {lang === 'so' ? 'Badbaadi Xogtaada' : 'Keep Data Safe'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Featured Learning Paths Cards */}
        <section aria-label="Featured Learning Paths" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#00f0ff]">
                {lang === 'so' ? 'Waddooyinka Xirfadaha' : 'Structured Career Tracks'}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                {lang === 'so'
                  ? 'Jidadka Barashada (Learning Paths)'
                  : 'Learning Paths & Roadmaps'}
              </h2>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateLab('paths')}
                className="text-sm font-semibold text-[#00ff66] hover:underline whitespace-nowrap shrink-0"
              >
                {lang === 'so'
                  ? 'Eeg Khariidadaha Buuxa →'
                  : 'Explore Full Roadmaps →'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateLab('overview')}
                className="text-sm font-semibold text-[#00f0ff] hover:underline whitespace-nowrap shrink-0"
              >
                {lang === 'so' ? 'Eeg Dhammaan 6-da Qol →' : 'View All 6 Rooms →'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {featuredPaths.map((path) => (
              <div
                key={path.id}
                className="cyber-panel cyber-panel-hover rounded-2xl p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-[#070b13]">
                      {path.icon}
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      {path.level}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{path.title}</h3>
                  <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-[#00f0ff]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {path.estimatedTime}
                    </span>
                    <span>
                      {path.stepCount}{' '}
                      {lang === 'so' ? 'Tallaabooyin' : 'Roadmap Steps'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {path.desc}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">
                      {lang === 'so' ? 'Horumarkaaga' : 'Path Progress'}
                    </span>
                    <span className="font-bold text-white tabular-nums">
                      {path.pct}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${path.accent} transition-all duration-500`}
                      style={{ width: `${Math.max(4, path.pct)}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigateLab('paths')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-[#070b13] px-3 py-2.5 text-sm font-semibold text-slate-200 hover:border-[#00f0ff] hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{lang === 'so' ? 'Khariidadda' : 'Roadmap'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateLab(path.targetLab)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#00f0ff]/35 bg-[#00f0ff]/10 px-3 py-2.5 text-sm font-semibold text-[#00f0ff] hover:border-[#00f0ff] hover:bg-[#00f0ff]/20 hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{lang === 'so' ? 'Bilow' : 'Start Track'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. How It Works — 3-Step Visual Section */}
        <section aria-label="How Gaashaan Works" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-[#00ff66]">
              {lang === 'so' ? 'Habka Waxbarashada' : 'How It Works'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
              {lang === 'so'
                ? 'Saddex Tallaabo oo Kugu Gaarsiinaya Khabiirnimo'
                : 'Learn Theory, Practice Live, Earn Your Rank'}
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {howItWorksSteps.map((step) => (
              <div
                key={step.num}
                className="cyber-panel rounded-2xl p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00f0ff]/25 bg-[#070b13]">
                    {step.icon}
                  </div>
                  <span className="font-mono text-2xl font-extrabold text-slate-700">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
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
          <div className="col-span-4 overflow-hidden rounded-2xl border border-[#00f0ff]/20 bg-[#0f1626] min-h-[360px]">
            {!analystImgFailed ? (
              <img
                src="/src/assets/images/cybersecure_analyst_center_1795949330412.jpg"
                alt="Cybersecurity analyst monitoring multiple dark security operations screens"
                referrerPolicy="no-referrer"
                onError={() => setAnalystImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-[#0f1626] p-6 text-center">
                <ShieldCheck className="h-12 w-12 text-[#00f0ff] mb-3" aria-hidden="true" />
                <p className="text-sm font-medium text-slate-200">
                  Security Operations Center
                </p>
              </div>
            )}
          </div>

          <div className="col-span-4 cyber-panel flex flex-col justify-between rounded-2xl p-8">
            <div className="space-y-4">
              <p className="text-sm font-mono text-[#00f0ff]">
                {lang === 'so' ? 'Ku saabsan Gaashaan' : 'About Gaashaan Cyber Range'}
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                {lang === 'so' ? 'Dhis Xirfado. Jooji Khataraha.' : 'Build Skills. Stop Threats.'}
              </h2>
              <p className="text-[15px] text-slate-300 leading-relaxed">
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
                    className="flex items-start gap-2.5 text-[15px] text-slate-200"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-[#00ff66] shrink-0 mt-1"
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
                className="inline-flex items-center gap-2 rounded-xl border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-5 py-2.5 text-sm font-semibold text-[#00f0ff] transition-colors hover:bg-[#00f0ff]/20 hover:text-white whitespace-nowrap shrink-0"
              >
                <span>{lang === 'so' ? 'Fur Manhajka' : 'Explore Curriculum'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            id="threat-intel"
            className="col-span-4 cyber-panel flex flex-col justify-between rounded-2xl p-7 space-y-4"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white">
                {lang === 'so' ? 'Wararka Cyber-ka' : 'Latest Cyber News'}
              </h2>
              <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-[#070b13] p-0.5">
                <button
                  type="button"
                  onClick={() => setNewsSource('featured')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    newsSource === 'featured'
                      ? 'bg-[#00f0ff] text-[#0a0e17] font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Briefings
                </button>
                <button
                  type="button"
                  onClick={() => setNewsSource('live')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    newsSource === 'live'
                      ? 'bg-[#00f0ff] text-[#0a0e17] font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Live API
                </button>
                {newsSource === 'live' && (
                  <button
                    type="button"
                    onClick={() => void fetchLiveCyberNews()}
                    aria-label="Refresh live news feed"
                    className="p-1 text-[#00f0ff] hover:text-white"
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
                      className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#070b13] p-2.5 animate-pulse"
                    >
                      <div className="h-16 w-20 rounded-lg bg-slate-800 shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3.5 w-4/5 rounded bg-slate-800" />
                        <div className="h-3 w-1/3 rounded bg-slate-800" />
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
                    className="w-full flex items-center gap-3.5 rounded-xl border border-slate-800 bg-[#070b13]/90 p-2.5 text-left transition-colors hover:border-[#00f0ff]/45 hover:bg-[#0d1629]"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-16 w-20 rounded-lg object-cover shrink-0 border border-slate-800"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-mono text-[#00f0ff] tabular-nums">
                        {item.date}
                      </p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </section>
      </div>

      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#00f0ff]/35 bg-[#0f1626] p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#00f0ff]">
                  {selectedArticle.date}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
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
              className="aspect-[16/9] w-full rounded-xl object-cover border border-slate-800"
            />

            <p className="text-sm text-slate-200 leading-relaxed">
              {selectedArticle.summary}
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              {selectedArticle.url && (
                <a
                  href={selectedArticle.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#00f0ff] px-4 py-2 text-sm font-bold text-[#0a0e17] hover:brightness-110"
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
                className="rounded-xl border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-4 py-2 text-sm font-medium text-[#00f0ff] hover:bg-[#00f0ff]/20"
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
