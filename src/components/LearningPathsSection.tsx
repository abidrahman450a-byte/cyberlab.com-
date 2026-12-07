import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  Shield,
  ShieldCheck,
  Sword,
} from 'lucide-react';
import { LEARNING_PATHS } from '../data/learningPaths';
import { ROOM_LESSONS } from '../data/roomLessons';
import { LAB_MODULES } from '../data/simulationData';
import { LabId, Language, LearningPathTrack, ProgressState } from '../types/cyber';

interface LearningPathsSectionProps {
  lang: Language;
  progress: ProgressState;
  onSelectLab: (lab: LabId) => void;
}

export const LearningPathsSection: React.FC<LearningPathsSectionProps> = ({
  lang,
  progress,
  onSelectLab,
}) => {
  const [selectedPathId, setSelectedPathId] = useState<string>(LEARNING_PATHS[0].id);

  const calcTrackProgress = (track: LearningPathTrack) => {
    const totalTasks = track.roomIds.reduce(
      (sum, rId) => sum + (ROOM_LESSONS[rId]?.length ?? 4),
      0
    );
    const doneTasks = track.roomIds.reduce(
      (sum, rId) =>
        sum +
        progress.completedTasks.filter((tId) => tId.startsWith(`${rId}-task-`))
          .length,
      0
    );
    const flagsCleared = track.roomIds.filter((rId) =>
      progress.submittedFlags.includes(rId)
    ).length;

    const totalUnits = totalTasks + track.roomIds.length;
    const doneUnits = doneTasks + flagsCleared;
    return {
      pct: totalUnits > 0 ? Math.min(100, Math.round((doneUnits / totalUnits) * 100)) : 0,
      flagsCleared,
      totalRooms: track.roomIds.length,
    };
  };

  const selectedTrack =
    LEARNING_PATHS.find((p) => p.id === selectedPathId) || LEARNING_PATHS[0];
  const selectedStats = calcTrackProgress(selectedTrack);

  const renderTrackIcon = (accent: LearningPathTrack['accentColor']) => {
    if (accent === 'red') {
      return <Sword className="h-5 w-5 text-[#ff2a5f]" aria-hidden="true" />;
    }
    if (accent === 'green') {
      return <ShieldCheck className="h-5 w-5 text-[#00ff66]" aria-hidden="true" />;
    }
    return <Shield className="h-5 w-5 text-[#00f0ff]" aria-hidden="true" />;
  };

  const getAccentClasses = (accent: LearningPathTrack['accentColor']) => {
    if (accent === 'red') {
      return {
        text: 'text-[#ff2a5f]',
        borderActive: 'border-[#ff2a5f]/70 shadow-[0_0_28px_rgba(255,42,95,0.16)]',
        bar: 'from-[#ff2a5f] to-amber-400',
      };
    }
    if (accent === 'green') {
      return {
        text: 'text-[#00ff66]',
        borderActive: 'border-[#00ff66]/70 shadow-[0_0_28px_rgba(0,255,102,0.14)]',
        bar: 'from-[#00ff66] to-emerald-400',
      };
    }
    return {
      text: 'text-[#00f0ff]',
      borderActive: 'border-[#00f0ff]/70 shadow-[0_0_28px_rgba(0,240,255,0.16)]',
      bar: 'from-[#00f0ff] to-cyan-400',
    };
  };

  return (
    <div className="w-full px-6 lg:px-12 py-12 space-y-12">
      {/* Section Header */}
      <section className="cyber-panel rounded-2xl p-8 lg:p-10 flex items-center justify-between gap-10">
        <div className="space-y-3 flex-1 min-w-0">
          <p className="text-sm font-mono tracking-wide text-[#00f0ff]">
            {lang === 'so'
              ? 'Jidadka Barashada ee Gaashaan · Career Roadmaps'
              : 'Gaashaan Learning Paths · Structured Career Roadmaps'}
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            {lang === 'so'
              ? 'Jidadka Barashada (Learning Paths)'
              : 'Dedicated Cybersecurity Learning Paths'}
          </h1>
          <p className="text-[16px] text-slate-300 leading-relaxed">
            {lang === 'so'
              ? 'Dooro waddo waxbarasho oo habaysan — laga bilaabo Bilowga Amniga (Pre-Security) ilaa Junior Penetration Tester iyo SOC Level 1 Analyst — oo leh khariidad tallaabo-tallaabo ah, waqtiga lagu dhammeeyo, iyo heerka adkaanta.'
              : 'Follow structured, step-by-step security roadmaps tailored to your goal—from Pre-Security fundamentals to Junior Penetration Testing and SOC Level 1 Defense—with clear difficulty tiers and estimated completion times.'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5 shrink-0">
          <div className="rounded-xl border border-slate-800 bg-[#070b13] px-5 py-4">
            <p className="text-xs font-mono uppercase text-slate-400">
              {lang === 'so' ? 'Jidadka' : 'Paths'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
              03
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#070b13] px-5 py-4">
            <p className="text-xs font-mono uppercase text-slate-400">
              {lang === 'so' ? 'Qolalka' : 'Hands-On Rooms'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#00f0ff]">
              06
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#070b13] px-5 py-4">
            <p className="text-xs font-mono uppercase text-slate-400">
              {lang === 'so' ? 'Calamada' : 'Flags'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#00ff66]">
              {progress.submittedFlags.length}/6
            </p>
          </div>
        </div>
      </section>

      {/* 3 Structured Learning Path Cards */}
      <section aria-label="Available Learning Paths" className="grid grid-cols-3 gap-7">
        {LEARNING_PATHS.map((track) => {
          const stats = calcTrackProgress(track);
          const isSelected = track.id === selectedTrack.id;
          const accent = getAccentClasses(track.accentColor);

          return (
            <div
              key={track.id}
              className={`cyber-panel rounded-2xl p-7 flex flex-col justify-between space-y-6 transition-all ${
                isSelected ? accent.borderActive : 'hover:border-[#00f0ff]/40'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-[#070b13]">
                    {renderTrackIcon(track.accentColor)}
                  </div>
                  <div className="text-right text-xs font-mono text-slate-400 tabular-nums">
                    <span>{track.code}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{track.estimatedTotalTime[lang]}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className={`text-xs font-mono font-semibold ${accent.text}`}>
                    {track.difficulty[lang]} · {track.roadmap.length}{' '}
                    {lang === 'so' ? 'Tallaabo' : 'Steps'}
                  </p>
                  <h2 className="text-xl font-bold text-white leading-snug">
                    {track.title[lang]}
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {track.summary[lang]}
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">
                      {lang === 'so' ? 'Horumarka Waddada' : 'Path Completion'}
                    </span>
                    <span className="font-bold text-white tabular-nums">
                      {stats.pct}% ({stats.flagsCleared}/{stats.totalRooms}{' '}
                      {lang === 'so' ? 'Qol' : 'Rooms'})
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${accent.bar} transition-all duration-300`}
                      style={{ width: `${Math.max(4, stats.pct)}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPathId(track.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#00f0ff] text-[#0a0e17]'
                      : 'border border-[#00f0ff]/35 bg-[#070b13] text-white hover:border-[#00f0ff] hover:text-[#00f0ff]'
                  }`}
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isSelected
                      ? lang === 'so'
                        ? 'Khariidadan Waa La Furay'
                        : 'Viewing Full Roadmap'
                      : lang === 'so'
                        ? 'Eeg Khariidadda Tallaabo-tallaabo'
                        : 'View Step-by-Step Roadmap'}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Selected Track: Detailed Step-by-Step Roadmap */}
      <section
        aria-label={selectedTrack.title[lang]}
        className="w-full rounded-2xl border border-[#e2e8f0] bg-[#ffffff] text-[#1e293b] p-8 lg:p-10 shadow-sm space-y-8"
      >
        <div className="flex items-start justify-between gap-8 border-b border-[#e2e8f0] pb-6">
          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-semibold text-[#475569]">
              <span className="text-[#0284c7]">{selectedTrack.code}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedTrack.difficulty[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {selectedTrack.estimatedTotalTime[lang]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                {selectedTrack.roadmap.length}{' '}
                {lang === 'so' ? 'Marxaladood' : 'Roadmap Milestones'}
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#1e293b]">
              {selectedTrack.title[lang]}
            </h2>
            <p className="text-[16px] text-[#334155] leading-relaxed">
              {selectedTrack.roleOutcome[lang]}
            </p>
          </div>

          <div className="rounded-xl border border-[#e2e8f0] bg-[#ffffff] px-6 py-4 text-right shrink-0">
            <p className="text-xs font-mono uppercase text-[#64748b]">
              {lang === 'so' ? 'Horumarkaaga' : 'Your Progress'}
            </p>
            <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-[#16a34a]">
              {selectedStats.pct}%
            </p>
          </div>
        </div>

        {/* Sequential Step-by-Step Roadmap Grid */}
        <div className="space-y-4">
          {selectedTrack.roadmap.map((step) => {
            const roomMeta = LAB_MODULES.find((m) => m.id === step.targetRoomId);
            const roomCleared = progress.submittedFlags.includes(step.targetRoomId);
            const doneTasksInRoom = progress.completedTasks.filter((tId) =>
              tId.startsWith(`${step.targetRoomId}-task-`)
            ).length;
            const totalTasksInRoom = ROOM_LESSONS[step.targetRoomId]?.length ?? 4;

            return (
              <div
                key={step.stepNumber}
                className="rounded-xl border border-[#e2e8f0] bg-[#ffffff] p-6 flex items-center justify-between gap-8"
              >
                <div className="flex items-start gap-5 min-w-0 flex-1">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg border font-mono text-base font-bold tabular-nums shrink-0 ${
                      roomCleared
                        ? 'border-[#16a34a] bg-[#16a34a] text-white'
                        : 'border-[#e2e8f0] bg-[#ffffff] text-[#0284c7]'
                    }`}
                  >
                    {roomCleared ? (
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      `0${step.stepNumber}`
                    )}
                  </div>

                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#475569]">
                      <span className="font-bold text-[#0284c7]">
                        {lang === 'so'
                          ? `Tallaabada ${step.stepNumber}`
                          : `Step ${step.stepNumber}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{step.estimatedTime[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {roomMeta?.index}. {roomMeta?.title[lang]} ({doneTasksInRoom}/
                        {totalTasksInRoom} {lang === 'so' ? 'Tasks' : 'Tasks'})
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#1e293b]">
                      {step.title[lang]}
                    </h3>
                    <p className="text-[15px] text-[#334155] leading-relaxed">
                      {step.description[lang]}
                    </p>
                    <p className="text-xs font-mono text-[#475569]">
                      {step.skillsCovered.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span
                    className={`text-xs font-mono font-bold ${
                      roomCleared
                        ? 'text-[#16a34a]'
                        : doneTasksInRoom > 0
                          ? 'text-amber-600'
                          : 'text-[#64748b]'
                    }`}
                  >
                    {roomCleared
                      ? lang === 'so'
                        ? 'La Dhammeeyay'
                        : 'Completed'
                      : doneTasksInRoom > 0
                        ? lang === 'so'
                          ? 'Socda'
                          : 'In Progress'
                        : lang === 'so'
                          ? 'Diyaar'
                          : 'Ready'}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectLab(step.targetRoomId)}
                    className="inline-flex items-center gap-2 rounded-md border-2 border-[#88cc14] bg-[#88cc14] px-5 py-2.5 text-sm font-bold text-[#0f172a] hover:brightness-95 transition-all whitespace-nowrap shrink-0"
                  >
                    <span>
                      {roomCleared
                        ? lang === 'so'
                          ? 'Dib u Eeg Qolka'
                          : 'Review Room'
                        : lang === 'so'
                          ? 'Bilow Qolka'
                          : 'Start Room'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
