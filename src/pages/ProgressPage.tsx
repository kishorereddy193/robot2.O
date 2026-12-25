import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Flame,
  Wrench,
  CheckCircle2,
  Bookmark,
  LogOut,
  Save,
  User,
  RotateCcw,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { LESSONS } from '../data/lessons';
import { PROJECTS } from '../data/projects';
import { DifficultyLevel, PageRoute } from '../types';
import { useProgress } from '../context/ProgressContext';

export function ProgressPage({
  onNavigate,
  onOpenProject,
  onOpenBuildLab,
}: {
  onNavigate: (r: PageRoute) => void;
  onOpenProject: (id: string) => void;
  onOpenBuildLab: (id: string) => void;
}) {
  const {
    user,
    progress,
    quizAttempts,
    logout,
    updateProfileInfo,
    resetLocalProgress,
  } = useProgress();

  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(progress.displayName);
  const [draftBio, setDraftBio] = useState(progress.bio);
  const [draftLevel, setDraftLevel] = useState<DifficultyLevel>(progress.experienceLevel);
  const [saveNotice, setSaveNotice] = useState(false);

  const totalItems = LESSONS.length + PROJECTS.length;
  const completedItems = progress.completedLessons.length + progress.completedProjects.length;
  const overallPct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  const avgQuiz =
    progress.quizCount > 0 ? Math.round(progress.quizScoreTotal / progress.quizCount) : 0;

  const levelData = (['Beginner', 'Intermediate', 'Advanced', 'Expert'] as DifficultyLevel[]).map(
    (level, i) => {
      const total = LESSONS.filter((l) => l.level === level).length;
      const done = LESSONS.filter(
        (l) => l.level === level && progress.completedLessons.includes(l.id)
      ).length;
      const colors = ['#0EA5E9', '#7C3AED', '#EC4899', '#F97316'];
      return {
        level,
        done,
        total,
        pct: total > 0 ? Math.round((done / total) * 100) : 0,
        color: colors[i],
      };
    }
  );

  const badges = [
    {
      title: 'First Circuit Scholar',
      desc: 'Complete at least 1 lesson.',
      unlocked: progress.completedLessons.length >= 1,
    },
    {
      title: 'Workbench Starter',
      desc: 'Check off 3 Build Lab steps.',
      unlocked: progress.completedSteps.length >= 3,
    },
    {
      title: 'Quiz Ace',
      desc: 'Record a quiz score of 100%.',
      unlocked: quizAttempts.some((q) => q.score === 100),
    },
    {
      title: 'Robot Builder',
      desc: 'Complete 1 full robot project.',
      unlocked: progress.completedProjects.length >= 1,
    },
    {
      title: 'Streak Engineer',
      desc: 'Reach a 3-day learning streak.',
      unlocked: progress.streakDays >= 3,
    },
    {
      title: 'Curriculum Explorer',
      desc: 'Complete 6 or more lessons.',
      unlocked: progress.completedLessons.length >= 6,
    },
  ];

  const savedProjectObjects = PROJECTS.filter((p) => progress.savedProjects.includes(p.id));

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfileInfo({
      displayName: draftName,
      bio: draftBio,
      experienceLevel: draftLevel,
    });
    setEditing(false);
    setSaveNotice(true);
    setTimeout(() => setSaveNotice(false), 2200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Banner Header */}
      <div className="hero-gradient text-white rounded-3xl p-7 sm:p-9 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center overflow-hidden shrink-0">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={progress.displayName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-8 h-8 text-white" />
            )}
          </div>
          <div>
            <p className="text-xs font-semibold text-pink-200">
              {user ? 'Cloud Synced Student Profile' : 'Guest Mode (Saved in Browser)'}
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl mt-0.5">
              {progress.displayName}
            </h1>
            <p className="text-sm text-violet-100/90 mt-1 max-w-xl">{progress.bio}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!user ? (
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white text-xs font-semibold cursor-pointer"
            >
              Sign in to Sync Cloud
            </button>
          ) : (
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass-dark hover:bg-white/15 text-white text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setDraftName(progress.displayName);
              setDraftBio(progress.bio);
              setDraftLevel(progress.experienceLevel);
              setEditing((prev) => !prev);
            }}
            className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer"
          >
            {editing ? 'Cancel Edit' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {/* Inline Profile Editor */}
      {editing && (
        <form onSubmit={handleSaveProfile} className="forge-card rounded-3xl p-6 mb-8 space-y-4">
          <h2 className="font-display font-bold text-lg text-[#1E1538]">Update profile details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Display Name</label>
              <input
                type="text"
                maxLength={80}
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-violet-200 text-sm focus:border-violet-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Target Level</label>
              <select
                value={draftLevel}
                onChange={(e) => setDraftLevel(e.target.value as DifficultyLevel)}
                className="w-full px-4 py-2.5 rounded-xl border border-violet-200 text-sm bg-white focus:border-violet-500 outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Learning Goal</label>
            <input
              type="text"
              maxLength={240}
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-violet-200 text-sm focus:border-violet-500 outline-none"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
            {!user && (
              <button
                type="button"
                onClick={resetLocalProgress}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Local Data
              </button>
            )}
          </div>
        </form>
      )}
      {saveNotice && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
          Profile updated successfully.
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="forge-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-violet-600 mb-2">
            <span className="text-xs font-semibold text-slate-500">Overall Progress</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="font-display font-bold text-3xl text-[#1E1538] tabular-nums">
            {overallPct}%
          </div>
          <div className="mt-3 h-2 rounded-full bg-violet-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-600 to-pink-500"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>

        <div className="forge-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-sky-600 mb-2">
            <span className="text-xs font-semibold text-slate-500">Lessons Done</span>
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="font-display font-bold text-3xl text-[#1E1538] tabular-nums">
            {progress.completedLessons.length}
            <span className="text-base font-medium text-slate-400"> / {LESSONS.length}</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">{progress.experienceLevel} track</p>
        </div>

        <div className="forge-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-orange-500 mb-2">
            <span className="text-xs font-semibold text-slate-500">Learning Streak</span>
            <Flame className="w-4 h-4" />
          </div>
          <div className="font-display font-bold text-3xl text-[#1E1538] tabular-nums">
            {progress.streakDays}
            <span className="text-base font-medium text-slate-400"> days</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {progress.completedSteps.length} Build Lab steps done
          </p>
        </div>

        <div className="forge-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-pink-500 mb-2">
            <span className="text-xs font-semibold text-slate-500">Quiz Average</span>
            <Award className="w-4 h-4" />
          </div>
          <div className="font-display font-bold text-3xl text-[#1E1538] tabular-nums">
            {progress.quizCount > 0 ? `${avgQuiz}%` : '—'}
          </div>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            {progress.quizCount} quizzes taken · {progress.completedProjects.length} robots built
          </p>
        </div>
      </div>

      {/* Chart + Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-8">
        <div className="lg:col-span-7 forge-card rounded-3xl p-6">
          <h2 className="font-display font-bold text-xl text-[#1E1538] mb-1">
            Completion by curriculum level
          </h2>
          <p className="text-xs text-slate-500 mb-6">
            Percentage of lessons finished in each robotics tier
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={levelData} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
                <XAxis dataKey="level" tick={{ fill: '#475569', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip
                  formatter={(value: unknown) => [`${value}%`, 'Completed']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #DDD6FE' }}
                />
                <Bar dataKey="pct" radius={[10, 10, 4, 4]} barSize={44}>
                  {levelData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 forge-card rounded-3xl p-6">
          <h2 className="font-display font-bold text-xl text-[#1E1538] mb-4">
            Achievement badges
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {badges.map((b) => (
              <div
                key={b.title}
                className={`p-3.5 rounded-2xl border transition-colors ${
                  b.unlocked
                    ? 'bg-violet-50 border-violet-300'
                    : 'bg-slate-50 border-slate-200/70 opacity-65'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E1538]">
                  <Award
                    className={`w-4 h-4 shrink-0 ${
                      b.unlocked ? 'text-orange-500' : 'text-slate-400'
                    }`}
                  />
                  <span className="truncate">{b.title}</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Saved Projects + Quiz History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        <div className="forge-card rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-xl text-[#1E1538] flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-pink-500" />
              Saved projects
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
            >
              Browse all
            </button>
          </div>
          {savedProjectObjects.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">
              Bookmark any robot from the Projects page to jump right back into its Build Lab here.
            </p>
          ) : (
            <div className="space-y-3">
              {savedProjectObjects.map((p) => {
                const stepsDone = p.steps.filter((s) =>
                  progress.completedSteps.includes(`${p.id}:${s.stepNumber}`)
                ).length;
                return (
                  <div
                    key={p.id}
                    className="p-4 rounded-2xl bg-[#FAF8FF] border border-violet-100 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-[#1E1538] truncate">{p.title}</div>
                      <div className="text-xs text-slate-500 tabular-nums mt-0.5">
                        {p.level} · {stepsDone}/10 steps
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenProject(p.id)}
                        className="px-3 py-1.5 rounded-lg bg-white border border-violet-200 text-xs font-semibold text-violet-800 cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenBuildLab(p.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        <Wrench className="w-3 h-3" />
                        Lab
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="forge-card rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-xl text-[#1E1538]">Recent quiz scores</h2>
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
            >
              Take a quiz
            </button>
          </div>
          {quizAttempts.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">
              No quizzes recorded yet. Finish any Quick Check at the bottom of a lesson in Learn
              Robotics.
            </p>
          ) : (
            <div className="divide-y divide-violet-100">
              {quizAttempts.slice(0, 6).map((q, idx) => (
                <div key={q.id || idx} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#1E1538] truncate">
                      {q.lessonTitle}
                    </div>
                    <div className="text-xs text-slate-500 tabular-nums">
                      {q.correctCount}/{q.totalQuestions} correct · {q.createdAt || 'Today'}
                    </div>
                  </div>
                  <span
                    className={`font-display font-bold text-base tabular-nums shrink-0 ${
                      q.score >= 80
                        ? 'text-emerald-600'
                        : q.score >= 50
                        ? 'text-amber-600'
                        : 'text-rose-600'
                    }`}
                  >
                    {q.score}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
