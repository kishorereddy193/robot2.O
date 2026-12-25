import React, { useState } from 'react';
import { Menu, X, User, LogOut, Award, Github, BookOpen, Cpu, Wrench } from 'lucide-react';
import { PageRoute } from '../types';
import { useProgress } from '../context/ProgressContext';

export function RoboForgeLogo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="rfLogoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="55%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="32" height="32" rx="10" fill="url(#rfLogoGrad)" />
        <rect x="9" y="12" width="18" height="14" rx="5" fill="#FFFFFF" />
        <circle cx="14.5" cy="19" r="2.2" fill="#4C1D95" />
        <circle cx="21.5" cy="19" r="2.2" fill="#0EA5E9" />
        <line x1="18" y1="12" x2="18" y2="7.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="18" cy="7" r="2" fill="#FDE047" />
      </svg>
      <span className={`font-display font-bold text-lg tracking-tight ${light ? 'text-white' : 'text-[#1E1538]'}`}>
        RoboForge
      </span>
    </span>
  );
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Learn', route: 'learn' },
  { label: 'Components', route: 'components' },
  { label: 'Build Lab', route: 'build-lab' },
  { label: 'Projects', route: 'projects' },
  { label: 'Code Lab', route: 'code-lab' },
  { label: 'Progress', route: 'progress' },
  { label: 'About', route: 'about' },
];

function isNavActive(current: PageRoute, item: PageRoute): boolean {
  if (current === item) return true;
  if (current === 'component-detail' && item === 'components') return true;
  if (current === 'project-detail' && item === 'projects') return true;
  return false;
}

export function Navbar({
  route,
  onNavigate,
}: {
  route: PageRoute;
  onNavigate: (r: PageRoute) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, progress, logout } = useProgress();

  const handleGo = (r: PageRoute) => {
    setMobileOpen(false);
    onNavigate(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 glass-surface border-b border-violet-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleGo('home')}
          className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
        >
          <RoboForgeLogo />
        </button>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(route, item.route);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleGo(item.route)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-violet-700 font-semibold'
                    : 'text-slate-600 hover:text-violet-700'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={() => handleGo('progress')}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-violet-100/80 hover:bg-violet-200/80 text-violet-900 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={progress.displayName}
                  referrerPolicy="no-referrer"
                  className="w-5 h-5 rounded-full object-cover"
                />
              ) : (
                <User className="w-4 h-4" />
              )}
              <span className="max-w-[100px] truncate">{progress.displayName}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleGo('login')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-sm shadow-violet-600/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <User className="w-3.5 h-3.5" />
              Sign In
            </button>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-violet-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-violet-100 px-4 py-4 shadow-xl">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(route, item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleGo(item.route)}
                  className={`text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-violet-600 text-white font-semibold'
                      : 'text-slate-700 hover:bg-violet-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-violet-100 flex items-center justify-between gap-2">
            {user ? (
              <>
                <span className="text-xs text-slate-600 truncate">
                  Signed in as <strong>{progress.displayName}</strong>
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    await logout();
                    setMobileOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => handleGo('login')}
                className="w-full py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold cursor-pointer"
              >
                Sign in with Google
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const go = (r: PageRoute) => {
    onNavigate(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <footer className="bg-[#1A0E38] text-violet-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <RoboForgeLogo light />
            <p className="mt-4 text-sm text-violet-200/80 max-w-md leading-relaxed">
              Learn. Build. Code. Create. An interactive engineering platform guiding students from
              basic electronics and Arduino code to working autonomous robots.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-violet-300/80">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-pink-400" />
                23 Structured Lessons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-sky-400" />
                26 Components
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-orange-400" />
                9 Full Robot Builds
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white text-sm mb-3">Platform</h3>
            <ul className="space-y-2.5 text-sm text-violet-200/80">
              <li><button type="button" onClick={() => go('learn')} className="hover:text-white transition-colors cursor-pointer">Learn Robotics</button></li>
              <li><button type="button" onClick={() => go('components')} className="hover:text-white transition-colors cursor-pointer">Components Library</button></li>
              <li><button type="button" onClick={() => go('build-lab')} className="hover:text-white transition-colors cursor-pointer">Build Lab</button></li>
              <li><button type="button" onClick={() => go('projects')} className="hover:text-white transition-colors cursor-pointer">Robot Projects</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white text-sm mb-3">Student Tools</h3>
            <ul className="space-y-2.5 text-sm text-violet-200/80">
              <li><button type="button" onClick={() => go('code-lab')} className="hover:text-white transition-colors cursor-pointer">Code Lab</button></li>
              <li><button type="button" onClick={() => go('progress')} className="hover:text-white transition-colors cursor-pointer">My Progress</button></li>
              <li><button type="button" onClick={() => go('about')} className="hover:text-white transition-colors cursor-pointer">About Us</button></li>
              <li><button type="button" onClick={() => go('login')} className="hover:text-white transition-colors cursor-pointer">Student Account</button></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-violet-300/70">
          <p>© {new Date().getFullYear()} RoboForge Engineering Education Platform.</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-orange-300" />
              Built for hands-on robotics labs
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Github className="w-3.5 h-3.5" />
              Open Curriculum Reference
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
