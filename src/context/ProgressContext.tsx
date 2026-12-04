import React, { createContext, useContext, useEffect, useState } from "react";
import type { ActivityLogEntry, ProgressState } from "@/types";

const STORAGE_KEY = "gram_suraksha_progress_v1";

// Sample / Demo community workshop logs clearly labeled as demo_workshop
export const DEMO_WORKSHOP_LOGS: ActivityLogEntry[] = [
  {
    id: "demo-log-1",
    timestamp: "2026-11-18T10:30:00.000Z",
    source: "demo_workshop",
    category: "workshop",
    village: "Jonnada",
    actionTe: "జొన్నాడ గ్రామ సచివాలయం వద్ద డిజిటల్ భద్రత అవగాహన శిబిరం (నమూనా లాగ్)",
    actionEn: "Digital Safety Awareness Demo at Jonnada Sachivalayam (Demo Log)",
    detailsTe: "UPI పిన్ నియమాలు, నకిలీ KYC కాల్స్‌పై ప్రత్యక్ష ప్రదర్శన నిర్వహించబడింది.",
    detailsEn: "Live demonstration on UPI PIN safety rules and fake KYC call prevention.",
  },
  {
    id: "demo-log-2",
    timestamp: "2026-11-19T14:15:00.000Z",
    source: "demo_workshop",
    category: "workshop",
    village: "D. Tallavalasa",
    actionTe: "డి. తల్లవలస మహిళా సంఘం సభ్యులకు మొబైల్ భద్రత శిక్షణ (నమూనా లాగ్)",
    actionEn: "Women Self-Help Group Mobile Safety Session in D. Tallavalasa (Demo Log)",
    detailsTe: "181 మహిళా హెల్ప్‌లైన్, 1930 సైబర్ క్రైమ్ నంబర్ వినియోగంపై అవగాహన.",
    detailsEn: "Awareness on 181 Women Helpline and 1930 Cyber Crime emergency reporting.",
  },
  {
    id: "demo-log-3",
    timestamp: "2026-11-20T11:00:00.000Z",
    source: "demo_workshop",
    category: "workshop",
    village: "Jonnada",
    actionTe: "వృద్ధులకు OTP & పెన్షన్ కాల్స్ మోసాలపై తెలుగు వాయిస్ డెమో (నమూనా లాగ్)",
    actionEn: "Senior Citizens OTP & Pension Call Fraud Demo in Jonnada (Demo Log)",
    detailsTe: "అపరిచితులకు OTP చెప్పకూడదని మరియు కుటుంబ సభ్యుల సహాయం తీసుకోవాలని సూచన.",
    detailsEn: "Guided seniors never to share OTPs and to use family-assisted verification.",
  },
  {
    id: "demo-log-4",
    timestamp: "2026-11-21T16:20:00.000Z",
    source: "demo_workshop",
    category: "workshop",
    village: "D. Tallavalasa",
    actionTe: "పాఠశాల విద్యార్థులకు సైబర్ బుల్లియింగ్ & ఫేక్ లింక్స్ అవగాహన (నమూనా లాగ్)",
    actionEn: "Student Awareness on Cyberbullying & Phishing Links in D. Tallavalasa (Demo Log)",
    detailsTe: "1098 చైల్డ్ హెల్ప్‌లైన్ మరియు సోషల్ మీడియా ప్రైవసీ సెట్టింగ్స్ ప్రదర్శన.",
    detailsEn: "Demonstrated 1098 Child Helpline and social media privacy settings.",
  },
];

const INITIAL_PROGRESS: ProgressState = {
  learnedScams: [],
  completedUpiModes: [],
  fakeDetectorAttempts: 0,
  fakeDetectorCorrect: 0,
  answeredFakeIds: [],
  quizBestScore: 0,
  quizAttempts: 0,
  lastQuizDate: null,
  safetySectionsRead: [],
  certificateGenerated: false,
  logs: [...DEMO_WORKSHOP_LOGS],
};

