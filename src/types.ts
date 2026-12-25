export type PageRoute =
  | 'home'
  | 'learn'
  | 'components'
  | 'component-detail'
  | 'build-lab'
  | 'projects'
  | 'project-detail'
  | 'code-lab'
  | 'progress'
  | 'about'
  | 'login';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type ComponentCategory =
  | 'Controllers'
  | 'Sensors'
  | 'Motors'
  | 'Motor Drivers'
  | 'Power Supply'
  | 'Other Components';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonItem {
  id: string;
  order: number;
  level: DifficultyLevel;
  durationMinutes: number;
  title: string;
  summary: string;
  definition: string;
  simpleExplanation: string;
  whyUsed: string[];
  howItWorks: string[];
  practicalExample: {
    title: string;
    description: string;
    formulaOrSpec?: string;
  };
  diagramType:
    | 'sense-think-act'
    | 'ohms-law'
    | 'arduino-anatomy'
    | 'pwm-wave'
    | 'ultrasonic-echo'
    | 'h-bridge'
    | 'breadboard-rails'
    | 'uart-wireless'
    | 'kinematics-arm'
    | 'autonomous-loop';
  quiz: QuizQuestion[];
}

export interface PinSpec {
  pin: string;
  name: string;
  direction: string;
  function: string;
}

export interface ComponentItem {
  id: string;
  name: string;
  shortName: string;
  category: ComponentCategory;
  voltage: string;
  summary: string;
  image?: string;
  svgKind:
    | 'uno'
    | 'nano'
    | 'esp32'
    | 'rpi'
    | 'ultrasonic'
    | 'ir'
    | 'temp'
    | 'humidity'
    | 'pir'
    | 'flame'
    | 'gas'
    | 'dc-motor'
    | 'servo'
    | 'stepper'
    | 'l298n'
    | 'l293d'
    | 'battery'
    | 'regulator'
    | 'adapter'
    | 'breadboard'
    | 'jumpers'
    | 'resistor'
    | 'led'
    | 'switch'
    | 'wheel'
    | 'chassis';
  introduction: string;
  definition: string;
  purpose: string;
  workingPrinciple: string;
  pins: PinSpec[];
  specs: { label: string; value: string }[];
  applications: string[];
  connectionNote: string;
  wiringPairs: { from: string; to: string; wireColor: string; note: string }[];
  exampleCode: string;
  codeNote: string;
}

export interface BuildStep {
  stepNumber: number;
  title: string;
  objective: string;
  instructions: string[];
  tip: string;
  wiringMode?: boolean;
  codeMode?: boolean;
  bomMode?: boolean;
  troubleshootItems?: { issue: string; cause: string; fix: string }[];
  testChecklist?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  image?: string;
  diagramKey:
    | 'obstacle'
    | 'line'
    | 'bluetooth'
    | 'bluetooth-pro'
    | 'arm'
    | 'dustbin'
    | 'iot'
    | 'fire'
    | 'autonomous';
  shortDescription: string;
  workingPrinciple: string;
  components: { componentId?: string; name: string; qty: string; role: string }[];
  pinMap: { component: string; componentPin: string; controllerPin: string; wireColor: string }[];
  arduinoCode: string;
  codeSummary: string;
  expectedBehavior: string;
  steps: BuildStep[];
}

export interface CodeLesson {
  id: string;
  category:
    | 'Getting Started'
    | 'Core Syntax'
    | 'Pins & I/O'
    | 'Sensors'
    | 'Motors'
    | 'Full Robots';
  title: string;
  summary: string;
  relatedProjectId?: string;
  relatedProjectLabel?: string;
  pinConfig: { label: string; pin: string }[];
  code: string;
  explanation: string[];
  expectedOutput: string;
}

export interface QuizAttemptRecord {
  id?: string;
  lessonId: string;
  lessonTitle: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  createdAt?: string;
}

export interface UserProgressData {
  displayName: string;
  email: string;
  photoURL?: string;
  bio: string;
  experienceLevel: DifficultyLevel;
  completedLessons: string[];
  completedProjects: string[];
  savedProjects: string[];
  completedSteps: string[];
  streakDays: number;
  lastActiveDate: string;
  quizScoreTotal: number;
  quizCount: number;
}
