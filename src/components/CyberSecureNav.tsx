import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Flame,
  LayoutDashboard,
  Lock,
  Map,
  Radar,
  RotateCcw,
  Search,
  Shield,
  Target,
  X,
  Zap,
} from 'lucide-react';
import { LAB_MODULES, getUserRank } from '../data/simulationData';
import { LabId, Language, ProgressState } from '../types/cyber';
import { renderAvatarIcon } from './AuthProfileModal';

interface CyberSecureNavProps {
  activeLab: LabId;
  lang: Language;
  progress: ProgressState;
  onNavigateLab: (lab: LabId) => void;
  onScrollSection: (sectionId: string) => void;
  onOpenAuthModal: () => void;
  onChangeLang: (lang: Language) => void;
  onResetProgress: () => void;
}

type DropdownKey = 'learn' | 'practice' | 'profile' | null;

export const CyberSecureNav: React.FC<CyberSecureNavProps> = ({
  activeLab,
  lang,
  progress,
  onNavigateLab,
  onScrollSection,
  onOpenAuthModal,
  onChangeLang,
  onResetProgress,
}) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navRef = useRef<HTMLElement>(null);

  const profile = progress.profile;
  const rankInfo = getUserRank(progress.score);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectLab = (lab: LabId) => {
    setOpenDropdown(null);
    setSearchOpen(false);
    onNavigateLab(lab);
  };

  const handleSectionLink = (sectionId: string) => {
    setOpenDropdown(null);
    setSearchOpen(false);
    onScrollSection(sectionId);
  };

  const filteredModules = LAB_MODULES.filter((m) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      m.title.en.toLowerCase().includes(q) ||
      m.title.so.toLowerCase().includes(q) ||
      m.summary.en.toLowerCase().includes(q) ||
      m.skills.toLowerCase().includes(q)
    );
  });

  const isLearnActive =
    activeLab === 'overview' ||
    (activeLab !== 'home' && activeLab !== 'paths');
  const isPathsActive = activeLab === 'paths';

  return (
    <>
      <header
        ref={navRef}
        className="relative z-40 border-b border-[#243045] bg-[#161e2e] text-slate-200"
      >
        <div className="flex w-full items-center justify-between gap-6 px-4 lg:px-8 h-[68px]">
          {/* Left: Brand Logo + TryHackMe-Style Icon-over-Label Navigation */}
          <div className="flex items-center gap-8 min-w-0">
            <button
              type="button"
              onClick={() => handleSelectLab('home')}
              className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#88cc14]"
            >
              <span className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#2d3e59] bg-[#1c283d]">
                <Shield className="h-5 w-5 text-[#88cc14]" aria-hidden="true" />
                <Lock className="absolute h-2.5 w-2.5 text-white" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[17px] font-extrabold tracking-tight text-white">
                  Gaashaan
                </span>
                <span className="text-[11px] font-semibold tracking-wider text-[#88cc14]">
                  CYBER RANGE
                </span>
              </span>
            </button>

            <nav
              aria-label="Primary navigation"
              className="flex items-stretch gap-1 h-[68px]"
            >
              {/* Dashboard / Home */}
              <button
                type="button"
                onClick={() => handleSelectLab('home')}
                className={`relative flex flex-col items-center justify-center gap-1 px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeLab === 'home'
                    ? 'text-[#88cc14]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'so' ? 'Bogga Hore' : 'Dashboard'}</span>
                {activeLab === 'home' && (
                  <span className="absolute bottom-0 inset-x-2 h-[3px] rounded-t bg-[#88cc14]" />
                )}
              </button>

              {/* Learn Dropdown */}
              <div className="relative flex items-stretch">
                <button
                  type="button"
                  aria-expanded={openDropdown === 'learn'}
                  onClick={() =>
                    setOpenDropdown((d) => (d === 'learn' ? null : 'learn'))
                  }
                  className={`relative flex flex-col items-center justify-center gap-1 px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isLearnActive
                      ? 'text-[#88cc14]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'so' ? 'Casharro' : 'Learn'}</span>
                  {isLearnActive && (
                    <span className="absolute bottom-0 inset-x-2 h-[3px] rounded-t bg-[#88cc14]" />
                  )}
                </button>

                {openDropdown === 'learn' && (
                  <div className="absolute left-0 top-full mt-1 w-72 rounded-xl border border-[#2a3852] bg-[#161e2e] p-2 shadow-2xl z-50">
                    <button
                      type="button"
                      onClick={() => handleSelectLab('overview')}
                      className="w-full rounded-lg px-3.5 py-2.5 text-left text-sm font-semibold text-[#88cc14] hover:bg-[#1f2b40] transition-colors"
                    >
                      00. {lang === 'so' ? 'Dhammaan 6-da Qol (Curriculum)' : 'All 6 Practice Rooms'}
                    </button>
                    {LAB_MODULES.map((mod) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => handleSelectLab(mod.id)}
                        className="w-full flex items-center justify-between rounded-lg px-3.5 py-2 text-left text-sm text-slate-200 hover:bg-[#1f2b40] hover:text-white transition-colors"
                      >
                        <span className="truncate">
                          {mod.index}. {mod.title[lang]}
                        </span>
                        {progress.submittedFlags.includes(mod.id) && (
                          <span className="text-xs font-mono font-bold text-[#88cc14] ml-2">
                            ✓
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Learning Paths */}
              <button
                type="button"
                onClick={() => handleSelectLab('paths')}
                className={`relative flex flex-col items-center justify-center gap-1 px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isPathsActive
                    ? 'text-[#88cc14]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Map className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'so' ? 'Jidadka' : 'Paths'}</span>
                {isPathsActive && (
                  <span className="absolute bottom-0 inset-x-2 h-[3px] rounded-t bg-[#88cc14]" />
                )}
              </button>

              {/* Practice Labs Dropdown */}
              <div className="relative flex items-stretch">
                <button
                  type="button"
                  aria-expanded={openDropdown === 'practice'}
                  onClick={() =>
                    setOpenDropdown((d) => (d === 'practice' ? null : 'practice'))
                  }
                  className="relative flex flex-col items-center justify-center gap-1 px-4 text-xs font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'so' ? 'Tababar' : 'Practice'}</span>
                </button>

                {openDropdown === 'practice' && (
                  <div className="absolute left-0 top-full mt-1 w-72 rounded-xl border border-[#2a3852] bg-[#161e2e] p-2 shadow-2xl z-50">
                    <button
                      type="button"
                      onClick={() => handleSelectLab('network')}
                      className="w-full rounded-lg px-3.5 py-2 text-left text-sm text-slate-200 hover:bg-[#1f2b40] hover:text-white transition-colors"
                    >
                      01. Network &amp; Linux Terminal
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectLab('webapp')}
                      className="w-full rounded-lg px-3.5 py-2 text-left text-sm text-slate-200 hover:bg-[#1f2b40] hover:text-white transition-colors"
                    >
                      02. Web Exploitation (SQLi &amp; XSS)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectLab('siem')}
                      className="w-full rounded-lg px-3.5 py-2 text-left text-sm text-slate-200 hover:bg-[#1f2b40] hover:text-white transition-colors"
                    >
                      03. SIEM &amp; Firewall Defense
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectLab('phishing')}
                      className="w-full rounded-lg px-3.5 py-2 text-left text-sm text-slate-200 hover:bg-[#1f2b40] hover:text-white transition-colors"
                    >
                      04. Phishing Email Forensics
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectLab('crypto')}
                      className="w-full rounded-lg px-3.5 py-2 text-left text-sm text-slate-200 hover:bg-[#1f2b40] hover:text-white transition-colors"
                    >
                      05. Cryptography &amp; TLS 1.3
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectLab('capstone')}
                      className="w-full rounded-lg px-3.5 py-2 text-left text-sm font-semibold text-[#ff4d79] hover:bg-[#1f2b40] transition-colors"
                    >
                      06. Boss Operation Blackout
                    </button>
                  </div>
                )}
              </div>

              {/* Threat Intel */}
              <button
                type="button"
                onClick={() => handleSectionLink('threat-intel')}
                className="relative flex flex-col items-center justify-center gap-1 px-4 text-xs font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Radar className="h-4 w-4" aria-hidden="true" />
                <span>Threat Intel</span>
              </button>

              {/* About / Overview */}
              <button
                type="button"
                onClick={() => handleSectionLink('about')}
                className="relative flex flex-col items-center justify-center gap-1 px-4 text-xs font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'so' ? 'Ku saabsan' : 'About'}</span>
              </button>
            </nav>
          </div>

          {/* Right: Search, XP Score, Streak, Language Toggle & User Avatar */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search labs and threat intel"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-[#222d42] hover:text-white transition-colors"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="h-6 w-px bg-[#293750]" aria-hidden="true" />

            {/* XP Points */}
            <div
              className="flex items-center gap-1.5 text-sm font-bold tabular-nums text-white"
              title={rankInfo.current.title[lang]}
            >
              <Zap className="h-4 w-4 text-[#88cc14] fill-[#88cc14]" aria-hidden="true" />
              <span>{progress.score}</span>
            </div>

            {/* Streak */}
            <div
              className="flex items-center gap-1.5 text-sm font-bold tabular-nums text-white"
              title={lang === 'so' ? 'Maalmaha isku xiga' : 'Day Streak'}
            >
              <Flame className="h-4 w-4 text-[#88cc14] fill-[#88cc14]" aria-hidden="true" />
              <span>{progress.streakDays}</span>
            </div>

            {/* Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center rounded-md border border-[#2c3b55] bg-[#101725] p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeLang('so')}
                className={`rounded px-2 py-1 text-xs font-bold transition-colors ${
                  lang === 'so'
                    ? 'bg-[#88cc14] text-[#0f172a]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                SO
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`rounded px-2 py-1 text-xs font-bold transition-colors ${
                  lang === 'en'
                    ? 'bg-[#88cc14] text-[#0f172a]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Profile Avatar / Account Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((d) => (d === 'profile' ? null : 'profile'))
                }
                aria-label="Account and progress menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#88cc14] bg-[#3f6212] text-sm font-extrabold text-white hover:brightness-110 transition-all"
              >
                {profile ? (
                  profile.username.slice(0, 1).toUpperCase()
                ) : (
                  'G'
                )}
              </button>

              {openDropdown === 'profile' && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-[#2a3852] bg-[#161e2e] p-3 shadow-2xl z-50 space-y-2.5">
                  <div className="border-b border-[#253147] pb-2.5">
                    <p className="text-sm font-bold text-white truncate">
                      {profile ? profile.username : lang === 'so' ? 'Marti (Guest)' : 'Guest Operator'}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs font-mono text-[#88cc14]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{rankInfo.current.title[lang]}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onOpenAuthModal();
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-200 hover:bg-[#1f2b40] hover:text-white transition-colors"
                  >
                    {profile ? (
                      renderAvatarIcon(profile.avatarId, 'h-4 w-4 text-[#88cc14]')
                    ) : (
                      <Shield className="h-4 w-4 text-[#88cc14]" aria-hidden="true" />
                    )}
                    <span>
                      {profile
                        ? lang === 'so'
                          ? 'Wax ka beddel Profile-ka'
                          : 'Edit Profile'
                        : lang === 'so'
                          ? 'Soo Gal / Diiwaangeli'
                          : 'Sign In / Create Profile'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onResetProgress();
                    }}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'so' ? 'Dib u bilow XP' : 'Reset Progress'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search modules"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm p-4 pt-20"
        >
          <div className="w-full max-w-xl rounded-2xl border border-[#2c3b55] bg-[#161e2e] p-5 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
              <Search className="h-4 w-4 text-[#88cc14] shrink-0" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'so'
                    ? 'Raadi lab-yada, SQLi, SIEM, Phishing, Crypto...'
                    : 'Search labs, SQLi, SIEM, phishing, crypto...'
                }
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-md p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto space-y-1.5">
              {filteredModules.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectLab(mod.id)}
                  className="w-full rounded-xl border border-transparent px-3.5 py-2.5 text-left hover:border-[#88cc14]/35 hover:bg-[#1f2b40] transition-colors"
                >
                  <p className="text-sm font-semibold text-white">
                    {mod.index}. {mod.title[lang]}
                  </p>
                  <p className="mt-0.5 text-xs font-mono text-slate-400">{mod.skills}</p>
                </button>
              ))}
              {filteredModules.length === 0 && (
                <p className="py-6 text-center text-sm text-slate-400">
                  {lang === 'so' ? 'Wax natiijo ah lama helin.' : 'No matching labs found.'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
