import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  MessageSquareWarning,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Shuffle,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { FAKE_SCENARIOS } from "@/data/fakeScenarios";
import type { FakeScenario } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";

function shuffleList<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const IdentifyFakePage: React.FC = () => {
  const { t } = useLanguage();
  const { progress, recordFakeDetectorAnswer } = useProgress();

  // Keep scenario #1 (₹25,00,000 example) first on initial load, randomize remaining, or full shuffle on demand
  const [deck, setDeck] = useState<FakeScenario[]>(() => [
    FAKE_SCENARIOS[0],
    ...shuffleList(FAKE_SCENARIOS.slice(1)),
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<"genuine" | "fraud" | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionAnswered, setSessionAnswered] = useState(0);

  const current = deck[currentIndex];
  const isFinished = currentIndex >= deck.length;

  const accuracy = useMemo(() => {
    if (progress.fakeDetectorAttempts === 0) return 0;
    return Math.round((progress.fakeDetectorCorrect / progress.fakeDetectorAttempts) * 100);
  }, [progress.fakeDetectorAttempts, progress.fakeDetectorCorrect]);

  const handleSelect = (choice: "genuine" | "fraud") => {
    if (selectedChoice !== null || !current) return;
    setSelectedChoice(choice);
    const userThinksGenuine = choice === "genuine";
    const isCorrect = userThinksGenuine === current.isGenuine;

    setSessionAnswered((prev) => prev + 1);
    if (isCorrect) setSessionCorrect((prev) => prev + 1);
    recordFakeDetectorAnswer(current.id, isCorrect, current.channel);
  };

  const handleNext = () => {
    setSelectedChoice(null);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleRestartShuffled = () => {
    setDeck(shuffleList(FAKE_SCENARIOS));
    setCurrentIndex(0);
    setSelectedChoice(null);
    setSessionCorrect(0);
    setSessionAnswered(0);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      {/* Header */}
      <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="accent">
              <MessageSquareWarning className="h-3.5 w-3.5" />
              {t("ప్రాక్టికల్ నకిలీ గుర్తింపు శిక్షణ", "Interactive Fake Message Simulator")}
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-2">
              {t("నకిలీ సందేశాన్ని గుర్తించండి (Identify the Fake)", "Identify the Fake")}
            </h1>
          </div>

          <Button type="button" variant="outline" size="sm" onClick={handleRestartShuffled}>
            <Shuffle className="h-4 w-4" />
            <span>{t("ప్రశ్నలు మార్చండి (Shuffle)", "Shuffle Questions")}</span>
          </Button>
        </div>

        <p className="text-sm text-slate-600">
          {t(
            "క్రింద కనిపించే SMS, WhatsApp లేదా ఉద్యోగ ఆఫర్ నిజమైనదా (Genuine) లేక మోసపూరితమైనదా (Fraudulent) ఎంచుకోండి. వెంటనే కారణం తెలుసుకోండి.",
            "Examine each fictional training SMS, WhatsApp message, or job offer and decide if it is Genuine or Fraudulent."
          )}
        </p>

        <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs text-amber-900 font-medium">
          {t(
            "గమనిక: ఇవి అవగాహన కోసం తయారు చేసిన నమూనా (Fictional) సందేశాలు మాత్రమే. నిజమైన మెసేజ్‌లు పంపబడవు లేదా ఖాతాలు కనెక్ట్ కావు.",
            "Training Notice: All messages below are fictional training examples. No real SMS or financial accounts are accessed."
          )}
        </div>

        {/* Progress & Stats */}
        <div className="grid gap-3 sm:grid-cols-3 pt-1">
          <div className="rounded-xl bg-[#F4EFE4] p-3">
            <p className="text-xs text-slate-600">{t("ప్రస్తుత సెషన్", "Current Session")}</p>
            <p className="text-lg font-extrabold text-[#1B4332]">
              {Math.min(currentIndex + 1, deck.length)} / {deck.length}
            </p>
          </div>
          <div className="rounded-xl bg-[#F4EFE4] p-3">
            <p className="text-xs text-slate-600">{t("సరైన సమాధానాలు", "Session Score")}</p>
            <p className="text-lg font-extrabold text-[#1B4332]">
              {sessionCorrect} / {sessionAnswered}
            </p>
          </div>
          <div className="rounded-xl bg-[#F4EFE4] p-3">
            <p className="text-xs text-slate-600">{t("మొత్తం ఖచ్చితత్వం", "Overall Accuracy")}</p>
            <p className="text-lg font-extrabold text-[#EA580C]">{accuracy}%</p>
          </div>
        </div>
      </div>

      {/* Main Simulator Card */}
      {!isFinished && current ? (
        <Card className="border-2 border-[#E5DFD3] shadow-md">
          <CardContent className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>
                  {t("సందేశం", "Scenario")} {currentIndex + 1} / {deck.length}
                </span>
                <Badge variant="outline">{current.channel}</Badge>
              </div>
              <Progress value={((currentIndex + (selectedChoice ? 1 : 0)) / deck.length) * 100} />
            </div>

            {/* Simulated Message Box */}
            <div className="rounded-2xl border-2 border-slate-200 bg-[#FAF8F4] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <span className="text-xs font-bold text-[#1B4332]">
                  {t("పంపినవారు / ఛానెల్:", "Sender / Channel:")} {current.senderLabel}
                </span>
                <VoiceGuidanceButton
                  compact
                  textTe={current.messageTe}
                  textEn={current.messageEn}
                  labelTe="మెసేజ్ వినండి"
                  labelEn="Listen"
                />
              </div>

              <p className="text-base sm:text-lg font-semibold text-[#0F172A] leading-relaxed">
                "{t(current.messageTe, current.messageEn)}"
              </p>
            </div>

            {/* Question Prompt */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">
                {t(
                  "ఈ సందేశం నిజమైనదా లేక మోసపూరితమైనదా?",
                  "Is this message genuine or fraudulent?"
                )}
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <Button
                  type="button"
                  size="lg"
                  variant={
                    selectedChoice === "genuine"
                      ? current.isGenuine
                        ? "default"
                        : "danger"
                      : "outline"
                  }
                  disabled={selectedChoice !== null}
                  onClick={() => handleSelect("genuine")}
                  className="h-14 text-base"
                >
                  <ShieldCheck className="h-5 w-5" />
                  <span>{t("నిజమైనది (Genuine)", "Genuine")}</span>
                </Button>

                <Button
                  type="button"
                  size="lg"
                  variant={
                    selectedChoice === "fraud"
                      ? !current.isGenuine
                        ? "default"
                        : "danger"
                      : "outline"
                  }
                  disabled={selectedChoice !== null}
                  onClick={() => handleSelect("fraud")}
                  className="h-14 text-base"
                >
                  <ShieldAlert className="h-5 w-5" />
                  <span>{t("నకిలీ / మోసం (Fraudulent)", "Fraudulent")}</span>
                </Button>
              </div>
            </div>

            {/* Immediate Feedback */}
            {selectedChoice !== null && (
              <div
                className={`rounded-2xl border-2 p-5 space-y-3 ${
                  (selectedChoice === "genuine") === current.isGenuine
                    ? "border-emerald-300 bg-emerald-50"
                    : "border-red-300 bg-red-50"
                }`}
              >
                <div className="flex items-center gap-2 font-extrabold text-base">
                  {(selectedChoice === "genuine") === current.isGenuine ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                      <span className="text-emerald-900">
                        {t("సరైన సమాధానం! అభినందనలు.", "Correct! Well spotted.")}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-red-700" />
                      <span className="text-red-900">
                        {t("జాగ్రత్త! సరైన సమాధానం చూడండి:", "Careful! Here is the explanation:")}
                      </span>
                    </>
                  )}
                </div>

                <p className="text-sm text-slate-800 leading-relaxed">
                  {t(current.explanationTe, current.explanationEn)}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {(t("te", "en") === "te" ? current.redFlagsTe : current.redFlagsEn).map((flag, i) => (
                    <Badge key={i} variant={current.isGenuine ? "success" : "danger"}>
                      {current.isGenuine ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <AlertTriangle className="h-3 w-3" />
                      )}
                      <span>{flag}</span>
                    </Badge>
                  ))}
                </div>

                <div className="pt-2 flex justify-end">
                  <Button type="button" onClick={handleNext}>
                    <span>
                      {currentIndex === deck.length - 1
                        ? t("ఫలితం చూడండి", "View Final Summary")
                        : t("తర్వాతి సందేశం", "Next Scenario")}
                    </span>
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="border-2 border-[#1B4332]">
          <CardContent className="p-8 text-center space-y-4">
            <CheckCircle2 className="h-14 w-14 text-[#1B4332] mx-auto" />
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              {t("అభినందనలు! మీరు అన్ని సందేశాలను సాధన చేశారు.", "Training Complete!")}
            </h2>
            <p className="text-base text-slate-700">
              {t(
                `ఈ సెషన్‌లో మీరు ${deck.length} సందేశాలకు గాను ${sessionCorrect} సరిగ్గా గుర్తించారు.`,
                `You correctly identified ${sessionCorrect} out of ${deck.length} messages in this session.`
              )}
            </p>
            <Button type="button" size="lg" onClick={handleRestartShuffled}>
              <RefreshCw className="h-4 w-4" />
              <span>{t("కొత్త క్రమంలో మళ్ళీ ప్రయత్నించండి", "Practice Again (Randomized)")}</span>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
