import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, KeyRound, Lock, Play, ShieldCheck } from 'lucide-react';
import { CRYPTO_CRACK_TARGETS, CRYPTO_DICTIONARY } from '../data/simulationData';
import { LabId, Language } from '../types/cyber';
import { FlagSubmissionCard } from './FlagSubmissionCard';

interface CryptoLabProps {
  lang: Language;
  completedObjectives: string[];
  isSolved: boolean;
  hintUnlocked: boolean;
  compactLayout?: boolean;
  onCompleteObjective: (id: string) => void;
  onSubmitFlag: (labId: Exclude<LabId, 'home' | 'overview'>, xpReward: number) => void;
  onUnlockHint: (labId: Exclude<LabId, 'home' | 'overview'>, hintCost: number) => void;
}

const OBJECTIVES = [
  {
    id: 'crypto-crack-hash',
    so: 'Ku jebi ugu yaraan hal hash oo daciif ah adigoo adeegsanaya Dictionary Attack',
    en: 'Crack at least one weak unsalted hash using the Dictionary Attack runner',
  },
  {
    id: 'crypto-decode-c2',
    so: 'Fur (Decode) Base64, Hex, ama Caesar Cipher si aad u hesho calanka GAASHAAN{...}',
    en: 'Decode the Base64, Hex, or Caesar Cipher challenge to uncover the GAASHAAN{...} flag',
  },
  {
    id: 'crypto-aes-gcm',
    so: 'Ku sir (Encrypt) qoraal adigoo adeegsanaya WebCrypto AES-GCM 256-bit',
    en: 'Encrypt a plaintext message using live WebCrypto AES-GCM 256-bit',
  },
  {
    id: 'crypto-tls-steps',
    so: 'Dhameystir dhammaan 4-ta tallaabo ee TLS 1.3 Handshake Simulator',
    en: 'Step through all 4 stages of the TLS 1.3 Handshake Simulator',
  },
];

const TLS_STEPS = [
  {
    step: 1,
    actor: 'Client → Server',
    title: 'ClientHello (KeyShare + Cipher Suites)',
    detail:
      'Client sends supported TLS 1.3 cipher suites (TLS_AES_256_GCM_SHA384), random nonce, and an ephemeral ECDHE X25519 public key share in the very first packet (1-RTT).',
  },
  {
    step: 2,
    actor: 'Server → Client',
    title: 'ServerHello + ECDHE KeyShare',
    detail:
      'Server selects cipher suite and responds with its own ephemeral ECDHE public key. Both sides now derive the shared handshake traffic secret independently.',
  },
  {
    step: 3,
    actor: 'Server → Client (Encrypted)',
    title: 'EncryptedExtensions + Certificate + CertificateVerify',
    detail:
      'Already encrypted under the handshake key, the server proves domain identity using its X.509 certificate and signs the handshake transcript.',
  },
  {
    step: 4,
    actor: 'Client ↔ Server (Encrypted)',
    title: 'Finished + Application Data (AES-GCM)',
    detail:
      'Both parties verify transcript MACs and switch to forward-secret AEAD application keys. Passive eavesdroppers cannot decrypt traffic even with the long-term private key.',
  },
];

function decodeHexString(hexStr: string): string {
  const clean = hexStr.replace(/\s+/g, '').replace(/^0x/i, '');
  if (!clean || clean.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(clean)) {
    return 'Invalid Hex input.';
  }
  let out = '';
  for (let i = 0; i < clean.length; i += 2) {
    out += String.fromCharCode(parseInt(clean.slice(i, i + 2), 16));
  }
  return out;
}

function caesarDecode(text: string, shift: number): string {
  return text.replace(/[a-zA-Z]/g, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    const code = ((char.charCodeAt(0) - base - shift + 26) % 26) + base;
    return String.fromCharCode(code);
  });
}

