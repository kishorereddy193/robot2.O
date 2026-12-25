import React from 'react';
import { ComponentItem, LessonItem } from '../types';

export function LessonDiagram({ type }: { type: LessonItem['diagramType'] }) {
  switch (type) {
    case 'ohms-law':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label="Ohm's Law circuit diagram">
          <rect x="0" y="0" width="640" height="220" rx="16" fill="#F8F6FF" />
          <path d="M120 60 H520 V170 H120 Z" fill="none" stroke="#6D28D9" strokeWidth="4" rx="12" />
          {/* Battery */}
          <rect x="92" y="92" width="56" height="46" rx="8" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2.5" />
          <line x1="108" y1="108" x2="132" y2="108" stroke="#EC4899" strokeWidth="4" />
          <line x1="114" y1="120" x2="126" y2="120" stroke="#EC4899" strokeWidth="3" />
          <text x="120" y="158" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E1538">V = 5V</text>
          {/* Resistor */}
          <rect x="260" y="38" width="120" height="44" rx="8" fill="#FFFFFF" stroke="#F97316" strokeWidth="2.5" />
          <polyline points="274,60 286,48 298,72 310,48 322,72 334,48 346,72 358,48 368,60" fill="none" stroke="#F97316" strokeWidth="3" />
          <text x="320" y="27" textAnchor="middle" fontSize="13" fontWeight="700" fill="#C2410C">Resistor R = 220 Ω</text>
          {/* LED */}
          <rect x="492" y="92" width="56" height="46" rx="8" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2.5" />
          <polygon points="510,104 530,104 520,124" fill="#0EA5E9" />
          <line x1="510" y1="125" x2="530" y2="125" stroke="#0EA5E9" strokeWidth="3" />
          <text x="520" y="158" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0369A1">LED (~2V)</text>
          {/* Current Formula */}
          <rect x="210" y="140" width="220" height="58" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="320" y="165" textAnchor="middle" fontSize="15" fontWeight="700" fill="#4C1D95">I = (5V − 2V) / 220Ω</text>
          <text x="320" y="185" textAnchor="middle" fontSize="13" fontWeight="600" fill="#6D28D9">Current ≈ 13.6 mA (Safe)</text>
        </svg>
      );
    case 'ultrasonic-echo':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label="Ultrasonic echo ranging diagram">
          <rect x="0" y="0" width="640" height="220" rx="16" fill="#F8F6FF" />
          <rect x="60" y="54" width="110" height="110" rx="14" fill="#0EA5E9" />
          <circle cx="115" cy="86" r="21" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
          <circle cx="115" cy="134" r="21" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
          <text x="115" y="188" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E1538">HC-SR04</text>
          {/* Outbound waves */}
          <path d="M195 70 Q215 86 195 102" fill="none" stroke="#6D28D9" strokeWidth="3" />
          <path d="M235 60 Q260 86 235 112" fill="none" stroke="#6D28D9" strokeWidth="3" />
          <path d="M275 50 Q305 86 275 122" fill="none" stroke="#6D28D9" strokeWidth="3" />
          <line x1="178" y1="86" x2="490" y2="86" stroke="#7C3AED" strokeWidth="2.5" strokeDasharray="7 5" />
          <text x="338" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5B21B6">40 kHz Pulse →</text>
          {/* Return wave */}
          <line x1="490" y1="134" x2="178" y2="134" stroke="#EC4899" strokeWidth="2.5" strokeDasharray="7 5" />
          <text x="338" y="154" textAnchor="middle" fontSize="12" fontWeight="700" fill="#BE185D">← Reflected Echo</text>
          {/* Wall */}
          <rect x="502" y="34" width="44" height="150" rx="8" fill="#25114D" />
          <text x="524" y="202" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E1538">Wall</text>
          <text x="338" y="196" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">d = (duration µs × 0.0343) ÷ 2</text>
        </svg>
      );
    case 'h-bridge':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label="L298N H-Bridge direction diagram">
          <rect x="0" y="0" width="640" height="220" rx="16" fill="#F8F6FF" />
          <rect x="230" y="36" width="180" height="148" rx="14" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.5" />
          <circle cx="320" cy="110" r="32" fill="#F5F3FF" stroke="#F97316" strokeWidth="4" />
          <text x="320" y="115" textAnchor="middle" fontSize="14" fontWeight="800" fill="#C2410C">M</text>
          {/* Switches */}
          <rect x="198" y="54" width="64" height="28" rx="6" fill="#EDE9FE" stroke="#7C3AED" />
          <text x="230" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4C1D95">S1 ON</text>
          <rect x="378" y="54" width="64" height="28" rx="6" fill="#F1F5F9" stroke="#CBD5E1" />
          <text x="410" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748B">S2 OFF</text>
          <rect x="198" y="138" width="64" height="28" rx="6" fill="#F1F5F9" stroke="#CBD5E1" />
          <text x="230" y="156" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748B">S3 OFF</text>
          <rect x="378" y="138" width="64" height="28" rx="6" fill="#EDE9FE" stroke="#7C3AED" />
          <text x="410" y="156" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4C1D95">S4 ON</text>
          <text x="112" y="98" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E1538">IN1 = HIGH</text>
          <text x="112" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#64748B">IN2 = LOW</text>
          <text x="530" y="98" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">Forward Spin</text>
          <text x="530" y="118" textAnchor="middle" fontSize="12" fontWeight="600" fill="#64748B">Swap to Reverse</text>
          <text x="320" y="205" textAnchor="middle" fontSize="12" fontWeight="600" fill="#4C1D95">PWM on ENA (0–255) controls average wheel power</text>
        </svg>
      );
    case 'pwm-wave':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label="PWM Duty Cycle waveform">
          <rect x="0" y="0" width="640" height="220" rx="16" fill="#F8F6FF" />
          {/* 25% */}
          <text x="42" y="54" fontSize="12" fontWeight="700" fill="#5B21B6">25% (PWM 64)</text>
          <polyline points="170,64 170,32 210,32 210,64 330,64 330,32 370,32 370,64 490,64 490,32 530,32 530,64 590,64" fill="none" stroke="#0EA5E9" strokeWidth="3.5" />
          {/* 50% */}
          <text x="42" y="116" fontSize="12" fontWeight="700" fill="#5B21B6">50% (PWM 128)</text>
          <polyline points="170,126 170,94 250,94 250,126 330,126 330,94 410,94 410,126 490,126 490,94 570,94 570,126 590,126" fill="none" stroke="#7C3AED" strokeWidth="3.5" />
          {/* 75% */}
          <text x="42" y="178" fontSize="12" fontWeight="700" fill="#5B21B6">75% (PWM 191)</text>
          <polyline points="170,188 170,156 290,156 290,188 330,188 330,156 450,156 450,188 490,188 490,156 590,156" fill="none" stroke="#EC4899" strokeWidth="3.5" />
        </svg>
      );
    case 'breadboard-rails':
      return (
        <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label="Breadboard internal strip connections">
          <rect x="0" y="0" width="640" height="220" rx="16" fill="#F8F6FF" />
          <rect x="80" y="34" width="480" height="152" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          {/* Top + and - rails */}
          <line x1="108" y1="54" x2="532" y2="54" stroke="#EF4444" strokeWidth="4" />
          <line x1="108" y1="70" x2="532" y2="70" stroke="#0EA5E9" strokeWidth="4" />
          {/* Vertical 5-hole groups */}
          {Array.from({ length: 14 }).map((_, i) => (
            <g key={i}>
              <line x1={128 + i * 30} y1={86} x2={128 + i * 30} y2={106} stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
              <line x1={128 + i * 30} y1={128} x2={128 + i * 30} y2={148} stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
            </g>
          ))}
          <rect x="96" y="112" width="448" height="10" rx="3" fill="#E2E8F0" />
          <line x1="108" y1="162" x2="532" y2="162" stroke="#EF4444" strokeWidth="4" />
          <line x1="108" y1="176" x2="532" y2="176" stroke="#0EA5E9" strokeWidth="4" />
          <text x="320" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4C1D95">Horizontal Power Rails (+ / −) · Center Trench Isolates Top & Bottom IC Pins</text>
          <text x="320" y="206" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">Each 5-hole vertical column is internally joined underneath</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label="Robotics Sense Think Act control loop">
          <rect x="0" y="0" width="640" height="200" rx="16" fill="#F8F6FF" />
          <rect x="44" y="56" width="150" height="84" rx="16" fill="#0EA5E9" />
          <text x="119" y="92" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">SENSE</text>
          <text x="119" y="114" textAnchor="middle" fontSize="12" fill="#E0F2FE">Ultrasonic · IR · Flame</text>

          <path d="M204 98 H238" stroke="#6D28D9" strokeWidth="4" markerEnd="url(#rfArrow)" />
          <defs>
            <marker id="rfArrow" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto">
              <path d="M0,0 L0,6 L8,3 z" fill="#6D28D9" />
            </marker>
          </defs>

          <rect x="246" y="56" width="150" height="84" rx="16" fill="#6D28D9" />
          <text x="321" y="92" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">THINK</text>
          <text x="321" y="114" textAnchor="middle" fontSize="12" fill="#EDE9FE">Arduino · ESP32 · Pi</text>

          <path d="M406 98 H440" stroke="#6D28D9" strokeWidth="4" markerEnd="url(#rfArrow)" />

          <rect x="448" y="56" width="150" height="84" rx="16" fill="#F97316" />
          <text x="523" y="92" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">ACT</text>
          <text x="523" y="114" textAnchor="middle" fontSize="12" fill="#FFEDD5">Motors · Servos · Relays</text>

          <path d="M523 142 V172 H119 V148" fill="none" stroke="#EC4899" strokeWidth="3" strokeDasharray="6 4" markerEnd="url(#rfArrow)" />
          <text x="321" y="190" textAnchor="middle" fontSize="12" fontWeight="700" fill="#BE185D">Continuous Closed-Loop Feedback</text>
        </svg>
      );
  }
}

