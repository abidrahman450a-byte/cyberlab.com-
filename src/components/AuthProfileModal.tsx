import React, { useState } from 'react';
import {
  Cpu,
  Globe,
  Lock,
  LogOut,
  Radar,
  Shield,
  Terminal,
  UserCheck,
  X,
} from 'lucide-react';
import { AvatarId, Language, UserProfile } from '../types/cyber';

interface AuthProfileModalProps {
  isOpen: boolean;
  lang: Language;
  currentProfile: UserProfile | null;
  onClose: () => void;
  onSaveProfile: (profile: UserProfile) => void;
  onSignOut: () => void;
}

export const AVATAR_OPTIONS: { id: AvatarId; label: string; icon: React.ReactNode }[] = [
  { id: 'shield', label: 'Guardian', icon: <Shield className="h-5 w-5" aria-hidden="true" /> },
  { id: 'terminal', label: 'Operator', icon: <Terminal className="h-5 w-5" aria-hidden="true" /> },
  { id: 'radar', label: 'Hunter', icon: <Radar className="h-5 w-5" aria-hidden="true" /> },
  { id: 'lock', label: 'Cryptographer', icon: <Lock className="h-5 w-5" aria-hidden="true" /> },
  { id: 'cpu', label: 'Exploit Dev', icon: <Cpu className="h-5 w-5" aria-hidden="true" /> },
  { id: 'globe', label: 'SOC Analyst', icon: <Globe className="h-5 w-5" aria-hidden="true" /> },
];

export function renderAvatarIcon(avatarId: AvatarId, className = 'h-4 w-4') {
  switch (avatarId) {
    case 'terminal':
      return <Terminal className={className} aria-hidden="true" />;
    case 'radar':
      return <Radar className={className} aria-hidden="true" />;
    case 'lock':
      return <Lock className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    default:
      return <Shield className={className} aria-hidden="true" />;
  }
}

export const AuthProfileModal: React.FC<AuthProfileModalProps> = ({
  isOpen,
  lang,
  currentProfile,
  onClose,
  onSaveProfile,
  onSignOut,
}) => {
  const [username, setUsername] = useState(currentProfile?.username || '');
  const [email, setEmail] = useState(currentProfile?.email || '');
  const [avatarId, setAvatarId] = useState<AvatarId>(currentProfile?.avatarId || 'terminal');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = username.trim();
    const cleanEmail = email.trim();
    if (cleanName.length < 2) {
      setError(
        lang === 'so'
          ? 'Fadlan geli magac isticmaale oo ugu yaraan 2 xaraf ah.'
          : 'Please enter a username with at least 2 characters.'
      );
      return;
    }
    if (!cleanEmail.includes('@')) {
      setError(
        lang === 'so'
          ? 'Fadlan geli cinwaan iimeel oo sax ah.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    onSaveProfile({
      username: cleanName,
      email: cleanEmail,
      avatarId,
      joinedAt: currentProfile?.joinedAt || new Date().toISOString().slice(0, 10),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'so' ? 'Profile-kaaga Gaashaan' : 'Gaashaan Operator Profile'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#00f0ff]/35 bg-[#0f1626] p-6 shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#00f0ff]">
              {lang === 'so' ? 'Xisaabta Tababarka' : 'Operator Account'}
            </p>
            <h2 className="mt-1 text-xl font-bold text-white">
              {currentProfile
                ? lang === 'so'
                  ? 'Cusbooneysii Profile-kaaga'
                  : 'Update Operator Profile'
                : lang === 'so'
                  ? 'Bilow Bilaash · Samee Profile'
                  : 'Start Learning Free · Create Profile'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile dialog"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-300">
              {lang === 'so' ? 'Magaca Isticmaalaha (Username)' : 'Username'}
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError(null);
              }}
              placeholder="e.g. Axmed_Cyber"
              className="w-full rounded-xl border border-[#00f0ff]/30 bg-[#070b13] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00f0ff] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-300">
              {lang === 'so' ? 'Cinwaanka Iimeelka (Email)' : 'Email Address'}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
              }}
              placeholder="operator@domain.com"
              className="w-full rounded-xl border border-[#00f0ff]/30 bg-[#070b13] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00f0ff] focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-300">
              {lang === 'so' ? 'Dooro Astaantaada (Avatar)' : 'Select Avatar Badge'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {AVATAR_OPTIONS.map((opt) => {
                const selected = avatarId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAvatarId(opt.id)}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border py-2.5 px-2 text-xs font-medium transition-colors ${
                      selected
                        ? 'border-[#00f0ff] bg-[#00f0ff]/15 text-[#00f0ff]'
                        : 'border-slate-800 bg-[#070b13] text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.icon}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-[#ff2a5f]/40 bg-[#ff2a5f]/10 px-3 py-2 text-xs text-rose-200">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between gap-3 pt-2">
            {currentProfile ? (
              <button
                type="button"
                onClick={() => {
                  onSignOut();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#070b13] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-[#ff2a5f]/60 hover:text-[#ff2a5f]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'so' ? 'Ka bax' : 'Sign Out'}</span>
              </button>
            ) : (
              <span className="text-xs text-slate-400">
                {lang === 'so'
                  ? 'Horumarkaagu wuu keydsanaanayaa.'
                  : 'Progress persists automatically.'}
              </span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00f0ff] to-cyan-400 px-5 py-2.5 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all"
            >
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <span>
                {currentProfile
                  ? lang === 'so'
                    ? 'Keydi Isbeddelka'
                    : 'Save Profile'
                  : lang === 'so'
                    ? 'Samee Profile'
                    : 'Create Profile'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
