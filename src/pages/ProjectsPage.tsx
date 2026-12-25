import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  Cpu,
  Wrench,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectItem } from '../types';
import { WiringSchematic } from '../components/RoboticsDiagrams';
import { CodeBlock } from '../components/CodeBlock';
import { useProgress } from '../context/ProgressContext';

const LEVELS: ('All' | 'Beginner' | 'Intermediate' | 'Advanced')[] = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
];

function ProjectGraphic({ project }: { project: ProjectItem }) {
  const accentMap: Record<ProjectItem['diagramKey'], string> = {
    obstacle: 'from-violet-600 to-sky-500',
    line: 'from-pink-600 to-violet-700',
    bluetooth: 'from-sky-600 to-indigo-700',
    'bluetooth-pro': 'from-indigo-600 to-pink-600',
    arm: 'from-orange-500 to-violet-700',
    dustbin: 'from-emerald-600 to-sky-600',
    iot: 'from-violet-700 to-fuchsia-600',
    fire: 'from-orange-600 to-rose-600',
    autonomous: 'from-indigo-700 to-sky-600',
  };
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
    );
  }
  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${accentMap[project.diagramKey]} p-6 flex flex-col justify-between text-white`}
    >
      <Cpu className="w-9 h-9 text-white/80" />
      <div>
        <div className="text-xs text-white/80 mb-1">{project.level} Blueprint</div>
        <div className="font-display font-bold text-xl leading-tight">{project.title}</div>
      </div>
    </div>
  );
}

export function ProjectsPage({
  onSelectProject,
  onOpenBuildLab,
}: {
  onSelectProject: (id: string) => void;
  onOpenBuildLab: (id: string) => void;
}) {
  const { progress, toggleProjectSaved } = useProgress();
  const [filter, setFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');

  const filtered = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.level === filter)),
    [filter]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold text-orange-600 mb-1">Real-World Engineering Builds</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#1E1538]">
            Robot Projects
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Browse 9 complete robot blueprints across Beginner, Intermediate, and Advanced levels.
            Bookmark builds to track them on your Progress dashboard.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1.5 p-1.5 bg-violet-100/80 rounded-2xl">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilter(lvl)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === lvl
                  ? 'bg-white text-violet-800 shadow-sm'
                  : 'text-slate-600 hover:text-violet-800'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => {
          const saved = progress.savedProjects.includes(project.id);
          const done = progress.completedProjects.includes(project.id);
          return (
            <article
              key={project.id}
              className="forge-card forge-card-hover rounded-3xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-violet-50 overflow-hidden relative">
                <ProjectGraphic project={project} />
                <button
                  type="button"
                  aria-label={saved ? 'Remove bookmark' : 'Save project'}
                  onClick={() => toggleProjectSaved(project.id)}
                  className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md transition-colors cursor-pointer ${
                    saved
                      ? 'bg-pink-500 text-white shadow-md'
                      : 'bg-white/85 text-slate-700 hover:bg-white'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs text-slate-500 flex items-center gap-2 mb-2">
                  <span className="font-semibold text-violet-700">{project.level}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5" />
                    {project.estimatedTime}
                  </span>
                  {done && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Done
                      </span>
                    </>
                  )}
                </div>
                <h2 className="font-display font-bold text-xl text-[#1E1538]">{project.title}</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {project.shortDescription}
                </p>
                <div className="mt-3 text-xs text-slate-500 truncate">
                  Key parts: {project.components.slice(0, 3).map((c) => c.name).join(', ')}
                </div>
                <div className="mt-5 pt-4 border-t border-violet-100 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    View Project
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenBuildLab(project.id)}
                    className="px-4 py-2.5 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-900 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Build Lab
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectDetailPage({
  project,
  onBack,
  onOpenBuildLab,
  onOpenComponent,
}: {
  project: ProjectItem;
  onBack: () => void;
  onOpenBuildLab: (id: string) => void;
  onOpenComponent: (id: string) => void;
}) {
  const { progress, toggleProjectSaved, toggleProjectComplete } = useProgress();
  const saved = progress.savedProjects.includes(project.id);
  const done = progress.completedProjects.includes(project.id);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Robot Projects
      </button>

      <div className="forge-card rounded-3xl overflow-hidden">
        <div className="aspect-[16/8] max-h-[380px] bg-violet-50 overflow-hidden">
          <ProjectGraphic project={project} />
        </div>

        <div className="p-6 sm:p-9 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-violet-100">
            <div>
              <div className="text-xs text-slate-500 flex items-center gap-2 mb-2">
                <span className="font-semibold text-violet-700">{project.level}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.estimatedTime}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.components.length} components</span>
              </div>
              <h1 className="font-display font-bold text-3xl text-[#1E1538]">{project.title}</h1>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                {project.workingPrinciple}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleProjectSaved(project.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  saved ? 'bg-pink-100 text-pink-800' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Saved' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => onOpenBuildLab(project.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Wrench className="w-4 h-4" />
                Open 10-Step Build Lab
              </button>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-[#1E1538] mb-3">
              Required components
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.components.map((c, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#FAF8FF] border border-violet-100 flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#1E1538]">
                      {c.componentId ? (
                        <button
                          type="button"
                          onClick={() => onOpenComponent(c.componentId!)}
                          className="text-violet-700 hover:underline cursor-pointer text-left"
                        >
                          {c.name}
                        </button>
                      ) : (
                        c.name
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{c.role}</p>
                  </div>
                  <span className="text-xs font-semibold text-violet-700 tabular-nums shrink-0">
                    ×{c.qty}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-[#1E1538] mb-3">
              Circuit wiring schematic
            </h2>
            <WiringSchematic
              title={project.title}
              controllerLabel={project.id === 'iot-controlled-robot' ? 'ESP32 DevKit' : 'Arduino Uno'}
              pinMap={project.pinMap}
            />
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-[#1E1538] mb-2">
              Pin-matched Arduino program
            </h2>
            <p className="text-sm text-slate-600 mb-3">{project.codeSummary}</p>
            <CodeBlock code={project.arduinoCode} title={`${project.id}.ino`} />
          </div>

          <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-emerald-800 mb-1">Expected Outcome</div>
              <p className="text-sm text-emerald-950 leading-relaxed">{project.expectedBehavior}</p>
            </div>
            <button
              type="button"
              onClick={() => toggleProjectComplete(project.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap cursor-pointer shrink-0 ${
                done
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              {done ? 'Completed' : 'Mark Built'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