export function ComponentIllustration({ kind, title }: { kind: ComponentItem['svgKind']; title: string }) {
  const palette: Record<string, { bg: string; main: string; accent: string }> = {
    uno: { bg: '#E0F2FE', main: '#0284C7', accent: '#F97316' },
    nano: { bg: '#EDE9FE', main: '#6D28D9', accent: '#0EA5E9' },
    esp32: { bg: '#F1F5F9', main: '#1E293B', accent: '#EC4899' },
    rpi: { bg: '#DCFCE7', main: '#15803D', accent: '#EC4899' },
    ultrasonic: { bg: '#E0F2FE', main: '#0284C7', accent: '#94A3B8' },
    ir: { bg: '#FCE7F3', main: '#1E1538', accent: '#EC4899' },
    temp: { bg: '#FFEDD5', main: '#334155', accent: '#F97316' },
    humidity: { bg: '#E0F2FE', main: '#0EA5E9', accent: '#FFFFFF' },
    pir: { bg: '#F5F3FF', main: '#7C3AED', accent: '#FFFFFF' },
    flame: { bg: '#FFEDD5', main: '#1E293B', accent: '#F97316' },
    gas: { bg: '#FEF3C7', main: '#475569', accent: '#D97706' },
    'dc-motor': { bg: '#FEF3C7', main: '#EAB308', accent: '#1E293B' },
    servo: { bg: '#EDE9FE', main: '#2563EB', accent: '#F97316' },
    stepper: { bg: '#F1F5F9', main: '#64748B', accent: '#0EA5E9' },
    l298n: { bg: '#FEE2E2', main: '#DC2626', accent: '#1E293B' },
    l293d: { bg: '#EDE9FE', main: '#1E293B', accent: '#7C3AED' },
    battery: { bg: '#FFEDD5', main: '#EA580C', accent: '#1E293B' },
    regulator: { bg: '#E0F2FE', main: '#1E293B', accent: '#0284C7' },
    adapter: { bg: '#F1F5F9', main: '#0F172A', accent: '#7C3AED' },
    breadboard: { bg: '#F8FAFC', main: '#E2E8F0', accent: '#EF4444' },
    jumpers: { bg: '#FCE7F3', main: '#EC4899', accent: '#0EA5E9' },
    resistor: { bg: '#FEF3C7', main: '#D97706', accent: '#7C3AED' },
    led: { bg: '#EDE9FE', main: '#EC4899', accent: '#F97316' },
    switch: { bg: '#F1F5F9', main: '#1E293B', accent: '#EF4444' },
    wheel: { bg: '#FEF3C7', main: '#1E293B', accent: '#EAB308' },
    chassis: { bg: '#E0F2FE', main: '#7C3AED', accent: '#0EA5E9' },
  };
  const c = palette[kind] || { bg: '#EDE9FE', main: '#6D28D9', accent: '#EC4899' };

  return (
    <svg viewBox="0 0 280 180" className="w-full h-full object-contain" role="img" aria-label={title}>
      <rect width="280" height="180" fill={c.bg} />
      <g opacity="0.14">
        <line x1="0" y1="45" x2="280" y2="45" stroke={c.main} />
        <line x1="0" y1="90" x2="280" y2="90" stroke={c.main} />
        <line x1="0" y1="135" x2="280" y2="135" stroke={c.main} />
        <line x1="70" y1="0" x2="70" y2="180" stroke={c.main} />
        <line x1="140" y1="0" x2="140" y2="180" stroke={c.main} />
        <line x1="210" y1="0" x2="210" y2="180" stroke={c.main} />
      </g>
      {kind === 'ultrasonic' ? (
        <g>
          <rect x="64" y="54" width="152" height="72" rx="10" fill={c.main} />
          <circle cx="106" cy="90" r="24" fill="#E2E8F0" stroke="#475569" strokeWidth="4" />
          <circle cx="106" cy="90" r="14" fill="#334155" />
          <circle cx="174" cy="90" r="24" fill="#E2E8F0" stroke="#475569" strokeWidth="4" />
          <circle cx="174" cy="90" r="14" fill="#334155" />
          {[122, 134, 146, 158].map((x) => (
            <rect key={x} x={x} y="126" width="4" height="18" fill="#FBBF24" />
          ))}
        </g>
      ) : kind === 'l298n' ? (
        <g>
          <rect x="78" y="34" width="124" height="112" rx="10" fill={c.main} />
          <rect x="108" y="48" width="64" height="36" rx="4" fill="#0F172A" />
          <rect x="116" y="54" width="6" height="24" fill="#334155" />
          <rect x="132" y="54" width="6" height="24" fill="#334155" />
          <rect x="148" y="54" width="6" height="24" fill="#334155" />
          <rect x="86" y="96" width="24" height="34" rx="3" fill="#2563EB" />
          <rect x="170" y="96" width="24" height="34" rx="3" fill="#2563EB" />
          <rect x="120" y="108" width="40" height="22" rx="3" fill="#0F172A" />
        </g>
      ) : kind === 'servo' ? (
        <g>
          <rect x="78" y="64" width="112" height="68" rx="8" fill={c.main} />
          <rect x="64" y="80" width="140" height="12" rx="3" fill={c.main} />
          <rect x="118" y="38" width="44" height="26" rx="6" fill="#1D4ED8" />
          <rect x="114" y="28" width="76" height="12" rx="6" fill="#F8FAFC" />
          <circle cx="140" cy="34" r="5" fill={c.accent} />
        </g>
      ) : kind === 'dc-motor' ? (
        <g>
          <rect x="62" y="62" width="112" height="58" rx="10" fill={c.main} />
          <rect x="172" y="70" width="46" height="42" rx="8" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <circle cx="106" cy="91" r="10" fill="#FFFFFF" stroke="#B45309" strokeWidth="3" />
          <rect x="218" y="82" width="12" height="18" rx="3" fill="#475569" />
        </g>
      ) : (
        <g>
          <rect x="72" y="44" width="136" height="92" rx="12" fill={c.main} />
          <rect x="92" y="64" width="52" height="52" rx="6" fill="#0F172A" opacity="0.7" />
          <circle cx="176" cy="74" r="12" fill={c.accent} />
          <rect x="164" y="100" width="26" height="14" rx="4" fill="#FFFFFF" opacity="0.85" />
          {[88, 108, 128, 148, 168, 188].map((x) => (
            <rect key={x} x={x} y="136" width="6" height="14" rx="2" fill="#FBBF24" />
          ))}
        </g>
      )}
    </svg>
  );
}

