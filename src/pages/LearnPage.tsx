import React, { useMemo, useState, useEffect } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lightbulb,
  Wrench,
  HelpCircle,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { DifficultyLevel } from '../types';
import { LessonDiagram } from '../components/RoboticsDiagrams';
import { useProgress } from '../context/ProgressContext';

const LEVELS: DifficultyLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

export function LearnPage({
  initialLevel = 'Beginner',
}: {
  initialLevel?: DifficultyLevel;
}) {
  const { progress, toggleLessonComplete, recordQuizAttempt } = useProgress();
  const [activeLevel, setActiveLevel] = useState<DifficultyLevel>(initialLevel);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(() => {
    const first = LESSONS.find((l) => l.level === initialLevel);
    return first?.id || LESSONS[0].id;
  });
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setActiveLevel(initialLevel);
    const first = LESSONS.find((l) => l.level === initialLevel);
    if (first) {
      setSelectedLessonId(first.id);
      setQuizAnswers({});
      setQuizSubmitted(false);
    }
  }, [initialLevel]);

  const filteredLessons = useMemo(
    () => LESSONS.filter((l) => l.level === activeLevel),
    [activeLevel]
  );

  const currentLesson =
    LESSONS.find((l) => l.id === selectedLessonId) || filteredLessons[0] || LESSONS[0];
  const currentGlobalIndex = LESSONS.findIndex((l) => l.id === currentLesson.id);
  const isCompleted = progress.completedLessons.includes(currentLesson.id);

  const handleSelectLesson = (id: string) => {
    setSelectedLessonId(id);
    const match = LESSONS.find((l) => l.id === id);
    if (match) setActiveLevel(match.level);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleLevelSwitch = (lvl: DifficultyLevel) => {
    setActiveLevel(lvl);
    const first = LESSONS.find((l) => l.level === lvl);
    if (first) handleSelectLesson(first.id);
  };

  const handleSubmitQuiz = async () => {
    if (Object.keys(quizAnswers).length < currentLesson.quiz.length) return;
    let correct = 0;
    currentLesson.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) correct += 1;
    });
    const score = Math.round((correct / currentLesson.quiz.length) * 100);
    setQuizSubmitted(true);
    await recordQuizAttempt({
      lessonId: currentLesson.id,
      lessonTitle: currentLesson.title,
      score,
      correctCount: correct,
      totalQuestions: currentLesson.quiz.length,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold text-violet-700 mb-1">Structured Curriculum</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#1E1538]">
            Learn Robotics
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Progress from core electronics and Ohm’s Law to wireless IoT control, robotic arms,
            and autonomous multi-sensor navigation.
          </p>
        </div>
        <div className="text-sm text-slate-600 tabular-nums shrink-0">
          Completed:{' '}
          <strong className="text-violet-700">
            {progress.completedLessons.length} / {LESSONS.length}
          </strong>{' '}
          lessons
        </div>
      </div>

      {/* Level Segmented Tabs */}
      <div className="inline-flex flex-wrap gap-1.5 p-1.5 bg-violet-100/80 rounded-2xl mb-8">
        {LEVELS.map((lvl) => {
          const total = LESSONS.filter((l) => l.level === lvl).length;
          const done = LESSONS.filter(
            (l) => l.level === lvl && progress.completedLessons.includes(l.id)
          ).length;
          const active = activeLevel === lvl;
          return (
            <button
              key={lvl}
              type="button"
              onClick={() => handleLevelSwitch(lvl)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap tabular-nums ${
                active
                  ? 'bg-white text-violet-800 shadow-sm'
                  : 'text-slate-600 hover:text-violet-800'
              }`}
            >
              {lvl} ({done}/{total})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Sidebar Lesson List */}
        <aside className="lg:col-span-4 forge-card rounded-3xl p-4">
          <div className="px-3 py-2 text-xs font-semibold text-slate-500">
            {activeLevel} Modules · {filteredLessons.length} lessons
          </div>
          <div className="mt-1 space-y-1">
            {filteredLessons.map((lesson) => {
              const done = progress.completedLessons.includes(lesson.id);
              const active = lesson.id === currentLesson.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectLesson(lesson.id)}
                  className={`w-full text-left flex items-start gap-3 px-3.5 py-3 rounded-2xl transition-colors cursor-pointer ${
                    active
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'hover:bg-violet-50 text-[#1E1538]'
                  }`}
                >
                  <span className="mt-0.5 shrink-0">
                    {done ? (
                      <CheckCircle2
                        className={`w-4 h-4 ${active ? 'text-emerald-300' : 'text-emerald-600'}`}
                      />
                    ) : (
                      <Circle className={`w-4 h-4 ${active ? 'text-violet-200' : 'text-slate-300'}`} />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold leading-snug">
                      {lesson.order}. {lesson.title}
                    </div>
                    <div
                      className={`text-xs mt-1 tabular-nums ${
                        active ? 'text-violet-100' : 'text-slate-500'
                      }`}
                    >
                      {lesson.durationMinutes} min read
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Lesson Reader */}
        <article className="lg:col-span-8 forge-card rounded-3xl p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-violet-100">
            <div>
              <div className="text-xs text-slate-500 flex items-center gap-2 mb-2 tabular-nums">
                <span className="font-semibold text-violet-700">{currentLesson.level}</span>
                <span aria-hidden="true">·</span>
                <span>Lesson {currentLesson.order} of {LESSONS.length}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {currentLesson.durationMinutes} min
                </span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E1538]">
                {currentLesson.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => toggleLessonComplete(currentLesson.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isCompleted
                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                  : 'bg-violet-600 text-white hover:bg-violet-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Completed' : 'Mark Complete'}
            </button>
          </div>

          {/* Definition */}
          <div className="mt-6 p-5 rounded-2xl bg-violet-50/80 border border-violet-200/60">
            <h3 className="text-xs font-semibold text-violet-800 mb-1.5">Definition</h3>
            <p className="text-sm sm:text-[15px] text-[#1E1538] leading-relaxed">
              {currentLesson.definition}
            </p>
          </div>

          {/* Simple Explanation */}
          <div className="mt-7">
            <h3 className="font-display font-bold text-lg text-[#1E1538] mb-2">
              Simple explanation
            </h3>
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              {currentLesson.simpleExplanation}
            </p>
          </div>

          {/* Technical Diagram */}
          <div className="mt-7">
            <h3 className="font-display font-bold text-lg text-[#1E1538] mb-3">
              Visual concept diagram
            </h3>
            <div className="rounded-2xl overflow-hidden border border-violet-200/70">
              <LessonDiagram type={currentLesson.diagramType} />
            </div>
          </div>

          {/* Why Used & How It Works */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-200/60">
              <h3 className="font-display font-semibold text-base text-sky-900 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-sky-600" />
                Why it is used
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {currentLesson.whyUsed.map((point, idx) => (
                  <li key={idx} className="leading-relaxed flex gap-2">
                    <span className="text-sky-600 font-bold">·</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-pink-50/50 border border-pink-200/60">
              <h3 className="font-display font-semibold text-base text-pink-900 mb-3 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-pink-600" />
                How it works
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {currentLesson.howItWorks.map((point, idx) => (
                  <li key={idx} className="leading-relaxed flex gap-2">
                    <span className="text-pink-600 font-bold tabular-nums">{idx + 1}.</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Practical Example */}
          <div className="mt-8 p-5 rounded-2xl bg-orange-50/70 border border-orange-200/70">
            <div className="text-xs font-semibold text-orange-800 mb-1">Practical Example</div>
            <h4 className="font-display font-bold text-lg text-[#1E1538]">
              {currentLesson.practicalExample.title}
            </h4>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              {currentLesson.practicalExample.description}
            </p>
            {currentLesson.practicalExample.formulaOrSpec && (
              <div className="mt-3 px-3.5 py-2 rounded-xl bg-white border border-orange-200/80 font-mono text-xs text-orange-900 inline-block">
                {currentLesson.practicalExample.formulaOrSpec}
              </div>
            )}
          </div>

          {/* Quick Check Quiz */}
          <div className="mt-9 pt-8 border-t border-violet-100">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="w-5 h-5 text-violet-600" />
              <h3 className="font-display font-bold text-lg text-[#1E1538]">
                Lesson Quick Check
              </h3>
            </div>
            <div className="space-y-5">
              {currentLesson.quiz.map((q, qIdx) => {
                const picked = quizAnswers[qIdx];
                return (
                  <div key={qIdx} className="p-5 rounded-2xl bg-[#FAF8FF] border border-violet-200/60">
                    <p className="text-sm font-semibold text-[#1E1538] mb-3">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = picked === optIdx;
                        const isRight = optIdx === q.correctIndex;
                        let style =
                          'bg-white border-violet-200/70 text-slate-700 hover:border-violet-400';
                        if (quizSubmitted) {
                          if (isRight) style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                          else if (isPicked && !isRight) style = 'bg-rose-50 border-rose-400 text-rose-800';
                        } else if (isPicked) {
                          style = 'bg-violet-600 border-violet-600 text-white font-semibold';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))}
                            className={`text-left px-4 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer disabled:cursor-default ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                        <strong>Explanation:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {!quizSubmitted ? (
                <button
                  type="button"
                  disabled={Object.keys(quizAnswers).length < currentLesson.quiz.length}
                  onClick={handleSubmitQuiz}
                  className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Submit Quiz Score
                </button>
              ) : (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-emerald-700">
                    Score recorded!{' '}
                    {
                      currentLesson.quiz.filter((q, idx) => quizAnswers[idx] === q.correctIndex)
                        .length
                    }{' '}
                    / {currentLesson.quiz.length} correct
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
                  >
                    Retake Quiz
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Previous / Next Navigation */}
          <div className="mt-9 pt-6 border-t border-violet-100 flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={currentGlobalIndex <= 0}
              onClick={() => {
                if (currentGlobalIndex > 0) handleSelectLesson(LESSONS[currentGlobalIndex - 1].id);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-100 hover:bg-violet-200 disabled:opacity-40 text-violet-900 text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Lesson
            </button>
            <button
              type="button"
              disabled={currentGlobalIndex >= LESSONS.length - 1}
              onClick={() => {
                if (currentGlobalIndex < LESSONS.length - 1)
                  handleSelectLesson(LESSONS[currentGlobalIndex + 1].id);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              Next Lesson
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