export const CryptoLab: React.FC<CryptoLabProps> = ({
  lang,
  completedObjectives,
  isSolved,
  hintUnlocked,
  compactLayout = false,
  onCompleteObjective,
  onSubmitFlag,
  onUnlockHint,
}) => {
  const [tab, setTab] = useState<'ciphers' | 'hashing' | 'tls'>('ciphers');

  // Workbench: Base64, Hex, Caesar Cipher, AES-GCM
  const [encodedInput, setEncodedInput] = useState('R0FBU0hBQU57Y3I3cHQwX2M0M3M0cl9oM3hfYnIzNGt9');
  const [decodedOutput, setDecodedOutput] = useState('');

  const [hexInput, setHexInput] = useState(
    '474141534841414e7b6372377074305f6334337334725f6833785f627233346b7d'
  );
  const [hexOutput, setHexOutput] = useState('');

  const [caesarInput, setCaesarInput] = useState('JDDVKDDQ{fu7sw0_f43v4u_k3a_eu34n}');
  const [caesarShift, setCaesarShift] = useState<number>(3);

  const [aesPlaintext, setAesPlaintext] = useState('Vault backup key: 9912-AF09');
  const [aesCipherResult, setAesCipherResult] = useState<{
    ivHex: string;
    cipherHex: string;
  } | null>(null);

  // Hash Cracking & Entropy
  const [crackedIds, setCrackedIds] = useState<string[]>([]);
  const [passwordTest, setPasswordTest] = useState('Gaashaan@2026!');

  // TLS 1.3 Stepper
  const [tlsStep, setTlsStep] = useState<number>(1);

  const caesarResult = useMemo(
    () => caesarDecode(caesarInput, caesarShift),
    [caesarInput, caesarShift]
  );

  const runDictionaryAttack = (targetId: string) => {
    const target = CRYPTO_CRACK_TARGETS.find((t) => t.id === targetId);
    if (!target) return;
    if (CRYPTO_DICTIONARY.includes(target.plaintext)) {
      setCrackedIds((prev) => (prev.includes(targetId) ? prev : [...prev, targetId]));
      onCompleteObjective('crypto-crack-hash');
    }
  };

  const passwordMetrics = useMemo(() => {
    let charset = 0;
    if (/[a-z]/.test(passwordTest)) charset += 26;
    if (/[A-Z]/.test(passwordTest)) charset += 26;
    if (/[0-9]/.test(passwordTest)) charset += 10;
    if (/[^a-zA-Z0-9]/.test(passwordTest)) charset += 32;
    const entropy = passwordTest.length
      ? Math.round(passwordTest.length * Math.log2(Math.max(charset, 1)))
      : 0;
    const rating =
      entropy >= 75
        ? { label: 'STRONG', color: 'text-[#00ff66]' }
        : entropy >= 50
          ? { label: 'MODERATE', color: 'text-amber-400' }
          : { label: 'WEAK', color: 'text-[#ff2a5f]' };
    return { entropy, rating };
  }, [passwordTest]);

  const handleDecodeBase64 = () => {
    try {
      const result = atob(encodedInput.trim());
      setDecodedOutput(result);
      if (result.includes('GAASHAAN{')) {
        onCompleteObjective('crypto-decode-c2');
      }
    } catch {
      setDecodedOutput('Invalid Base64 string.');
    }
  };

  const handleDecodeHex = () => {
    const result = decodeHexString(hexInput);
    setHexOutput(result);
    if (result.includes('GAASHAAN{')) {
      onCompleteObjective('crypto-decode-c2');
    }
  };

  const handleCaesarCheck = (shiftVal: number) => {
    setCaesarShift(shiftVal);
    const out = caesarDecode(caesarInput, shiftVal);
    if (out.includes('GAASHAAN{')) {
      onCompleteObjective('crypto-decode-c2');
    }
  };

  const handleAesEncrypt = async () => {
    try {
      const enc = new TextEncoder();
      const key = await window.crypto.subtle.generateKey(
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt']
      );
      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      const encrypted = await window.crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        key,
        enc.encode(aesPlaintext)
      );
      const toHex = (buf: Uint8Array) =>
        Array.from(buf)
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      setAesCipherResult({
        ivHex: toHex(iv),
        cipherHex: toHex(new Uint8Array(encrypted)),
      });
      onCompleteObjective('crypto-aes-gcm');
    } catch {
      setAesCipherResult({ ivHex: 'error', cipherHex: 'WebCrypto unavailable' });
    }
  };

  const handleTlsStep = (next: number) => {
    setTlsStep(next);
    if (next === 4) {
      onCompleteObjective('crypto-tls-steps');
    }
  };

  return (
    <div className="space-y-5">
      <div className="cyber-panel rounded-2xl px-5 py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#00f0ff]">
            {lang === 'so' ? 'Qaybta 05 · Sirta & Cryptography' : 'Lab Environment · Cryptography & TLS'}
          </p>
          <h2 className="mt-0.5 text-lg font-bold text-white">
            {lang === 'so'
              ? 'Miiska Shaqada Sirta: Base64, Hex, Caesar, Hash Cracking & TLS 1.3'
              : 'Cryptography Workbench: Base64, Hex, Caesar Cipher & Hash Cracking'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#00f0ff]/20 bg-[#070b13] p-1">
          {(
            [
              { id: 'ciphers', label: lang === 'so' ? 'Base64, Hex & Caesar' : 'Base64, Hex & Caesar' },
              { id: 'hashing', label: lang === 'so' ? 'Jebinta Hash-yada' : 'Hash Cracker & Entropy' },
              { id: 'tls', label: 'TLS 1.3 Handshake' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                tab === item.id
                  ? 'bg-[#00f0ff] text-[#0a0e17] font-bold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={
          compactLayout
            ? 'grid grid-cols-1 gap-5'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
        }
      >
        <div className={compactLayout ? 'space-y-5' : 'lg:col-span-8 space-y-6'}>
          {tab === 'ciphers' && (
            <div className="space-y-6">
              {/* Base64 Decoder */}
              <div className="cyber-panel rounded-2xl p-6 space-y-4">
                <h2 className="text-lg font-semibold text-white">
                  {lang === 'so'
                    ? '01. Furaha Base64 (Base64 Decoder)'
                    : '01. Base64 Decoder'}
                </h2>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={encodedInput}
                    onChange={(e) => setEncodedInput(e.target.value)}
                    aria-label="Encoded Base64 input"
                    className="flex-1 rounded-xl border border-[#00f0ff]/30 bg-[#070b13] px-4 py-2.5 font-mono text-sm text-[#00ff66] focus:border-[#00f0ff] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleDecodeBase64}
                    className="rounded-xl bg-[#00f0ff] px-4 py-2.5 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                  >
                    {lang === 'so' ? 'Fur Base64' : 'Decode Base64'}
                  </button>
                </div>
                {decodedOutput && (
                  <div className="rounded-xl border border-[#00ff66]/40 bg-[#000000] p-4 font-mono text-sm text-[#00ff66] break-all">
                    Decoded Output: {decodedOutput}
                  </div>
                )}
              </div>

              {/* Hex Decoder */}
              <div className="cyber-panel rounded-2xl p-6 space-y-4">
                <h2 className="text-lg font-semibold text-white">
                  {lang === 'so'
                    ? '02. Furaha Hexadecimal (Hex → ASCII)'
                    : '02. Hexadecimal to ASCII Decoder'}
                </h2>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={hexInput}
                    onChange={(e) => setHexInput(e.target.value)}
                    aria-label="Hex input"
                    className="flex-1 rounded-xl border border-[#00f0ff]/30 bg-[#070b13] px-4 py-2.5 font-mono text-sm text-[#00ff66] focus:border-[#00f0ff] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleDecodeHex}
                    className="rounded-xl bg-[#00f0ff] px-4 py-2.5 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                  >
                    {lang === 'so' ? 'Fur Hex' : 'Decode Hex'}
                  </button>
                </div>
                {hexOutput && (
                  <div className="rounded-xl border border-[#00ff66]/40 bg-[#000000] p-4 font-mono text-sm text-[#00ff66] break-all">
                    ASCII Result: {hexOutput}
                  </div>
                )}
              </div>

              {/* Caesar Cipher Breaker */}
              <div className="cyber-panel rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold text-white">
                    {lang === 'so'
                      ? '03. Furaha Caesar Cipher (Shift Slider)'
                      : '03. Interactive Caesar Cipher Decoder'}
                  </h2>
                  <span className="font-mono text-sm font-bold text-[#00f0ff]">
                    Shift: -{caesarShift}
                  </span>
                </div>
                <input
                  type="text"
                  value={caesarInput}
                  onChange={(e) => setCaesarInput(e.target.value)}
                  aria-label="Caesar ciphertext"
                  className="w-full rounded-xl border border-[#00f0ff]/30 bg-[#070b13] px-4 py-2.5 font-mono text-sm text-amber-300 focus:border-[#00f0ff] focus:outline-none"
                />
                <div className="space-y-2">
                  <label className="flex items-center justify-between text-xs text-slate-300">
                    <span>{lang === 'so' ? 'Wareeji Shift (0 - 25):' : 'Rotation Shift (0 - 25):'}</span>
                    <span className="font-mono text-[#00f0ff]">{caesarShift}</span>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={25}
                    value={caesarShift}
                    onChange={(e) => handleCaesarCheck(Number(e.target.value))}
                    className="w-full accent-[#00f0ff]"
                  />
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#000000] p-4 font-mono text-sm text-[#00ff66] break-all">
                  Plaintext Preview: {caesarResult}
                </div>
              </div>

              {/* WebCrypto AES-GCM */}
              <div className="cyber-panel rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#00f0ff]" aria-hidden="true" />
                  <h2 className="text-lg font-semibold text-white">
                    {lang === 'so'
                      ? '04. Sirta Casriga ah: AES-256-GCM (WebCrypto)'
                      : '04. Authenticated Encryption: AES-256-GCM (Live WebCrypto)'}
                  </h2>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={aesPlaintext}
                    onChange={(e) => setAesPlaintext(e.target.value)}
                    aria-label="Plaintext to encrypt"
                    className="flex-1 rounded-xl border border-[#00f0ff]/30 bg-[#070b13] px-4 py-2.5 font-mono text-sm text-[#00ff66] focus:border-[#00f0ff] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAesEncrypt}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#00ff66] px-4 py-2.5 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                  >
                    <KeyRound className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'so' ? 'Ku sir AES-GCM' : 'Encrypt AES-GCM'}</span>
                  </button>
                </div>
                {aesCipherResult && (
                  <div className="rounded-xl border border-slate-800 bg-[#000000] p-4 font-mono text-xs sm:text-sm space-y-2">
                    <p className="text-slate-300">
                      96-bit Random IV: <span className="text-[#00f0ff]">{aesCipherResult.ivHex}</span>
                    </p>
                    <p className="text-slate-300 break-all">
                      Ciphertext + Auth Tag: <span className="text-[#00ff66]">{aesCipherResult.cipherHex}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'hashing' && (
            <div className="space-y-6">
              <div className="cyber-panel rounded-2xl p-6 space-y-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {lang === 'so'
                      ? 'Hash-yada Daciifka ah ee La Helay (Dictionary Attack)'
                      : 'Weak Password Hash Cracker (Dictionary Attack)'}
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">
                    {lang === 'so'
                      ? 'Hash-yada aan lahayn Salt (MD5/SHA-1) si degdeg ah ayaa loogu jebin karaa liis ereyo ah.'
                      : 'Unsalted fast hashes (MD5/SHA-1/SHA-256) fall instantly to wordlist attacks. Always use salted Argon2id or bcrypt.'}
                  </p>
                </div>

                <div className="space-y-3">
                  {CRYPTO_CRACK_TARGETS.map((item) => {
                    const cracked = crackedIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-slate-800 bg-[#070b13] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 text-sm">
                            <span className="font-semibold text-white">{item.user}</span>
                            <span className="text-slate-500">·</span>
                            <span className="font-mono text-amber-300">{item.algo}</span>
                          </div>
                          <p className="font-mono text-xs sm:text-sm text-[#00f0ff]/85 break-all">
                            {item.hash}
                          </p>
                          {cracked && (
                            <p className="font-mono text-sm text-[#00ff66]">
                              CRACKED: &quot;{item.plaintext}&quot; ({item.crackTime})
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => runDictionaryAttack(item.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#00ff66] px-4 py-2 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                        >
                          <Play className="h-4 w-4" aria-hidden="true" />
                          <span>{cracked ? 'Cracked' : lang === 'so' ? 'Jebi Hash' : 'Crack Hash'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="cyber-panel rounded-2xl p-6 space-y-4">
                <h2 className="text-lg font-semibold text-white">
                  {lang === 'so'
                    ? 'Qiyaasaha Awoodda Password-ka (Entropy)'
                    : 'Password Entropy & KDF Resistance Estimator'}
                </h2>
                <input
                  type="text"
                  value={passwordTest}
                  onChange={(e) => setPasswordTest(e.target.value)}
                  aria-label="Test password entropy"
                  className="w-full rounded-xl border border-[#00f0ff]/30 bg-[#070b13] px-4 py-3 font-mono text-base text-[#00ff66] focus:border-[#00f0ff] focus:outline-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="rounded-xl border border-slate-800 bg-[#070b13] p-4">
                    <span className="text-slate-400 block">Entropy Bits</span>
                    <span className="mt-1 block font-mono text-xl font-bold tabular-nums text-white">
                      {passwordMetrics.entropy} bits
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#070b13] p-4">
                    <span className="text-slate-400 block">Strength</span>
                    <span className={`mt-1 block font-mono text-xl font-bold ${passwordMetrics.rating.color}`}>
                      {passwordMetrics.rating.label}
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#070b13] p-4">
                    <span className="text-slate-400 block">Recommended KDF</span>
                    <span className="mt-1 block font-mono text-base font-semibold text-[#00f0ff]">
                      Argon2id (64MB, t=3)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'tls' && (
            <div className="cyber-panel rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">
                  {lang === 'so'
                    ? 'Socodka Tallaabooyinka TLS 1.3 (1-RTT Handshake)'
                    : 'Interactive TLS 1.3 1-RTT Handshake Stepper'}
                </h2>
                <span className="font-mono text-sm text-[#00f0ff]">
                  Step {tlsStep} / 4
                </span>
              </div>

              <div className="space-y-3">
                {TLS_STEPS.map((s) => {
                  const active = s.step === tlsStep;
                  const unlocked = s.step <= tlsStep;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => handleTlsStep(s.step)}
                      className={`w-full text-left rounded-xl border p-4 transition-colors ${
                        active
                          ? 'border-[#00f0ff] bg-[#00f0ff]/10'
                          : unlocked
                            ? 'border-[#00ff66]/40 bg-[#070b13]'
                            : 'border-slate-800 bg-[#070b13] opacity-70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-sm font-mono">
                        <span className="text-[#00f0ff] font-semibold">
                          0{s.step}. {s.actor}
                        </span>
                        {unlocked && (
                          <ShieldCheck className="h-4 w-4 text-[#00ff66]" aria-hidden="true" />
                        )}
                      </div>
                      <p className="mt-1 text-base font-semibold text-white">{s.title}</p>
                      {active && (
                        <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                          {s.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleTlsStep(tlsStep < 4 ? tlsStep + 1 : 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#00f0ff] px-4 py-2.5 text-sm font-bold text-[#0a0e17] hover:brightness-110 transition-all"
                >
                  <span>
                    {tlsStep < 4
                      ? lang === 'so'
                        ? 'Tallaabada Xigta'
                        : 'Next Handshake Step'
                      : lang === 'so'
                        ? 'Ku celi bilowga'
                        : 'Restart Handshake'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Flag Submission + Objectives */}
        <div className={compactLayout ? 'space-y-5' : 'lg:col-span-4 space-y-6'}>
          <FlagSubmissionCard
            labId="crypto"
            lang={lang}
            isSolved={isSolved}
            hintUnlocked={hintUnlocked}
            onSubmitFlag={onSubmitFlag}
            onUnlockHint={onUnlockHint}
          />

          <div className="cyber-panel rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">
                {lang === 'so' ? 'Hadafyada Layliga' : 'Lab Objectives'}
              </h2>
              <span className="text-sm font-mono tabular-nums text-[#00f0ff]">
                {completedObjectives.filter((id) => id.startsWith('crypto-')).length} /{' '}
                {OBJECTIVES.length}
              </span>
            </div>
            <ul className="space-y-3">
              {OBJECTIVES.map((obj) => {
                const done = completedObjectives.includes(obj.id);
                return (
                  <li
                    key={obj.id}
                    className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                      done ? 'text-[#00ff66]' : 'text-slate-200'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 mt-1 ${
                        done ? 'text-[#00ff66]' : 'text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{obj[lang]}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