export function WiringSchematic({
  title,
  controllerLabel = 'Arduino Uno',
  pinMap,
}: {
  title: string;
  controllerLabel?: string;
  pinMap: { component: string; componentPin: string; controllerPin: string; wireColor: string }[];
}) {
  const height = Math.max(220, 76 + pinMap.length * 46);
  return (
    <div className="rounded-2xl bg-[#FAF8FF] border border-violet-200/70 p-4 overflow-x-auto">
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-xs font-semibold text-violet-900">
          Interactive Pinout Schematic · {title}
        </span>
        <span className="text-xs text-slate-500">Power OFF while wiring</span>
      </div>
      <svg viewBox={`0 0 680 ${height}`} className="w-full min-w-[540px] h-auto" role="img" aria-label={`Wiring diagram for ${title}`}>
        {/* Controller block */}
        <rect x="28" y="32" width="168" height={height - 54} rx="16" fill="#3B1D8E" />
        <text x="112" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">
          {controllerLabel}
        </text>
        <text x="112" y="84" textAnchor="middle" fontSize="11" fill="#C4B5FD">
          Controller Pins
        </text>

        {/* Peripheral rows */}
        {pinMap.map((row, idx) => {
          const y = 68 + idx * 46 + (idx === 0 ? 18 : 18);
          const cy = Math.min(height - 38, y);
          return (
            <g key={`${row.component}-${idx}`}>
              {/* Pin dot on controller */}
              <circle cx="196" cy={cy} r="5.5" fill={row.wireColor} stroke="#FFFFFF" strokeWidth="2" />
              {/* Controller pin label */}
              <text x="184" y={cy + 4} textAnchor="end" fontSize="11" fontWeight="600" fill="#EDE9FE" fontFamily="JetBrains Mono, monospace">
                {row.controllerPin.slice(0, 18)}
              </text>
              {/* Curved jumper wire */}
              <path
                d={`M202 ${cy} C 280 ${cy}, 300 ${cy}, 380 ${cy}`}
                fill="none"
                stroke={row.wireColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Wire color badge dot */}
              <rect x="380" y={cy - 18} width="272" height="36" rx="10" fill="#FFFFFF" stroke={row.wireColor} strokeWidth="2" />
              <text x="394" y={cy - 1} fontSize="12" fontWeight="700" fill="#1E1538">
                {row.component}
              </text>
              <text x="394" y={cy + 12} fontSize="10.5" fill="#475569" fontFamily="JetBrains Mono, monospace">
                {row.componentPin}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
