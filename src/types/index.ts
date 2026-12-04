export type Language = "te" | "en";

export interface LocalizedText {
  te: string;
  en: string;
}

export interface ScamModule {
  id: string;
  slug: string;
  number: number;
  category: "financial" | "upi" | "cyber" | "impersonation";
  riskLevel: "high" | "critical";
  iconName: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  whatIsIt: LocalizedText;
  howItWorks: LocalizedText[];
  realisticExample: {
    sender: LocalizedText;
    channel: LocalizedText;
    message: LocalizedText;
  };
  warningSigns: LocalizedText[];
  howToProtect: LocalizedText[];
  ifAffected: LocalizedText[];
}

export interface FakeScenario {
  id: string;
  channel: "SMS" | "WhatsApp" | "Job Offer" | "Bank Alert" | "Government";
  senderLabel: string;
  messageTe: string;
  messageEn: string;
  isGenuine: boolean;
  explanationTe: string;
  explanationEn: string;
  redFlagsTe: string[];
  redFlagsEn: string[];
}

export interface QuizQuestion {
  id: string;
  category: string;
  questionTe: string;
  questionEn: string;
  optionsTe: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationTe: string;
  explanationEn: string;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  source: "user_session" | "demo_workshop";
  category: "scam_module" | "upi_sim" | "fake_detector" | "quiz" | "safety" | "emergency" | "workshop";
  actionTe: string;
  actionEn: string;
  detailsTe?: string;
  detailsEn?: string;
  village?: string;
}

export interface ProgressState {
  learnedScams: string[];
  completedUpiModes: string[];
  fakeDetectorAttempts: number;
  fakeDetectorCorrect: number;
  answeredFakeIds: string[];
  quizBestScore: number;
  quizAttempts: number;
  lastQuizDate: string | null;
  safetySectionsRead: string[];
  certificateGenerated: boolean;
  logs: ActivityLogEntry[];
}
