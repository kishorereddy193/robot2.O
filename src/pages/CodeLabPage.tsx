import React, { useState } from 'react';
import { Code2, ArrowRight, Terminal, Cpu } from 'lucide-react';
import { CODE_LESSONS } from '../data/codeLab';
import { CodeBlock } from '../components/CodeBlock';

export function CodeLabPage({
  onOpenProject,
}: {
  onOpenProject: (id: string) => void;
}) {
  const [selectedId, setSelectedId] = useState(CODE_LESSONS[0].id);
  const current = CODE_LESSONS.find((c) => c.id === selectedId) || CODE_LESSONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <p className="text-xs font-semibold text-sky-600 mb-1">Embedded Programming Studio</p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#1E1538]">
          Code Lab
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
          Learn Arduino C++ fundamentals, sensor reads, PWM motor control, and complete robot
          sketches—every pin number matches its corresponding Build Lab schematic.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Sidebar */}
        <aside className="lg:col-span-4 forge-card rounded-3xl p-4 space-y-1">
          <div className="px-3 py-2 text-xs font-semibold text-slate-500">
            Arduino Curriculum ({CODE_LESSONS.length} labs)
          </div>
          {CODE_LESSONS.map((lesson) => {
            const active = lesson.id === current.id;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedId(lesson.id)}
                className={`w-full text-left px-4 py-3 rounded-2xl transition-colors cursor-pointer ${
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'hover:bg-violet-50 text-[#1E1538]'
                }`}
              >
                <div
                  className={`text-[11px] font-semibold mb-0.5 ${
                    active ? 'text-violet-200' : 'text-violet-600'
                  }`}
                >
                  {lesson.category}
                </div>
                <div className="text-sm font-semibold leading-snug">{lesson.title}</div>
              </button>
            );
          })}
        </aside>

        {/* Active Code View */}
        <section className="lg:col-span-8 space-y-6">
          <div className="forge-card rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
              <div>
                <div className="text-xs font-semibold text-violet-700 mb-1 flex items-center gap-1.5">
                  <Code2 className="w-4 h-4" />
                  {current.category}
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E1538]">
                  {current.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{current.summary}</p>
              </div>

              {current.relatedProjectId && (
                <button
                  type="button"
                  onClick={() => onOpenProject(current.relatedProjectId!)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-800 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  View {current.relatedProjectLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <CodeBlock code={current.code} title={`${current.id}.ino`} language="Arduino C++" />

            {/* Pin Configuration */}
            <div className="mt-7">
              <h3 className="font-display font-bold text-lg text-[#1E1538] mb-3 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-violet-600" />
                Matching pin configuration
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {current.pinConfig.map((pin, idx) => (
                  <div
                    key={idx}
                    className="px-4 py-3 rounded-xl bg-[#FAF8FF] border border-violet-200/70 flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="text-slate-700 font-medium">{pin.label}</span>
                    <span className="font-mono text-xs font-semibold text-violet-800">
                      {pin.pin}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Explanation */}
            <div className="mt-7">
              <h3 className="font-display font-bold text-lg text-[#1E1538] mb-3">
                Code walkthrough
              </h3>
              <ul className="space-y-2.5">
                {current.explanation.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                    <span className="w-5 h-5 rounded-md bg-violet-100 text-violet-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {i + 1}
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expected Output */}
            <div className="mt-7 p-5 rounded-2xl bg-sky-50/70 border border-sky-200/70 flex items-start gap-3">
              <Terminal className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-sky-900 mb-1">
                  Expected hardware / Serial output
                </div>
                <p className="text-sm text-sky-950 leading-relaxed">{current.expectedOutput}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
