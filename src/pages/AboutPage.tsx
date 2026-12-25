import React from 'react';
import { ArrowRight, BookOpen, Cpu, ShieldCheck, Wrench } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { PageRoute } from '../types';

export function AboutPage({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs font-semibold text-violet-700 mb-2">About RoboForge</p>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#1E1538] leading-tight">
          Built to take students from curiosity to working robots
        </h1>
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          RoboForge is an interactive robotics engineering platform designed for classroom learning,
          college project demonstrations, and independent makers starting from scratch.
        </p>
      </div>

      <div className="rounded-3xl overflow-hidden shadow-xl aspect-[16/9]">
        <img
          src={ASSETS.workbench}
          alt="Modern robotics engineering lab with students building circuits"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: BookOpen,
            title: 'Structured Theory',
            desc: '23 progressive lessons across Beginner, Intermediate, Advanced, and Expert tiers with built-in concept diagrams and quick quizzes.',
          },
          {
            icon: Cpu,
            title: 'Accurate Hardware',
            desc: '26 component guides covering pinouts, voltage limits, current safety, and common ground rules before powering a board.',
          },
          {
            icon: Wrench,
            title: 'Verified Build Labs',
            desc: '9 robot builds walked through in 10 disciplined steps with pin-matched Arduino code and realistic troubleshooting tips.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="forge-card rounded-3xl p-6">
              <div className="w-11 h-11 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-lg text-[#1E1538]">{card.title}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{card.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="forge-card rounded-3xl p-7 sm:p-9 bg-violet-50/70">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-white text-violet-700 border border-violet-200 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-[#1E1538]">
              Hardware & uploading note
            </h2>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">
              Physical microcontroller flashing (USB upload to Arduino Uno, Nano, or ESP32) requires
              the Arduino IDE installed on your computer with the appropriate USB driver. Use the
              <strong> Copy Code</strong> button inside RoboForge Code Lab or Build Lab, paste the
              sketch into Arduino IDE, select your board and port, and verify wiring polarity before
              connecting battery power.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold cursor-pointer"
              >
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('build-lab')}
                className="px-5 py-2.5 rounded-xl bg-white border border-violet-200 hover:bg-violet-100 text-violet-900 text-sm font-semibold cursor-pointer"
              >
                Launch Build Lab
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
