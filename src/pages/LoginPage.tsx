import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  Lock,
  AlertCircle,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Globe,
} from 'lucide-react';
import { ASSETS } from '../data/assets';
import { PageRoute } from '../types';
import { useProgress } from '../context/ProgressContext';
import firebaseConfig from '../../firebase-applet-config.json';

function isRawIpAddress(host: string): boolean {
  const ipv4 = /^\d{1,3}(\.\d{1,3}){3}$/;
  const ipv6 = /^\[?[a-fA-F0-9:]+\]?$/;
  return ipv4.test(host) || (host.includes(':') && ipv6.test(host));
}

export function LoginPage({ onNavigate }: { onNavigate: (r: PageRoute) => void }) {
  const { user, signInWithGoogle, authError, authErrorCode, clearAuthError, progress } =
    useProgress();
  const [showDomainSetup, setShowDomainSetup] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const currentHostname = typeof window !== 'undefined' ? window.location.hostname : '';
  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  const usingRawIp = isRawIpAddress(currentHostname);

  useEffect(() => {
    if (
      authErrorCode === 'auth/unauthorized-domain' ||
      authErrorCode === 'auth/operation-not-allowed'
    ) {
      setShowDomainSetup(true);
    }
  }, [authErrorCode]);

  const handleSignIn = async () => {
    clearAuthError();
    const ok = await signInWithGoogle();
    if (ok) onNavigate('progress');
  };

  const copyValue = async (field: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedField(field);
        setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000);
      } catch {
        // Clipboard unavailable in this context
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="forge-card rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 hero-gradient p-8 text-white flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-pink-300 mb-2">Student Account</p>
            <h1 className="font-display font-bold text-3xl leading-tight">
              Save your robotics progress everywhere
            </h1>
            <p className="mt-3 text-sm text-violet-100/90 leading-relaxed">
              Sign in securely with Google to back up completed lessons, Build Lab steps, quiz scores,
              streaks, and bookmarked robot builds in Firestore.
            </p>
          </div>
          <div className="mt-8 rounded-2xl overflow-hidden border border-white/15 aspect-square max-w-[220px]">
            <img
              src={ASSETS.mascotHero}
              alt="RoboForge mascot"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          {user ? (
            <div>
              <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-sm mb-2">
                <CheckCircle2 className="w-5 h-5" />
                Signed in
              </div>
              <h2 className="font-display font-bold text-2xl text-[#1E1538]">
                Welcome back, {progress.displayName}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{progress.email}</p>
              <button
                type="button"
                onClick={() => onNavigate('progress')}
                className="mt-6 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold cursor-pointer"
              >
                Open My Progress Dashboard
              </button>
            </div>
          ) : (
            <div>
              <h2 className="font-display font-bold text-2xl text-[#1E1538]">
                Sign in to RoboForge
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Your existing guest progress ({progress.completedLessons.length} lessons,{' '}
                {progress.completedSteps.length} Build Lab steps) automatically transfers into your
                account on your first sign-in.
              </p>

              {authError && (
                <div className="mt-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleSignIn}
                className="mt-6 w-full py-3.5 px-5 rounded-xl bg-[#1E1538] hover:bg-violet-900 text-white font-semibold text-sm flex items-center justify-center gap-3 shadow-md transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 10.2v3.9h5.4c-.2 1.2-.9 2.3-2 3l3.2 2.5c1.9-1.7 3-4.3 3-7.3 0-.7-.1-1.4-.2-2.1H12z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2.1 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6C4.7 19.8 8.1 22 12 22z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1C2.4 8.8 2 10.4 2 12s.4 3.2 1.1 4.6L6.4 14z"
                  />
                  <path
                    fill="#4285F4"
                    d="M12 5.9c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 2.8 14.7 2 12 2 8.1 2 4.7 4.2 3.1 7.4L6.4 10c.8-2.3 3-4.1 5.6-4.1z"
                  />
                </svg>
                Continue with Google
              </button>

              <div className="mt-6 space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-violet-600" />
                  <span>Cloud sync across devices powered by Firebase</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-violet-600" />
                  <span>Owner-only access protecting your email and learning history</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-violet-100">
                <button
                  type="button"
                  onClick={() => setShowDomainSetup((prev) => !prev)}
                  className="w-full flex items-center justify-between text-xs font-semibold text-slate-700 hover:text-violet-700 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Globe className="w-4 h-4 text-violet-600" />
                    Google Sign-In authorized domain &amp; origin setup
                  </span>
                  {showDomainSetup ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {showDomainSetup && (
                  <div className="mt-3 p-4 rounded-2xl bg-[#FAF8FF] border border-violet-200/80 space-y-3 text-xs text-slate-600">
                    <p className="leading-relaxed">
                      Google Sign-In uses authorized <strong className="text-[#1E1538]">domains</strong>{' '}
                      (not generated IP addresses). Copy the values below if you need to allow this
                      app in your Firebase Console or Google Cloud OAuth settings.
                    </p>

                    {usingRawIp && (
                      <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 leading-relaxed">
                        You are currently opening this app via an IP address (
                        <span className="font-mono">{currentHostname}</span>). Google OAuth
                        requires a domain name or <span className="font-mono">localhost</span> /{' '}
                        <span className="font-mono">127.0.0.1</span> to complete Google login.
                      </div>
                    )}

                    <div className="space-y-2">
                      <div>
                        <span className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Authorized Domain (Firebase Authentication → Settings → Authorized domains)
                        </span>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 min-w-0 truncate px-3 py-2 rounded-lg bg-white border border-violet-200 font-mono text-[11px] text-[#1E1538]">
                            {currentHostname || 'Unavailable'}
                          </code>
                          <button
                            type="button"
                            onClick={() => copyValue('domain', currentHostname)}
                            disabled={!currentHostname}
                            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-[11px] font-semibold shrink-0 cursor-pointer"
                          >
                            {copiedField === 'domain' ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Authorized JavaScript Origin (Google Cloud → OAuth 2.0 Client ID)
                        </span>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 min-w-0 truncate px-3 py-2 rounded-lg bg-white border border-violet-200 font-mono text-[11px] text-[#1E1538]">
                            {currentOrigin || 'Unavailable'}
                          </code>
                          <button
                            type="button"
                            onClick={() => copyValue('origin', currentOrigin)}
                            disabled={!currentOrigin}
                            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-[11px] font-semibold shrink-0 cursor-pointer"
                          >
                            {copiedField === 'origin' ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Firebase Project ID
                        </span>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 min-w-0 truncate px-3 py-2 rounded-lg bg-white border border-violet-200 font-mono text-[11px] text-[#1E1538]">
                            {firebaseConfig.projectId}
                          </code>
                          <button
                            type="button"
                            onClick={() => copyValue('project', firebaseConfig.projectId)}
                            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-white border border-violet-200 hover:border-violet-400 text-violet-800 text-[11px] font-semibold shrink-0 cursor-pointer"
                          >
                            {copiedField === 'project' ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="mt-5 text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
              >
                Or continue exploring as a guest →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