interface ProgressContextType {
  progress: ProgressState;
  markScamLearned: (slug: string, titleTe: string, titleEn: string) => void;
  markUpiModeCompleted: (modeId: string, labelTe: string, labelEn: string) => void;
  recordFakeDetectorAnswer: (scenarioId: string, isCorrect: boolean, channel: string) => void;
  recordQuizAttempt: (score: number, total: number) => void;
  markSafetySectionRead: (sectionId: string, labelTe: string, labelEn: string) => void;
  markCertificateDownloaded: (name: string) => void;
  addCustomLog: (
    category: ActivityLogEntry["category"],
    actionTe: string,
    actionEn: string,
    detailsTe?: string,
    detailsEn?: string
  ) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProgressState>;
        return {
          ...INITIAL_PROGRESS,
          ...parsed,
          logs: parsed.logs && parsed.logs.length > 0 ? parsed.logs : [...DEMO_WORKSHOP_LOGS],
        };
      }
    } catch {
      // ignore malformed storage
    }
    return INITIAL_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const appendLog = (
    prevLogs: ActivityLogEntry[],
    category: ActivityLogEntry["category"],
    actionTe: string,
    actionEn: string,
    detailsTe?: string,
    detailsEn?: string
  ): ActivityLogEntry[] => {
    const newEntry: ActivityLogEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      source: "user_session",
      category,
      actionTe,
      actionEn,
      detailsTe,
      detailsEn,
    };
    return [newEntry, ...prevLogs].slice(0, 80);
  };

  const addCustomLog = (
    category: ActivityLogEntry["category"],
    actionTe: string,
    actionEn: string,
    detailsTe?: string,
    detailsEn?: string
  ) => {
    setProgress((prev) => ({
      ...prev,
      logs: appendLog(prev.logs, category, actionTe, actionEn, detailsTe, detailsEn),
    }));
  };

  const markScamLearned = (slug: string, titleTe: string, titleEn: string) => {
    setProgress((prev) => {
      const already = prev.learnedScams.includes(slug);
      const learnedScams = already ? prev.learnedScams : [...prev.learnedScams, slug];
      return {
        ...prev,
        learnedScams,
        logs: already
          ? prev.logs
          : appendLog(
              prev.logs,
              "scam_module",
              `మోసం పాఠం పూర్తి: ${titleTe}`,
              `Completed Scam Lesson: ${titleEn}`,
              "వినియోగదారు ఈ మోసం గురించి పూర్తిగా చదివారు.",
              "Learner reviewed prevention & reporting steps."
            ),
      };
    });
  };

  const markUpiModeCompleted = (modeId: string, labelTe: string, labelEn: string) => {
    setProgress((prev) => {
      const already = prev.completedUpiModes.includes(modeId);
      const completedUpiModes = already ? prev.completedUpiModes : [...prev.completedUpiModes, modeId];
      return {
        ...prev,
        completedUpiModes,
        logs: appendLog(
          prev.logs,
          "upi_sim",
          `UPI సిమ్యులేటర్ అభ్యాసం: ${labelTe}`,
          `UPI Simulator Practice: ${labelEn}`,
          "డెమో ఫోన్ స్క్రీన్‌పై సురక్షిత UPI నియమం అభ్యాసం.",
          "Practiced safe UPI rule on demo phone screen."
        ),
      };
    });
  };

  const recordFakeDetectorAnswer = (scenarioId: string, isCorrect: boolean, channel: string) => {
    setProgress((prev) => {
      const answeredFakeIds = prev.answeredFakeIds.includes(scenarioId)
        ? prev.answeredFakeIds
        : [...prev.answeredFakeIds, scenarioId];
      return {
        ...prev,
        fakeDetectorAttempts: prev.fakeDetectorAttempts + 1,
        fakeDetectorCorrect: prev.fakeDetectorCorrect + (isCorrect ? 1 : 0),
        answeredFakeIds,
        logs: appendLog(
          prev.logs,
          "fake_detector",
          `నకిలీ గుర్తింపు (${channel}): ${isCorrect ? "సరైన సమాధానం" : "మళ్ళీ సమీక్షించబడింది"}`,
          `Fake Detector (${channel}): ${isCorrect ? "Identified Correctly" : "Reviewed Feedback"}`,
          isCorrect ? "సందేశంలోని మోసపూరిత సంకేతాలను సరిగ్గా గుర్తించారు." : "వివరణ ద్వారా జాగ్రత్తలు నేర్చుకున్నారు.",
          isCorrect ? "Correctly identified message authenticity." : "Reviewed explanation and red flags."
        ),
      };
    });
  };

  const recordQuizAttempt = (score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAttempts: prev.quizAttempts + 1,
      quizBestScore: Math.max(prev.quizBestScore, score),
      lastQuizDate: new Date().toISOString(),
      logs: appendLog(
        prev.logs,
        "quiz",
        `అవగాహన క్విజ్ పూర్తి: ${score}/${total} మార్కులు`,
        `Awareness Quiz Completed: ${score}/${total} score`,
        `ఉత్తమ స్కోరు: ${Math.max(prev.quizBestScore, score)}/${total}`,
        `Best score: ${Math.max(prev.quizBestScore, score)}/${total}`
      ),
    }));
  };

  const markSafetySectionRead = (sectionId: string, labelTe: string, labelEn: string) => {
    setProgress((prev) => {
      const already = prev.safetySectionsRead.includes(sectionId);
      return {
        ...prev,
        safetySectionsRead: already ? prev.safetySectionsRead : [...prev.safetySectionsRead, sectionId],
        logs: already
          ? prev.logs
          : appendLog(
              prev.logs,
              "safety",
              `వ్యక్తిగత భద్రత విభాగం: ${labelTe}`,
              `Personal Safety Guide Reviewed: ${labelEn}`
            ),
      };
    });
  };

  const markCertificateDownloaded = (name: string) => {
    setProgress((prev) => ({
      ...prev,
      certificateGenerated: true,
      logs: appendLog(
        prev.logs,
        "quiz",
        `అవగాహన సర్టిఫికేట్ డౌన్‌లోడ్ (${name || "పౌరుడు"})`,
        `Completion Certificate Downloaded (${name || "Citizen"})`
      ),
    }));
  };

  const resetProgress = () => {
    const fresh: ProgressState = {
      ...INITIAL_PROGRESS,
      logs: [
        {
          id: `log-reset-${Date.now()}`,
          timestamp: new Date().toISOString(),
          source: "user_session",
          category: "workshop",
          actionTe: "వినియోగదారు అభ్యాస పురోగతి రీసెట్ చేయబడింది",
          actionEn: "Learner local progress reset",
        },
        ...DEMO_WORKSHOP_LOGS,
      ],
    };
    setProgress(fresh);
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        markScamLearned,
        markUpiModeCompleted,
        recordFakeDetectorAnswer,
        recordQuizAttempt,
        markSafetySectionRead,
        markCertificateDownloaded,
        addCustomLog,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
};
