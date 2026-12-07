import React, { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  FileWarning,
  Inbox,
  Link2,
  MailCheck,
  ShieldAlert,
} from 'lucide-react';
import { EMAIL_SAMPLES, LAB_FLAG_CONFIGS } from '../data/simulationData';
import { LabId, Language } from '../types/cyber';
import { FlagSubmissionCard } from './FlagSubmissionCard';

interface PhishingForensicsLabProps {
  lang: Language;
  completedObjectives: string[];
  isSolved: boolean;
  hintUnlocked: boolean;
  compactLayout?: boolean;
  onCompleteObjective: (id: string) => void;
  onSubmitFlag: (labId: Exclude<LabId, 'home' | 'overview'>, xpReward: number) => void;
  onUnlockHint: (labId: Exclude<LabId, 'home' | 'overview'>, hintCost: number) => void;
}

export const PhishingForensicsLab: React.FC<PhishingForensicsLabProps> = ({
  lang,
  completedObjectives,
  isSolved,
  hintUnlocked,
  compactLayout = false,
  onCompleteObjective,
  onSubmitFlag,
  onUnlockHint,
}) => {
  const [selectedId, setSelectedId] = useState<string>(EMAIL_SAMPLES[0].id);
  const [viewMode, setViewMode] = useState<'rendered' | 'headers'>('rendered');
  const [verdicts, setVerdicts] = useState<Record<string, 'quarantine' | 'release'>>({});
  const [hoveredUrl, setHoveredUrl] = useState<string | null>(null);

  const selectedEmail =
    EMAIL_SAMPLES.find((e) => e.id === selectedId) || EMAIL_SAMPLES[0];

  const userVerdict = verdicts[selectedEmail.id];
  const isCorrect = userVerdict === selectedEmail.correctAction;

  const solvedMailCount = completedObjectives.filter((id) =>
    id.startsWith('mail-')
  ).length;
  const allEmailsClassified = solvedMailCount >= EMAIL_SAMPLES.length;

  const handleVerdict = (action: 'quarantine' | 'release') => {
    setVerdicts((prev) => ({ ...prev, [selectedEmail.id]: action }));
    if (action === selectedEmail.correctAction) {
      onCompleteObjective(selectedEmail.id);
    }
  };

  return (
    <div className="space-y-5">
      <div className="cyber-panel rounded-2xl px-5 py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#00f0ff]">
            {lang === 'so' ? 'Qaybta 04 · Baarista Iimeelada' : 'Lab Environment · Email Forensics'}
          </p>
          <h2 className="mt-0.5 text-lg font-bold text-white">
            {lang === 'so'
              ? 'Sandbox-ka Inbox-ka: Phishing vs. Safe & Madaxa SMTP'
              : 'Interactive Email Inbox Simulator & URL/Header Triage'}
          </h2>
        </div>
        <div className="text-sm font-mono tabular-nums text-slate-300">
          {lang === 'so' ? 'La saxay:' : 'Classified:'}{' '}
          <span className="text-[#00ff66] font-bold">
            {solvedMailCount} / {EMAIL_SAMPLES.length}
          </span>
        </div>
      </div>

      {/* Unlocked Lab Flag Banner once 5/5 Emails are classified */}
      {allEmailsClassified && (
        <div className="rounded-2xl border border-[#00ff66]/50 bg-[#081c14] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm text-[#00ff66]">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'so'
                ? 'Dhammaan 5-ta iimeel si sax ah ayaad u kala saartay! Calankaaga Forensic:'
                : 'All 5 inbox messages classified accurately! Forensic Lab Flag unlocked:'}
            </span>
          </div>
          <code className="rounded-lg border border-[#00ff66]/40 bg-[#000000] px-3 py-1.5 font-mono text-sm font-bold text-[#00ff66]">
            {LAB_FLAG_CONFIGS.phishing.flag}
          </code>
        </div>
      )}

      <div
        className={
          compactLayout
            ? 'grid grid-cols-1 gap-5'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
        }
      >
        {/* Left Column: Inbox Queue + Flag Submission Card */}
        <div className={compactLayout ? 'space-y-5' : 'lg:col-span-4 space-y-5'}>
          <div className="cyber-panel rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 border-b border-slate-800 bg-[#070b13] px-4 py-3 text-sm font-semibold text-white">
              <Inbox className="h-4 w-4 text-[#00f0ff]" aria-hidden="true" />
              <span>
                {lang === 'so'
                  ? 'Sanduuqa Iimeelada Shirkadda (5)'
                  : 'Corporate Mail Gateway Inbox (5)'}
              </span>
            </div>
            <div className="divide-y divide-slate-800/70">
              {EMAIL_SAMPLES.map((mail) => {
                const active = mail.id === selectedEmail.id;
                const verdict = verdicts[mail.id];
                const correct = verdict === mail.correctAction;
                return (
                  <button
                    key={mail.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(mail.id);
                      setHoveredUrl(null);
                    }}
                    className={`w-full text-left px-4 py-4 transition-colors hover:bg-[#00f0ff]/5 ${
                      active ? 'bg-[#00f0ff]/10' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-semibold text-white truncate">
                        {mail.fromDisplay}
                      </span>
                      {verdict && (
                        <span
                          className={`font-mono text-xs font-bold shrink-0 ${
                            correct ? 'text-[#00ff66]' : 'text-[#ff2a5f]'
                          }`}
                        >
                          {correct
                            ? lang === 'so'
                              ? 'SAX'
                              : 'VERIFIED'
                            : lang === 'so'
                              ? 'KHALAD'
                              : 'INCORRECT'}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-200 line-clamp-1">
                      {mail.subject}
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-400 truncate">
                      {mail.fromAddress}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <FlagSubmissionCard
            labId="phishing"
            lang={lang}
            isSolved={isSolved}
            hintUnlocked={hintUnlocked}
            onSubmitFlag={onSubmitFlag}
            onUnlockHint={onUnlockHint}
          />
        </div>

        {/* Right Column: Email Client Workbench */}
        <div
          className={`${
            compactLayout ? '' : 'lg:col-span-8'
          } cyber-panel rounded-2xl overflow-hidden`}
        >
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#070b13] px-5 py-3">
            <div className="flex items-center gap-1 rounded-xl border border-[#00f0ff]/20 bg-[#0a0e17] p-1">
              <button
                type="button"
                onClick={() => setViewMode('rendered')}
                className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                  viewMode === 'rendered'
                    ? 'bg-[#00f0ff] text-[#0a0e17] font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {lang === 'so' ? 'Muuqaalka Fariinta' : 'Message Body'}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('headers')}
                className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                  viewMode === 'headers'
                    ? 'bg-[#00f0ff] text-[#0a0e17] font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {lang === 'so' ? 'Madaxa SMTP (Headers)' : 'SMTP Headers & Auth'}
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs sm:text-sm font-mono">
              <span
                className={
                  selectedEmail.spf === 'PASS' ? 'text-[#00ff66]' : 'text-[#ff2a5f]'
                }
              >
                SPF: {selectedEmail.spf}
              </span>
              <span
                className={
                  selectedEmail.dkim === 'PASS' ? 'text-[#00ff66]' : 'text-[#ff2a5f]'
                }
              >
                DKIM: {selectedEmail.dkim}
              </span>
              <span
                className={
                  selectedEmail.dmarc === 'PASS' ? 'text-[#00ff66]' : 'text-[#ff2a5f]'
                }
              >
                DMARC: {selectedEmail.dmarc}
              </span>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div className="space-y-1.5 border-b border-slate-800 pb-4">
              <h2 className="text-xl font-semibold text-white">
                {selectedEmail.subject}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-300 font-mono">
                <span>From: {selectedEmail.fromAddress}</span>
                <span
                  className={
                    selectedEmail.replyTo !== selectedEmail.fromAddress
                      ? 'text-[#ff2a5f]'
                      : ''
                  }
                >
                  Reply-To: {selectedEmail.replyTo}
                </span>
              </div>
            </div>

            {viewMode === 'rendered' ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-800 bg-[#070b13] p-5 space-y-4 text-[15px] text-slate-200 leading-relaxed">
                  {selectedEmail.bodyParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {/* Interactive Hover-to-Inspect Link */}
                  {selectedEmail.linkText && selectedEmail.actualUrl && (
                    <div className="pt-2 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredUrl(selectedEmail.actualUrl || null)}
                          onMouseLeave={() => setHoveredUrl(null)}
                          onFocus={() => setHoveredUrl(selectedEmail.actualUrl || null)}
                          onBlur={() => setHoveredUrl(null)}
                          onClick={() => setHoveredUrl(selectedEmail.actualUrl || null)}
                          className="inline-flex items-center gap-2 rounded-xl border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-4 py-2 text-sm font-semibold text-[#00f0ff] hover:bg-[#00f0ff]/20 transition-colors"
                        >
                          <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{selectedEmail.linkText}</span>
                        </button>
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                          <Eye className="h-3.5 w-3.5 text-[#00f0ff]" aria-hidden="true" />
                          {lang === 'so'
                            ? 'Dul istaag (Hover) ama guji link-ga si aad u aragto URL-ka dhabta ah'
                            : 'Hover or click link to inspect real destination URL'}
                        </span>
                      </div>

                      <div className="rounded-xl border border-slate-800 bg-[#000000] px-4 py-3 font-mono text-xs sm:text-sm">
                        <span className="text-slate-400">
                          {lang === 'so' ? 'URL Inspector Status Bar: ' : 'URL Inspector Status Bar: '}
                        </span>
                        {hoveredUrl ? (
                          <span
                            className={`break-all font-semibold ${
                              selectedEmail.isPhishing ? 'text-[#ff2a5f]' : 'text-[#00ff66]'
                            }`}
                          >
                            {hoveredUrl}
                          </span>
                        ) : (
                          <span className="text-slate-500">
                            {lang === 'so'
                              ? '[Dul istaag badhanka link-ga sare si loo muujiyo halka uu ku geynayo]'
                              : '[Hover over the link button above to inspect target URL]'}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedEmail.attachmentName && (
                    <div className="mt-4 rounded-xl border border-slate-800 bg-[#000000] p-4 space-y-1">
                      <div className="flex items-center gap-2 text-sm font-medium text-white">
                        <FileWarning
                          className={`h-4 w-4 ${
                            selectedEmail.attachmentRisk === 'clean_pdf'
                              ? 'text-[#00ff66]'
                              : 'text-[#ff2a5f]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>Attachment: {selectedEmail.attachmentName}</span>
                      </div>
                      <p className="font-mono text-xs text-slate-400 break-all">
                        SHA-256: {selectedEmail.attachmentSha256}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-800 bg-[#000000] p-5 font-mono text-xs sm:text-sm text-[#00ff66] space-y-2 leading-relaxed">
                <p>Date: {selectedEmail.date}</p>
                <p>
                  From: &quot;{selectedEmail.fromDisplay}&quot; &lt;{selectedEmail.fromAddress}&gt;
                </p>
                <p
                  className={
                    selectedEmail.replyTo !== selectedEmail.fromAddress
                      ? 'text-[#ff2a5f]'
                      : ''
                  }
                >
                  Reply-To: &lt;{selectedEmail.replyTo}&gt;
                </p>
                <p
                  className={
                    selectedEmail.returnPath !== selectedEmail.fromAddress
                      ? 'text-[#ff2a5f]'
                      : ''
                  }
                >
                  Return-Path: &lt;{selectedEmail.returnPath}&gt;
                </p>
                <p>
                  Authentication-Results: spf={selectedEmail.spf.toLowerCase()}; dkim=
                  {selectedEmail.dkim.toLowerCase()}; dmarc={selectedEmail.dmarc.toLowerCase()}
                </p>
                <div className="pt-2 border-t border-slate-800 space-y-1 text-slate-400">
                  {selectedEmail.receivedChain.map((hop, idx) => (
                    <p key={idx}>Received: {hop}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Classification Controls: Phishing vs Safe */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
              <p className="text-sm text-slate-300">
                {lang === 'so'
                  ? 'Kala saar iimeelkan ka dib markii aad baartay madaxa iyo URL-ka:'
                  : 'Classify this email after inspecting headers and hovered URL:'}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleVerdict('quarantine')}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-bold transition-all whitespace-nowrap shrink-0 ${
                    userVerdict === 'quarantine'
                      ? 'border-[#ff2a5f] bg-[#ff2a5f]/25 text-white'
                      : 'border-[#ff2a5f]/45 bg-[#ff2a5f]/10 text-[#ff2a5f] hover:bg-[#ff2a5f]/20'
                  }`}
                >
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'so' ? 'Phishing (Karantiil)' : 'Phishing'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleVerdict('release')}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-bold transition-all whitespace-nowrap shrink-0 ${
                    userVerdict === 'release'
                      ? 'border-[#00ff66] bg-[#00ff66]/25 text-white'
                      : 'border-[#00ff66]/45 bg-[#00ff66]/10 text-[#00ff66] hover:bg-[#00ff66]/20'
                  }`}
                >
                  <MailCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'so' ? 'Ammaan (Safe)' : 'Safe'}</span>
                </button>
              </div>
            </div>

            {userVerdict && (
              <div
                className={`rounded-xl border p-4 text-sm space-y-2 ${
                  isCorrect
                    ? 'border-[#00ff66]/45 bg-[#00ff66]/10 text-emerald-100'
                    : 'border-[#ff2a5f]/45 bg-[#ff2a5f]/10 text-rose-100'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isCorrect
                      ? lang === 'so'
                        ? 'Go’aan Sax ah!'
                        : 'Correct Classification!'
                      : lang === 'so'
                        ? 'Khalad — Dib u eeg madaxa SMTP iyo URL-ka'
                        : 'Incorrect — Review SMTP Headers and Hover URL'}
                  </span>
                </div>
                <p className="leading-relaxed">{selectedEmail.explanation[lang]}</p>
                {selectedEmail.iocs.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1 text-slate-200">
                    {selectedEmail.iocs.map((ioc, i) => (
                      <li key={i}>{ioc}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
