import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Lock,
  Search,
  Shield,
  X,
} from 'lucide-react';
import { LAB_MODULES } from '../data/simulationData';
import { LabId, Language, UserProfile } from '../types/cyber';
import { renderAvatarIcon } from './AuthProfileModal';

interface CyberSecureNavProps {
  activeLab: LabId;
  lang: Language;
  profile: UserProfile | null;
  onNavigateLab: (lab: LabId) => void;
  onScrollSection: (sectionId: string) => void;
  onOpenAuthModal: () => void;
}

type DropdownKey = 'learning' | 'tools' | 'resources' | null;

export const CyberSecureNav: React.FC<CyberSecureNavProps> = ({
  activeLab,
  lang,
  profile,
  onNavigateLab,
  onScrollSection,
  onOpenAuthModal,
}) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navRef = useRef<HTMLElement>(null);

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

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-40 border-b border-[#00f0ff]/15 bg-[#0a0e17]/90 backdrop-blur-xl"
      >
        <div className="flex w-full items-center justify-between gap-8 px-6 lg:px-12 py-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleSelectLab('home')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00f0ff]"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#00f0ff]/45 bg-[#0f1626] shadow-[0_0_20px_rgba(0,240,255,0.28)]">
              <Shield className="h-5 w-5 text-[#00f0ff]" aria-hidden="true" />
              <Lock className="absolute h-2.5 w-2.5 text-white" aria-hidden="true" />
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              Gaashaan Range
            </span>
          </button>

          {/* Laptop/Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-8 text-[15px] font-medium text-slate-300"
          >
            <button
              type="button"
              onClick={() => handleSelectLab('home')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-[#00f0ff] ${
                activeLab === 'home' ? 'text-[#00f0ff]' : 'text-slate-300'
              }`}
            >
              {lang === 'so' ? 'Bogga Hore' : 'Home'}
            </button>

            {/* Learning Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'learning'}
                onClick={() =>
                  setOpenDropdown((d) => (d === 'learning' ? null : 'learning'))
                }
                className="inline-flex items-center gap-1 text-slate-300 hover:text-[#00f0ff] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{lang === 'so' ? 'Waxbarasho' : 'Learning'}</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {openDropdown === 'learning' && (
                <div className="absolute left-0 mt-3 w-68 rounded-xl border border-[#00f0ff]/25 bg-[#0f1626]/95 p-2 shadow-2xl backdrop-blur-xl">
                  <button
                    type="button"
                    onClick={() => handleSelectLab('paths')}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-[#00f0ff] hover:bg-[#00f0ff]/15 transition-colors"
                  >
                    {lang === 'so' ? 'Jidadka Barashada (Roadmaps)' : 'Learning Paths & Roadmaps'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectLab('overview')}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-200 hover:bg-[#00f0ff]/15 hover:text-[#00f0ff] transition-colors"
                  >
                    {lang === 'so' ? 'Dhammaan 6-da Qol' : 'All 6 Practice Rooms'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectLab('network')}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-200 hover:bg-[#00f0ff]/15 hover:text-[#00f0ff] transition-colors"
                  >
                    01. Network Recon &amp; Terminal
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectLab('webapp')}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-200 hover:bg-[#00f0ff]/15 hover:text-[#00f0ff] transition-colors"
                  >
                    02. Web Exploitation (SQLi &amp; XSS)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectLab('crypto')}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-200 hover:bg-[#00f0ff]/15 hover:text-[#00f0ff] transition-colors"
                  >
                    05. Cryptography Workbench
                  </button>
                </div>
              )}
            </div>

            {/* Tools Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'tools'}
                onClick={() =>
                  setOpenDropdown((d) => (d === 'tools' ? null : 'tools'))
                }
                className="inline-flex items-center gap-1 text-slate-300 hover:text-[#00f0ff] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{lang === 'so' ? 'Qalabka' : 'Tools'}</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {openDropdown === 'tools' && (
                <div className="absolute left-0 mt-3 w-64 rounded-xl border border-[#00f0ff]/25 bg-[#0f1626]/95 p-2 shadow-2xl backdrop-blur-xl">
                  <button
                    type="button"
                    onClick={() => handleSelectLab('siem')}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-200 hover:bg-[#00f0ff]/15 hover:text-[#00f0ff] transition-colors"
                  >
                    03. SIEM &amp; Firewall Rule Builder
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectLab('phishing')}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-200 hover:bg-[#00f0ff]/15 hover:text-[#00f0ff] transition-colors"
                  >
                    04. Phishing Inbox Simulator
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectLab('crypto')}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-200 hover:bg-[#00f0ff]/15 hover:text-[#00f0ff] transition-colors"
                  >
                    05. Base64, Hex, Caesar &amp; Hash Cracker
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleSelectLab('paths')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-[#00f0ff] ${
                activeLab === 'paths' ? 'text-[#00f0ff]' : 'text-slate-300'
              }`}
            >
              {lang === 'so' ? 'Jidadka Barashada' : 'Learning Paths'}
            </button>

            <button
              type="button"
              onClick={() => handleSelectLab('overview')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-[#00f0ff] ${
                activeLab !== 'home' && activeLab !== 'paths'
                  ? 'text-[#00f0ff]'
                  : 'text-slate-300'
              }`}
            >
              {lang === 'so' ? 'Lab-yada' : 'Labs'}
            </button>

            <button
              type="button"
              onClick={() => handleSectionLink('threat-intel')}
              className="text-slate-300 hover:text-[#00f0ff] transition-colors whitespace-nowrap shrink-0"
            >
              Threat Intel
            </button>

            <button
              type="button"
              onClick={() => handleSectionLink('about')}
              className="text-slate-300 hover:text-[#00f0ff] transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'so' ? 'Ku saabsan' : 'About'}
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search labs and threat intel"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00f0ff]/25 bg-[#0f1626] text-slate-300 hover:border-[#00f0ff] hover:text-[#00f0ff] transition-colors"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            {profile ? (
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#00f0ff]/40 bg-[#0f1626] px-4 py-2 text-[15px] font-semibold text-white hover:border-[#00f0ff] transition-colors whitespace-nowrap shrink-0"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#00f0ff]/15 text-[#00f0ff]">
                  {renderAvatarIcon(profile.avatarId, 'h-4 w-4')}
                </span>
                <span className="max-w-[160px] truncate">{profile.username}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="inline-flex items-center rounded-xl bg-gradient-to-r from-[#00f0ff] to-cyan-400 px-5 py-2.5 text-[15px] font-bold text-[#0a0e17] shadow-[0_0_22px_rgba(0,240,255,0.3)] transition-all hover:brightness-110 whitespace-nowrap shrink-0"
              >
                {lang === 'so' ? 'Bilow Hadda' : 'Get Started'}
              </button>
            )}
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
          <div className="w-full max-w-xl rounded-2xl border border-[#00f0ff]/30 bg-[#0f1626] p-5 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
              <Search className="h-4 w-4 text-[#00f0ff] shrink-0" aria-hidden="true" />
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
                  className="w-full rounded-xl border border-transparent px-3.5 py-2.5 text-left hover:border-[#00f0ff]/35 hover:bg-[#00f0ff]/10 transition-colors"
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
