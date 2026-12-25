import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, Zap, Cpu, CheckCircle2 } from 'lucide-react';
import { COMPONENTS } from '../data/components';
import { ComponentCategory, ComponentItem } from '../types';
import { ComponentIllustration, WiringSchematic } from '../components/RoboticsDiagrams';
import { CodeBlock } from '../components/CodeBlock';

const CATEGORIES: ('All' | ComponentCategory)[] = [
  'All',
  'Controllers',
  'Sensors',
  'Motors',
  'Motor Drivers',
  'Power Supply',
  'Other Components',
];

export function ComponentsPage({
  onSelectComponent,
}: {
  onSelectComponent: (id: string) => void;
}) {
  const [queryText, setQueryText] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | ComponentCategory>('All');

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return COMPONENTS.filter((c) => {
      const catOk = activeCategory === 'All' || c.category === activeCategory;
      const textOk =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [queryText, activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <p className="text-xs font-semibold text-violet-700 mb-1">Hardware Reference</p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#1E1538]">
          Components Library
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
          Search 26 essential robotics parts with accurate pinouts, voltage ratings, wiring notes,
          and starter Arduino code.
        </p>
      </div>

      {/* Search + Category Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-8">
        <div className="relative w-full lg:w-80 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Search Arduino, HC-SR04, L298N..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-violet-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none text-sm text-[#1E1538]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-white border border-violet-200/70 text-slate-600 hover:bg-violet-50 hover:text-violet-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-500 mb-5 tabular-nums">
        Showing {filtered.length} of {COMPONENTS.length} components
      </p>

      {filtered.length === 0 ? (
        <div className="forge-card rounded-3xl p-12 text-center">
          <Cpu className="w-10 h-10 text-violet-300 mx-auto mb-3" />
          <h3 className="font-display font-bold text-lg text-[#1E1538]">No matching components</h3>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQueryText('');
              setActiveCategory('All');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectComponent(item.id)}
              className="text-left forge-card forge-card-hover rounded-3xl overflow-hidden flex flex-col cursor-pointer"
            >
              <div className="aspect-[16/10] bg-slate-50 overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ComponentIllustration kind={item.svgKind} title={item.name} />
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="text-xs text-slate-500 mb-1.5 flex items-center gap-2">
                  <span className="font-semibold text-violet-700">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.voltage}</span>
                </div>
                <h2 className="font-display font-bold text-lg text-[#1E1538]">{item.name}</h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {item.summary}
                </p>
                <span className="mt-4 text-xs font-semibold text-violet-700">
                  Inspect pinout & code →
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ComponentDetailPage({
  component,
  onBack,
}: {
  component: ComponentItem;
  onBack: () => void;
}) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Components Library
      </button>

      <div className="forge-card rounded-3xl overflow-hidden">
        {/* Top Hero */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 border-b border-violet-100">
          <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-slate-50 overflow-hidden min-h-[240px]">
            {component.image ? (
              <img
                src={component.image}
                alt={component.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <ComponentIllustration kind={component.svgKind} title={component.name} />
            )}
          </div>
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <div className="text-xs text-slate-500 flex items-center gap-2 mb-2">
              <span className="font-semibold text-violet-700">{component.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-orange-500" />
                {component.voltage}
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl text-[#1E1538]">{component.name}</h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {component.introduction}
            </p>
          </div>
        </div>

        {/* Details Content */}
        <div className="p-6 sm:p-9 space-y-9">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-violet-50/70 border border-violet-200/60">
              <h2 className="font-display font-bold text-sm text-violet-900 mb-1.5">Definition</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{component.definition}</p>
            </div>
            <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200/60">
              <h2 className="font-display font-bold text-sm text-sky-900 mb-1.5">Purpose</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{component.purpose}</p>
            </div>
            <div className="p-5 rounded-2xl bg-pink-50/60 border border-pink-200/60">
              <h2 className="font-display font-bold text-sm text-pink-900 mb-1.5">
                Working principle
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{component.workingPrinciple}</p>
            </div>
          </div>

          {/* Pin Configuration */}
          <div>
            <h2 className="font-display font-bold text-xl text-[#1E1538] mb-3">
              Pin configuration
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-violet-200/70">
              <table className="w-full text-sm text-left">
                <thead className="bg-violet-50 text-violet-900 font-semibold">
                  <tr>
                    <th className="px-4 py-3">Pin</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Direction</th>
                    <th className="px-4 py-3">Function</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100 bg-white">
                  {component.pins.map((p, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-violet-800 whitespace-nowrap">
                        {p.pin}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#1E1538] whitespace-nowrap">
                        {p.name}
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{p.direction}</td>
                      <td className="px-4 py-3 text-slate-600">{p.function}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Specs & Applications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="font-display font-bold text-xl text-[#1E1538] mb-3">
                Technical specifications
              </h2>
              <dl className="divide-y divide-violet-100 rounded-2xl border border-violet-200/70 bg-white px-5">
                {component.specs.map((s, i) => (
                  <div key={i} className="py-3 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-slate-500">{s.label}</dt>
                    <dd className="font-semibold text-[#1E1538] text-right">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="font-display font-bold text-xl text-[#1E1538] mb-3">
                Common applications
              </h2>
              <ul className="space-y-2.5 p-5 rounded-2xl bg-[#FAF8FF] border border-violet-200/70">
                {component.applications.map((app, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3.5 leading-relaxed">
                <strong>Wiring note:</strong> {component.connectionNote}
              </p>
            </div>
          </div>

          {/* Connection Diagram */}
          <div>
            <h2 className="font-display font-bold text-xl text-[#1E1538] mb-3">
              Connection diagram
            </h2>
            <WiringSchematic
              title={component.shortName}
              controllerLabel="Supply / MCU"
              pinMap={component.wiringPairs.map((wp) => ({
                component: wp.to,
                componentPin: wp.note,
                controllerPin: wp.from,
                wireColor: wp.wireColor,
              }))}
            />
          </div>

          {/* Arduino Example Code */}
          <div>
            <h2 className="font-display font-bold text-xl text-[#1E1538] mb-2">
              Example code
            </h2>
            <p className="text-sm text-slate-600 mb-3">{component.codeNote}</p>
            <CodeBlock
              code={component.exampleCode}
              title={`${component.id}.ino`}
              language={component.id === 'raspberry-pi' ? 'Python 3' : 'Arduino C++'}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
