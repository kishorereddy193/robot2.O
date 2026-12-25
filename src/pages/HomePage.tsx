import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Wrench,
  Code2,
  CheckCircle2,
  Compass,
  Layers,
  Award,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { ASSETS } from '../data/assets';
import { PROJECTS } from '../data/projects';
import { COMPONENTS } from '../data/components';
import { LESSONS } from '../data/lessons';
import { PageRoute } from '../types';
import { ComponentIllustration } from '../components/RoboticsDiagrams';
import { useProgress } from '../context/ProgressContext';

interface HomePageProps {
  onNavigate: (r: PageRoute) => void;
  onOpenProject: (id: string) => void;
  onOpenComponent: (id: string) => void;
  onOpenBuildLab: (id: string) => void;
  onOpenLessonLevel: (level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert') => void;
}

export function HomePage({
  onNavigate,
  onOpenProject,
  onOpenComponent,
  onOpenBuildLab,
  onOpenLessonLevel,
}: HomePageProps) {
  const { progress } = useProgress();
  const featuredProjects = PROJECTS.filter((p) => p.image).slice(0, 3);
  const popularComponents = [
    COMPONENTS.find((c) => c.id === 'arduino-uno')!,
    COMPONENTS.find((c) => c.id === 'ultrasonic-sensor')!,
    COMPONENTS.find((c) => c.id === 'l298n')!,
    COMPONENTS.find((c) => c.id === 'servo-motor')!,
  ].filter(Boolean);

  const levels: {
    level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
    accent: string;
    desc: string;
    count: number;
  }[] = [
    {
      level: 'Beginner',
      accent: 'from-sky-500 to-violet-600',
      desc: 'Robotics basics, Ohm’s Law, breadboards, and your first Arduino Uno sketch.',
      count: LESSONS.filter((l) => l.level === 'Beginner').length,
    },
    {
      level: 'Intermediate',
      accent: 'from-violet-600 to-pink-500',
      desc: 'Sensors, L298N H-bridge motor drivers, microcontrollers, and PWM programming.',
      count: LESSONS.filter((l) => l.level === 'Intermediate').length,
    },
    {
      level: 'Advanced',
      accent: 'from-pink-500 to-orange-500',
      desc: 'Bluetooth control, ESP32 IoT dashboards, sensor filtering, and navigation.',
      count: LESSONS.filter((l) => l.level === 'Advanced').length,
    },
    {
      level: 'Expert',
      accent: 'from-orange-500 to-violet-700',
      desc: 'PID feedback, 4-DOF arm kinematics, autonomy stacks, and real-world robotics.',
      count: LESSONS.filter((l) => l.level === 'Expert').length,
    },
  ];

  const journey = [
    { num: '01', title: 'Learn Concepts', desc: 'Master electronics, sensors, and logic across 4 clear levels.', icon: BookOpen, route: 'learn' as PageRoute },
    { num: '02', title: 'Study Components', desc: 'Inspect pinouts, voltage limits, and real wiring tables.', icon: Cpu, route: 'components' as PageRoute },
    { num: '03', title: 'Assemble in Build Lab', desc: 'Follow 10 structured steps with wiring schematics & checklists.', icon: Wrench, route: 'build-lab' as PageRoute },
    { num: '04', title: 'Code & Test', desc: 'Copy pin-matched Arduino sketches and verify every wheel.', icon: Code2, route: 'code-lab' as PageRoute },
  ];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero-gradient text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-22 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-pink-300 mb-3">
              Learn. Build. Code. Create.
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-tight text-white max-w-2xl">
              Build Your First Robot. Bring Your Ideas to Life.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-violet-100/90 max-w-xl leading-relaxed">
              Explore robotics, understand electronic components, learn programming, and build
              real-world robots through practical step-by-step tutorials.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white font-semibold text-sm shadow-lg shadow-pink-900/30 transition-all cursor-pointer whitespace-nowrap"
              >
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('components')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl glass-dark hover:bg-white/15 text-white font-semibold text-sm transition-all cursor-pointer whitespace-nowrap"
              >
                Explore Components
              </button>
            </div>

            <div className="mt-10 pt-7 border-t border-white/15 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-white">23</div>
                <div className="text-xs sm:text-sm text-violet-200/80 mt-0.5">Structured lessons</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-white">26</div>
                <div className="text-xs sm:text-sm text-violet-200/80 mt-0.5">Hardware guides</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-white">9</div>
                <div className="text-xs sm:text-sm text-violet-200/80 mt-0.5">10-step robot builds</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[400px]">
              <div className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl shadow-indigo-950/60 border border-white/15 bg-[#2A175E] mascot-float">
                <img
                  src={ASSETS.mascotHero}
                  alt="RoboForge 3D robot mascot holding a glowing blue microcontroller chip"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:flex absolute -bottom-4 -left-4 glass-surface text-[#1E1538] rounded-2xl px-4 py-3 shadow-xl border border-violet-200 items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold">Interactive Build Lab</div>
                  <div className="text-[11px] text-slate-600 tabular-nums">
                    {progress.completedSteps.length} steps checked off
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROBOTICS LEARNING JOURNEY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-violet-700 mb-1.5">Your Path From Zero</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E1538]">
              How RoboForge guides every build
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenBuildLab('obstacle-avoiding')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 cursor-pointer whitespace-nowrap"
          >
            Open Build Lab
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {journey.map((step) => {
            const Icon = step.icon;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => onNavigate(step.route)}
                className="text-left forge-card forge-card-hover rounded-2xl p-6 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-violet-100 text-violet-700 group-hover:bg-violet-600 group-hover:text-white transition-colors flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display font-bold text-lg text-violet-300 tabular-nums">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg text-[#1E1538]">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* FEATURED ROBOT PROJECTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-pink-600 mb-1.5">Hands-On Projects</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E1538]">
              Featured robot builds
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 cursor-pointer whitespace-nowrap"
          >
            View all 9 projects
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="forge-card forge-card-hover rounded-3xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-violet-50 overflow-hidden">
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="text-xs text-slate-500 flex items-center gap-2 mb-2">
                  <span className="font-semibold text-violet-700">{project.level}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3 h-3" />
                    {project.estimatedTime}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.components.length} parts</span>
                </div>
                <h3 className="font-display font-bold text-xl text-[#1E1538]">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {project.shortDescription}
                </p>
                <div className="mt-5 pt-4 border-t border-violet-100 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    View Project
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenBuildLab(project.id)}
                    className="py-2.5 px-4 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-900 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Build Lab
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LEARNING LEVELS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-20">
        <div className="mb-8">
          <p className="text-xs font-semibold text-sky-600 mb-1.5">Curriculum Tracks</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E1538]">
            Progress through four engineering levels
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {levels.map((item) => (
            <button
              key={item.level}
              type="button"
              onClick={() => onOpenLessonLevel(item.level)}
              className="text-left forge-card forge-card-hover rounded-2xl overflow-hidden flex flex-col cursor-pointer"
            >
              <div className={`h-2 bg-gradient-to-r ${item.accent}`} />
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-display font-bold text-lg text-[#1E1538]">{item.level}</h3>
                  <span className="text-xs text-slate-500 tabular-nums">{item.count} lessons</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">{item.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-violet-700">
                  Open track <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* POPULAR COMPONENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-orange-600 mb-1.5">Reference Library</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E1538]">
              Popular hardware components
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('components')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 cursor-pointer whitespace-nowrap"
          >
            Browse all 26 components
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularComponents.map((comp) => (
            <button
              key={comp.id}
              type="button"
              onClick={() => onOpenComponent(comp.id)}
              className="text-left forge-card forge-card-hover rounded-2xl overflow-hidden flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] bg-slate-50 overflow-hidden">
                {comp.image ? (
                  <img
                    src={comp.image}
                    alt={comp.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ComponentIllustration kind={comp.svgKind} title={comp.name} />
                )}
              </div>
              <div className="p-5">
                <div className="text-xs text-slate-500 mb-1">
                  {comp.category} · {comp.voltage}
                </div>
                <h3 className="font-display font-bold text-base text-[#1E1538]">{comp.name}</h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* WHY LEARN ROBOTICS + ACHIEVEMENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden relative min-h-[320px] shadow-xl">
            <img
              src={ASSETS.workbench}
              alt="Student robotics engineering workbench with breadboard, microcontroller, servo, and tools"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#190D35]/90 via-[#190D35]/35 to-transparent flex flex-col justify-end p-7 text-white">
              <h2 className="font-display font-bold text-2xl sm:text-3xl">
                Built like a real engineering lab
              </h2>
              <p className="mt-2 text-sm text-violet-100/90 max-w-md leading-relaxed">
                Every wiring table matches its Arduino sketch pin for pin so your circuits work reliably
                on the desk during demonstrations.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 forge-card rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-violet-700 mb-1.5">Why Learn Robotics</p>
              <h3 className="font-display font-bold text-2xl text-[#1E1538]">
                Practical engineering skills that compound
              </h3>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    icon: Compass,
                    title: 'Systems Thinking',
                    text: 'Connect mechanical geometry, electrical safety, and embedded software into working hardware.',
                  },
                  {
                    icon: Layers,
                    title: 'Pin-Accurate Schematics',
                    text: 'Learn real debugging habits with common ground checks, voltage dividers, and Serial Monitor tests.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Track Every Milestone',
                    text: 'Check off lessons, quizzes, and Build Lab steps to showcase your capstone readiness.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 shrink-0 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-[#1E1538]">{item.title}</div>
                        <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">{item.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-violet-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-sm">
                <Award className="w-5 h-5 text-orange-500" />
                <span className="text-slate-700">
                  Your status:{' '}
                  <strong className="text-[#1E1538] tabular-nums">
                    {progress.completedLessons.length} / {LESSONS.length} lessons
                  </strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('progress')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                Open Progress Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
