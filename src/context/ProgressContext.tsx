import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  addDoc,
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import { DifficultyLevel, QuizAttemptRecord, UserProgressData } from '../types';

const STORAGE_KEY = 'roboforge_local_progress_v1';
const QUIZ_STORAGE_KEY = 'roboforge_local_quizzes_v1';

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function defaultProgress(): UserProgressData {
  return {
    displayName: 'Guest Builder',
    email: '',
    bio: 'Exploring robotics from fundamentals to working prototypes.',
    experienceLevel: 'Beginner',
    completedLessons: [],
    completedProjects: [],
    savedProjects: ['obstacle-avoiding'],
    completedSteps: [],
    streakDays: 1,
    lastActiveDate: todayIsoDate(),
    quizScoreTotal: 0,
    quizCount: 0,
  };
}

function loadLocalProgress(): UserProgressData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return { ...defaultProgress(), ...parsed };
  } catch {
    return defaultProgress();
  }
}

function loadLocalQuizzes(): QuizAttemptRecord[] {
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function nextStreak(current: number, lastDate: string): { streakDays: number; lastActiveDate: string } {
  const today = todayIsoDate();
  if (lastDate === today) return { streakDays: Math.max(1, current), lastActiveDate: today };
  if (lastDate === getYesterdayIsoDate()) return { streakDays: current + 1, lastActiveDate: today };
  return { streakDays: 1, lastActiveDate: today };
}

interface ProgressContextValue {
  user: User | null;
  authReady: boolean;
  progress: UserProgressData;
  quizAttempts: QuizAttemptRecord[];
  isSyncing: boolean;
  authError: string | null;
  authErrorCode: string | null;
  signInWithGoogle: () => Promise<boolean>;
  logout: () => Promise<void>;
  clearAuthError: () => void;
  toggleLessonComplete: (lessonId: string) => Promise<void>;
  toggleProjectComplete: (projectId: string) => Promise<void>;
  toggleProjectSaved: (projectId: string) => Promise<void>;
  toggleBuildStep: (projectId: string, stepNumber: number) => Promise<void>;
  recordQuizAttempt: (attempt: Omit<QuizAttemptRecord, 'id' | 'createdAt'>) => Promise<void>;
  updateProfileInfo: (updates: { displayName: string; bio: string; experienceLevel: DifficultyLevel }) => Promise<void>;
  resetLocalProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [progress, setProgress] = useState<UserProgressData>(loadLocalProgress);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptRecord[]>(loadLocalQuizzes);
  const [isSyncing, setIsSyncing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authErrorCode, setAuthErrorCode] = useState<string | null>(null);

  const persistLocal = useCallback((next: UserProgressData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const fetchCloudUser = useCallback(async (firebaseUser: User) => {
    setIsSyncing(true);
    const userPath = `users/${firebaseUser.uid}`;
    const userRef = doc(db, 'users', firebaseUser.uid);

    try {
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        const data = snap.data();
        const loaded: UserProgressData = {
          displayName: typeof data.displayName === 'string' ? data.displayName : firebaseUser.displayName || 'RoboForge Student',
          email: typeof data.email === 'string' ? data.email : firebaseUser.email || '',
          photoURL: typeof data.photoURL === 'string' ? data.photoURL : firebaseUser.photoURL || '',
          bio: typeof data.bio === 'string' ? data.bio : 'Building my first autonomous robots.',
          experienceLevel: (['Beginner', 'Intermediate', 'Advanced', 'Expert'].includes(data.experienceLevel)
            ? data.experienceLevel
            : 'Beginner') as DifficultyLevel,
          completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons.slice(0, 40) : [],
          completedProjects: Array.isArray(data.completedProjects) ? data.completedProjects.slice(0, 20) : [],
          savedProjects: Array.isArray(data.savedProjects) ? data.savedProjects.slice(0, 20) : [],
          completedSteps: Array.isArray(data.completedSteps) ? data.completedSteps.slice(0, 150) : [],
          streakDays: typeof data.streakDays === 'number' ? data.streakDays : 1,
          lastActiveDate: typeof data.lastActiveDate === 'string' ? data.lastActiveDate : todayIsoDate(),
          quizScoreTotal: typeof data.quizScoreTotal === 'number' ? data.quizScoreTotal : 0,
          quizCount: typeof data.quizCount === 'number' ? data.quizCount : 0,
        };
        setProgress(loaded);
      } else {
        const local = loadLocalProgress();
        const streak = nextStreak(local.streakDays, local.lastActiveDate);
        const created: UserProgressData = {
          displayName: (firebaseUser.displayName || local.displayName || 'RoboForge Student').slice(0, 80),
          email: (firebaseUser.email || '').slice(0, 160),
          photoURL: (firebaseUser.photoURL || '').slice(0, 500),
          bio: local.bio.slice(0, 240),
          experienceLevel: local.experienceLevel,
          completedLessons: local.completedLessons.slice(0, 40),
          completedProjects: local.completedProjects.slice(0, 20),
          savedProjects: local.savedProjects.slice(0, 20),
          completedSteps: local.completedSteps.slice(0, 150),
          streakDays: streak.streakDays,
          lastActiveDate: streak.lastActiveDate,
          quizScoreTotal: local.quizScoreTotal,
          quizCount: local.quizCount,
        };
        await setDoc(userRef, {
          uid: firebaseUser.uid,
          displayName: created.displayName,
          email: created.email,
          photoURL: created.photoURL || '',
          bio: created.bio,
          experienceLevel: created.experienceLevel,
          completedLessons: created.completedLessons,
          completedProjects: created.completedProjects,
          savedProjects: created.savedProjects,
          completedSteps: created.completedSteps,
          streakDays: created.streakDays,
          lastActiveDate: created.lastActiveDate,
          quizScoreTotal: created.quizScoreTotal,
          quizCount: created.quizCount,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setProgress(created);
      }

      const attemptsRef = collection(db, 'users', firebaseUser.uid, 'quizAttempts');
      const q = query(attemptsRef, orderBy('createdAt', 'desc'), limit(25));
      const attemptsSnap = await getDocs(q);
      const list: QuizAttemptRecord[] = attemptsSnap.docs.map((d) => {
        const val = d.data();
        return {
          id: d.id,
          lessonId: String(val.lessonId || ''),
          lessonTitle: String(val.lessonTitle || ''),
          score: Number(val.score || 0),
          correctCount: Number(val.correctCount || 0),
          totalQuestions: Number(val.totalQuestions || 0),
          createdAt: val.createdAt?.toDate ? val.createdAt.toDate().toISOString().slice(0, 10) : todayIsoDate(),
        };
      });
      setQuizAttempts(list);
    } catch (error) {
      console.warn('Could not sync cloud profile:', error);
      setAuthError('Signed in, but cloud progress sync hit a temporary issue.');
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        await fetchCloudUser(firebaseUser);
      } else {
        setProgress(loadLocalProgress());
        setQuizAttempts(loadLocalQuizzes());
      }
      setAuthReady(true);
    });
    return unsub;
  }, [fetchCloudUser]);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthError(null);
    setAuthErrorCode(null);
    try {
      await signInWithPopup(auth, googleProvider);
      return true;
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      const msg = err instanceof Error ? err.message : 'Sign-in could not be completed.';
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      setAuthErrorCode(code || null);
      if (code === 'auth/popup-closed-by-user' || msg.includes('popup-closed-by-user')) {
        setAuthError('Sign-in popup was closed before completing.');
      } else if (code === 'auth/popup-blocked' || msg.includes('popup-blocked')) {
        setAuthError('Your browser blocked the sign-in popup. Please allow popups for this site.');
      } else if (code === 'auth/unauthorized-domain' || msg.includes('unauthorized-domain')) {
        setAuthError(
          `This domain (${host || 'current host'}) is not authorized for Google Sign-In. Add it in Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else if (code === 'auth/operation-not-allowed' || msg.includes('operation-not-allowed')) {
        setAuthError(
          'Google Sign-In is disabled for this Firebase project. Enable Google under Firebase Console → Authentication → Sign-in method.'
        );
      } else if (code === 'auth/network-request-failed' || msg.includes('network-request-failed')) {
        setAuthError('Network error while reaching Google Sign-In. Check your connection and try again.');
      } else if (code === 'auth/cancelled-popup-request' || msg.includes('cancelled-popup-request')) {
        setAuthError('A previous sign-in popup was cancelled. Click Continue with Google once to try again.');
      } else {
        setAuthError(
          `Unable to sign in with Google right now${code ? ` (${code})` : ''}. Please check your authorized domain settings and try again.`
        );
      }
      return false;
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    setAuthError(null);
    setAuthErrorCode(null);
  }, []);

  const persistUpdate = useCallback(
    async (next: UserProgressData, firestorePatch: Record<string, unknown>) => {
      setProgress(next);
      persistLocal(next);

      if (user) {
        const path = `users/${user.uid}`;
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            ...firestorePatch,
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, path);
        }
      }
    },
    [user, persistLocal]
  );

  const toggleLessonComplete = useCallback(
    async (lessonId: string) => {
      const exists = progress.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? progress.completedLessons.filter((id) => id !== lessonId)
        : [...progress.completedLessons, lessonId].slice(0, 40);
      const streak = nextStreak(progress.streakDays, progress.lastActiveDate);
      const next: UserProgressData = { ...progress, completedLessons, ...streak };
      await persistUpdate(next, {
        completedLessons,
        streakDays: streak.streakDays,
        lastActiveDate: streak.lastActiveDate,
      });
    },
    [progress, persistUpdate]
  );

  const toggleProjectComplete = useCallback(
    async (projectId: string) => {
      const exists = progress.completedProjects.includes(projectId);
      const completedProjects = exists
        ? progress.completedProjects.filter((id) => id !== projectId)
        : [...progress.completedProjects, projectId].slice(0, 20);
      const streak = nextStreak(progress.streakDays, progress.lastActiveDate);
      const next: UserProgressData = { ...progress, completedProjects, ...streak };
      await persistUpdate(next, {
        completedProjects,
        streakDays: streak.streakDays,
        lastActiveDate: streak.lastActiveDate,
      });
    },
    [progress, persistUpdate]
  );

  const toggleProjectSaved = useCallback(
    async (projectId: string) => {
      const exists = progress.savedProjects.includes(projectId);
      const savedProjects = exists
        ? progress.savedProjects.filter((id) => id !== projectId)
        : [...progress.savedProjects, projectId].slice(0, 20);
      const next: UserProgressData = { ...progress, savedProjects };
      await persistUpdate(next, { savedProjects });
    },
    [progress, persistUpdate]
  );

  const toggleBuildStep = useCallback(
    async (projectId: string, stepNumber: number) => {
      const key = `${projectId}:${stepNumber}`;
      const exists = progress.completedSteps.includes(key);
      const completedSteps = exists
        ? progress.completedSteps.filter((k) => k !== key)
        : [...progress.completedSteps, key].slice(0, 150);
      const streak = nextStreak(progress.streakDays, progress.lastActiveDate);
      const next: UserProgressData = { ...progress, completedSteps, ...streak };
      await persistUpdate(next, {
        completedSteps,
        streakDays: streak.streakDays,
        lastActiveDate: streak.lastActiveDate,
      });
    },
    [progress, persistUpdate]
  );

  const recordQuizAttempt = useCallback(
    async (attempt: Omit<QuizAttemptRecord, 'id' | 'createdAt'>) => {
      const record: QuizAttemptRecord = {
        ...attempt,
        createdAt: todayIsoDate(),
      };
      const updatedAttempts = [record, ...quizAttempts].slice(0, 25);
      setQuizAttempts(updatedAttempts);
      try {
        localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(updatedAttempts));
      } catch {
        // Ignore storage error
      }

      const streak = nextStreak(progress.streakDays, progress.lastActiveDate);
      const quizScoreTotal = progress.quizScoreTotal + Math.round(attempt.score);
      const quizCount = progress.quizCount + 1;
      const next: UserProgressData = {
        ...progress,
        quizScoreTotal,
        quizCount,
        ...streak,
      };
      setProgress(next);
      persistLocal(next);

      if (user) {
        const attemptsPath = `users/${user.uid}/quizAttempts`;
        try {
          await addDoc(collection(db, 'users', user.uid, 'quizAttempts'), {
            uid: user.uid,
            lessonId: attempt.lessonId.slice(0, 80),
            lessonTitle: attempt.lessonTitle.slice(0, 120),
            score: Math.round(Math.min(100, Math.max(0, attempt.score))),
            correctCount: Math.max(0, attempt.correctCount),
            totalQuestions: Math.max(1, attempt.totalQuestions),
            createdAt: serverTimestamp(),
          });
          await updateDoc(doc(db, 'users', user.uid), {
            quizScoreTotal,
            quizCount,
            streakDays: streak.streakDays,
            lastActiveDate: streak.lastActiveDate,
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, attemptsPath);
        }
      }
    },
    [progress, quizAttempts, user, persistLocal]
  );

  const updateProfileInfo = useCallback(
    async (updates: { displayName: string; bio: string; experienceLevel: DifficultyLevel }) => {
      const cleanName = updates.displayName.trim().slice(0, 80) || progress.displayName;
      const cleanBio = updates.bio.trim().slice(0, 240);
      const next: UserProgressData = {
        ...progress,
        displayName: cleanName,
        bio: cleanBio,
        experienceLevel: updates.experienceLevel,
      };
      await persistUpdate(next, {
        displayName: cleanName,
        bio: cleanBio,
        experienceLevel: updates.experienceLevel,
      });
    },
    [progress, persistUpdate]
  );

  const resetLocalProgress = useCallback(() => {
    const fresh = defaultProgress();
    setProgress(fresh);
    setQuizAttempts([]);
    persistLocal(fresh);
    try {
      localStorage.removeItem(QUIZ_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, [persistLocal]);

  return (
    <ProgressContext.Provider
      value={{
        user,
        authReady,
        progress,
        quizAttempts,
        isSyncing,
        authError,
        authErrorCode,
        signInWithGoogle,
        logout,
        clearAuthError: () => {
          setAuthError(null);
          setAuthErrorCode(null);
        },
        toggleLessonComplete,
        toggleProjectComplete,
        toggleProjectSaved,
        toggleBuildStep,
        recordQuizAttempt,
        updateProfileInfo,
        resetLocalProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
