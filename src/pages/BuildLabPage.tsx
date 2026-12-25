import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Cpu,
  Wrench,
  ShieldCheck,
  Award,
  Lightbulb,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { WiringSchematic } from '../components/RoboticsDiagrams';
import { CodeBlock } from '../components/CodeBlock';
import { useProgress } from '../context/ProgressContext';

export function BuildLabPage({
  initialProjectId = 'obstacle-avoiding',
  onOpenComponent,
}: {
  initialProjectId?: string;
  onOpenComponent: (id: string) => void;
}) {
  const { progress, toggleBuildStep, toggleProjectComplete } = useProgress();
  const [selectedProjectId, setSelectedProjectId] = useState(initialProjectId);
  const [activeStepNum, setActiveStepNum] = useState(1);
  const [localTestChecks, setLocalTestChecks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedProjectId(initialProjectId);
    setActiveStepNum(1);
  }, [initialProjectId]);

  const project = PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];
  const step = project.steps.find((s) => s.stepNumber === activeStepNum) || project.steps[0];
  const completedCount = project.steps.filter((s) =>
    progress.completedSteps.includes(`${project.id}:${s.stepNumber}`)
  ).length;
  const pct = Math.round((completedCount / project.steps.length) * 100);
  const isStepDone = progress.completedSteps.includes(`${project.id}:${step.stepNumber}`);
  const isProjectDone = progress.completedProjects.includes(project.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header & Project Selector */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-semibold text-pink-600 mb-1">Step-by-Step Assembly Workshop</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#1E1538]">
            Build Lab
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Follow all 10 engineering steps from understanding the principle to wiring, uploading
            Arduino code, troubleshooting, and final demonstration.
          </p>
        </div>

        <div className="w-full lg:w-80 shrink-0">
          <label
            htmlFor="build-project-select"
            className="block text-xs font-semibold text-slate-600 mb-1.5"
          >
            Select robot build
          </label>
          <select
            id="build-project-select"
            value={project.id}
            onChange={(e) => {
              setSelectedProjectId(e.target.value);
              setActiveStepNum(1);
            }}
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-violet-200 focus:border-violet-500 outline-none text-sm font-semibold text-[#1E1538] cursor-pointer"
          >
            {PROJECTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} ({p.level})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Overall Build Progress Bar */}
      <div className="forge-card rounded-2xl p-5 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="text-[#1E1538]">
              {project.title} · {completedCount} of {project.steps.length} steps complete
            </span>
            <span className="text-violet-700 tabular-nums">{pct}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-violet-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-600 via-pink-500 to-orange-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() => toggleProjectComplete(project.id)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isProjectDone
              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
              : 'bg-violet-600 text-white hover:bg-violet-700'
          }`}
        >
          <Award className="w-4 h-4" />
          {isProjectDone ? 'Project Finished' : 'Mark Project Complete'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Step Rail */}
        <aside className="lg:col-span-4 forge-card rounded-3xl p-4">
          <div className="px-3 py-2 text-xs font-semibold text-slate-500">
            10-Step Engineering Workflow
          </div>
          <div className="mt-1 space-y-1">
            {project.steps.map((s) => {
              const done = progress.completedSteps.includes(`${project.id}:${s.stepNumber}`);
              const active = s.stepNumber === step.stepNumber;
              return (
                <button
                  key={s.stepNumber}
                  type="button"
                  onClick={() => setActiveStepNum(s.stepNumber)}
                  className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-colors cursor-pointer ${
                    active
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'hover:bg-violet-50 text-[#1E1538]'
                  }`}
                >
                  <span className="shrink-0">
                    {done ? (
                      <CheckCircle2
                        className={`w-4 h-4 ${active ? 'text-emerald-300' : 'text-emerald-600'}`}
                      />
                    ) : (
                      <Circle className={`w-4 h-4 ${active ? 'text-violet-200' : 'text-slate-300'}`} />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold truncate">
                      Step {s.stepNumber}: {s.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Step Workbench */}
        <section className="lg:col-span-8 forge-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-violet-100">
            <div>
              <div className="text-xs font-semibold text-violet-700 mb-1 tabular-nums">
                Step {step.stepNumber} of 10 · {project.level} Build
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E1538]">
                {step.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{step.objective}</p>
            </div>

            <button
              type="button"
              onClick={() => toggleBuildStep(project.id, step.stepNumber)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isStepDone
                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                  : 'bg-violet-100 text-violet-900 hover:bg-violet-200'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isStepDone ? 'Step Completed' : 'Check Off Step'}
            </button>
          </div>

          {/* Step 1 optional project visual */}
          {step.stepNumber === 1 && project.image && (
            <div className="mt-6 rounded-2xl overflow-hidden aspect-[16/9] bg-violet-50">
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Core Instructions */}
          <div className="mt-6 space-y-3">
            {step.instructions.map((line, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAF8FF] border border-violet-100"
              >
                <span className="w-6 h-6 rounded-lg bg-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm text-[#1E1538] leading-relaxed">{line}</p>
              </div>
            ))}
          </div>

          {/* Step 2: Bill of Materials Table */}
          {step.bomMode && (
            <div className="mt-7">
              <h3 className="font-display font-bold text-lg text-[#1E1538] mb-3 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-violet-600" />
                Bill of materials
              </h3>
              <div className="overflow-x-auto rounded-2xl border border-violet-200/70">
                <table className="w-full text-sm text-left">
                  <thead className="bg-violet-50 text-violet-900 font-semibold">
                    <tr>
                      <th className="px-4 py-3">Component</th>
                      <th className="px-4 py-3">Qty</th>
                      <th className="px-4 py-3">Role in Robot</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-violet-100 bg-white">
                    {project.components.map((c, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 font-semibold text-[#1E1538]">
                          {c.componentId ? (
                            <button
                              type="button"
                              onClick={() => onOpenComponent(c.componentId!)}
                              className="text-violet-700 hover:underline text-left cursor-pointer"
                            >
                              {c.name}
                            </button>
                          ) : (
                            c.name
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-600 tabular-nums">{c.qty}</td>
                        <td className="px-4 py-3 text-slate-600">{c.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Step 6: Interactive Wiring Schematic */}
          {step.wiringMode && (
            <div className="mt-7 space-y-4">
              <WiringSchematic
                title={project.title}
                controllerLabel={project.id === 'iot-controlled-robot' ? 'ESP32 DevKit' : 'Arduino Uno'}
                pinMap={project.pinMap}
              />
              <div className="overflow-x-auto rounded-2xl border border-violet-200/70">
                <table className="w-full text-sm text-left">
                  <thead className="bg-violet-50 text-violet-900 font-semibold">
                    <tr>
                      <th className="px-4 py-2.5">Module</th>
                      <th className="px-4 py-2.5">Module Pin</th>
                      <th className="px-4 py-2.5">Controller Pin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-violet-100 bg-white">
                    {project.pinMap.map((pm, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-2.5 font-semibold text-[#1E1538]">{pm.component}</td>
                        <td className="px-4 py-2.5 font-mono text-xs text-slate-700">{pm.componentPin}</td>
                        <td className="px-4 py-2.5 font-mono text-xs font-semibold text-violet-700">
                          {pm.controllerPin}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Step 7: Pin-Matched Code */}
          {step.codeMode && (
            <div className="mt-7">
              <p className="text-sm text-slate-600 mb-3">{project.codeSummary}</p>
              <CodeBlock
                code={project.arduinoCode}
                title={`${project.id}.ino`}
                language="Arduino C++"
              />
            </div>
          )}

          {/* Step 8: Test Checklist */}
          {step.testChecklist && (
            <div className="mt-7 p-5 rounded-2xl bg-sky-50/70 border border-sky-200/70">
              <h3 className="font-display font-bold text-base text-sky-900 mb-3 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-sky-600" />
                Pre-floor safety & test checklist
              </h3>
              <div className="space-y-2.5">
                {step.testChecklist.map((item, idx) => {
                  const key = `${project.id}:${idx}`;
                  const checked = !!localTestChecks[key];
                  return (
                    <label
                      key={idx}
                      className="flex items-center gap-3 text-sm text-slate-700 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) =>
                          setLocalTestChecks((prev) => ({ ...prev, [key]: e.target.checked }))
                        }
                        className="w-4 h-4 accent-violet-600 rounded"
                      />
                      <span className={checked ? 'line-through text-slate-400' : ''}>{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 9: Troubleshooting */}
          {step.troubleshootItems && (
            <div className="mt-7 space-y-3">
              {step.troubleshootItems.map((t, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                  <div className="font-semibold text-sm text-amber-950 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    {t.issue}
                  </div>
                  <p className="mt-1.5 text-xs text-amber-900/80">
                    <strong>Likely cause:</strong> {t.cause}
                  </p>
                  <p className="mt-1 text-sm text-[#1E1538]">
                    <strong>Fix:</strong> {t.fix}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Step 10: Expected Result */}
          {step.stepNumber === 10 && (
            <div className="mt-7 p-6 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 text-white">
              <div className="text-xs font-semibold text-pink-200 mb-1">Working Demonstration Target</div>
              <h3 className="font-display font-bold text-xl mb-2 flex items-center gap-2">
                <Wrench className="w-5 h-5" />
                Expected behavior
              </h3>
              <p className="text-sm text-violet-100 leading-relaxed">{project.expectedBehavior}</p>
            </div>
          )}

          {/* Tip */}
          <div className="mt-7 p-4 rounded-2xl bg-orange-50/70 border border-orange-200/70 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
            <p className="text-sm text-orange-950">
              <strong>Engineering tip:</strong> {step.tip}
            </p>
          </div>

          {/* Step Navigation */}
          <div className="mt-8 pt-6 border-t border-violet-100 flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={activeStepNum <= 1}
              onClick={() => setActiveStepNum((n) => Math.max(1, n - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-100 hover:bg-violet-200 disabled:opacity-40 text-violet-900 text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Step
            </button>
            <button
              type="button"
              disabled={activeStepNum >= 10}
              onClick={() => setActiveStepNum((n) => Math.min(10, n + 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              Next Step
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
