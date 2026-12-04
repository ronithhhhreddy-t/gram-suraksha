import React, { useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  RefreshCw,
  ShieldCheck,
  Shuffle,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import {
  CYBER_TRAINING_SCENARIOS,
  type CyberTrainingScenario,
  type TrainingDifficulty,
} from "@/data/cyberTrainingScenarios";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";

function shuffleArray<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

type LevelFilter = "All" | TrainingDifficulty;

export const CyberTrainingPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { addCustomLog, markCertificateDownloaded } = useProgress();

  const [levelFilter, setLevelFilter] = useState<LevelFilter>("All");
  const [deck, setDeck] = useState<CyberTrainingScenario[]>(() =>
    shuffleArray(CYBER_TRAINING_SCENARIOS)
  );
  const [index, setIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [responses, setResponses] = useState<Record<string, { correct: boolean; category: string }>>(
    {}
  );
  const [completed, setCompleted] = useState(false);
  const [learnerName, setLearnerName] = useState("");

  const current = deck[index];

  const stats = useMemo(() => {
    const entries = Object.values(responses);
    const totalAnswered = entries.length;
    const correctCount = entries.filter((e) => e.correct).length;
    const incorrectCount = totalAnswered - correctCount;
    const byCategory: Record<string, { total: number; correct: number }> = {};
    for (const e of entries) {
      if (!byCategory[e.category]) byCategory[e.category] = { total: 0, correct: 0 };
      byCategory[e.category].total += 1;
      if (e.correct) byCategory[e.category].correct += 1;
    }
    return {
      totalAnswered,
      correctCount,
      incorrectCount,
      completionPct: Math.round((totalAnswered / deck.length) * 100),
      byCategory,
    };
  }, [responses, deck.length]);

  const startDeck = (filter: LevelFilter) => {
    setLevelFilter(filter);
    const filtered =
      filter === "All"
        ? CYBER_TRAINING_SCENARIOS
        : CYBER_TRAINING_SCENARIOS.filter((s) => s.level === filter);
    setDeck(shuffleArray(filtered));
    setIndex(0);
    setSelectedOpt(null);
    setResponses({});
    setCompleted(false);
  };

  const handleSelect = (optIndex: number) => {
    if (selectedOpt !== null || !current) return;
    setSelectedOpt(optIndex);
    const isCorrect = optIndex === current.correctIndex;
    setResponses((prev) => ({
      ...prev,
      [current.id]: { correct: isCorrect, category: current.category },
    }));
  };

  const handleNext = () => {
    if (index + 1 < deck.length) {
      setIndex((i) => i + 1);
      setSelectedOpt(null);
    } else {
      setCompleted(true);
      addCustomLog(
        "quiz",
        `సైబర్ భద్రత శిక్షణ (${levelFilter}): ${stats.correctCount}/${deck.length} స్కోర్`,
        `Cyber Safety Training (${levelFilter}): ${stats.correctCount}/${deck.length} score`
      );
    }
  };

  const downloadTrainingCertificate = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 850;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FAF8F4";
    ctx.fillRect(0, 0, 1200, 850);
    ctx.strokeStyle = "#1B4332";
    ctx.lineWidth = 18;
    ctx.strokeRect(30, 30, 1140, 790);
    ctx.strokeStyle = "#EA580C";
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, 1096, 746);

    ctx.fillStyle = "#1B4332";
    ctx.fillRect(52, 52, 1096, 130);
    ctx.fillStyle = "#FBBF24";
    ctx.font = "bold 24px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GRAM SURAKSHA • CYBER FRAUD DETECTION TRAINING", 600, 102);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 34px Poppins, sans-serif";
    ctx.fillText("CYBER SAFETY KNOWLEDGE CERTIFICATE", 600, 152);

    ctx.fillStyle = "#475569";
    ctx.font = "24px Poppins, sans-serif";
    ctx.fillText("Awarded to", 600, 265);

    const displayName = learnerName.trim() || "Village Cyber Safety Learner";
    ctx.fillStyle = "#0F172A";
    ctx.font = "bold 46px Poppins, sans-serif";
    ctx.fillText(displayName, 600, 340);

    ctx.strokeStyle = "#D97706";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(280, 360);
    ctx.lineTo(920, 360);
    ctx.stroke();

    ctx.fillStyle = "#334155";
    ctx.font = "22px Poppins, sans-serif";
    ctx.fillText(
      `for completing Scenario-Based Cyber Safety Training (${levelFilter} Level)`,
      600,
      425
    );
    ctx.fillText(
      `Score: ${stats.correctCount} / ${deck.length} Scenarios Correct`,
      600,
      468
    );

    ctx.fillStyle = "#1B4332";
    ctx.font = "bold 22px Poppins, sans-serif";
    ctx.fillText(
      "Jonnada & D. Tallavalasa • Denkada Mandal • Vizianagaram District, A.P.",
      600,
      565
    );

    const dateStr = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    ctx.fillStyle = "#0F172A";
    ctx.font = "20px Poppins, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`Date: ${dateStr}`, 110, 730);
    ctx.textAlign = "right";
    ctx.fillStyle = "#1B4332";
    ctx.font = "bold 22px Poppins, sans-serif";
    ctx.fillText("GRAM SURAKSHA INITIATIVE", 1090, 730);

    const link = document.createElement("a");
    link.download = `Gram-Suraksha-Cyber-Training-${displayName.replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    markCertificateDownloaded(displayName);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      {/* Header */}
      <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge variant="default">
              <GraduationCap className="h-3.5 w-3.5" />
              {t("30 దృశ్య ఆధారిత శిక్షణ", "30 Interactive Cyber Safety Scenarios")}
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-2">
              {t(
                "మీ సైబర్ భద్రత జ్ఞానాన్ని పరీక్షించుకోండి (Test Your Cyber Safety Knowledge)",
                "Test Your Cyber Safety Knowledge"
              )}
            </h1>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => startDeck(levelFilter)}>
            <Shuffle className="h-4 w-4" />
            <span>{t("క్రమం మార్చండి", "Randomize Order")}</span>
          </Button>
        </div>

        {/* Difficulty Filters */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "All", te: "అన్నీ (30)", en: "All Levels (30)" },
              { id: "Beginner", te: "ప్రారంభ స్థాయి (10)", en: "Beginner (10)" },
              { id: "Intermediate", te: "మధ్యస్థ స్థాయి (10)", en: "Intermediate (10)" },
              { id: "Advanced", te: "అధునాతన స్థాయి (10)", en: "Advanced (10)" },
            ] as const
          ).map((lv) => (
            <Button
              key={lv.id}
              type="button"
              size="sm"
              variant={levelFilter === lv.id ? "default" : "outline"}
              onClick={() => startDeck(lv.id)}
            >
              {t(lv.te, lv.en)}
            </Button>
          ))}
        </div>

        {/* Live Tracking Strip */}
        <div className="grid gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-[#F4EFE4] p-3">
            <span className="text-[11px] text-slate-600 block">{t("పూర్తి %", "Completion")}</span>
            <strong className="text-lg text-[#1B4332]">{stats.completionPct}%</strong>
          </div>
          <div className="rounded-xl bg-emerald-50 p-3">
            <span className="text-[11px] text-emerald-800 block">{t("సరైనవి", "Correct")}</span>
            <strong className="text-lg text-emerald-800">{stats.correctCount}</strong>
          </div>
          <div className="rounded-xl bg-red-50 p-3">
            <span className="text-[11px] text-red-800 block">{t("తప్పులు", "Incorrect")}</span>
            <strong className="text-lg text-red-700">{stats.incorrectCount}</strong>
          </div>
          <div className="rounded-xl bg-[#F4EFE4] p-3">
            <span className="text-[11px] text-slate-600 block">{t("దృశ్యం", "Scenario")}</span>
            <strong className="text-lg text-[#0F172A]">
              {Math.min(index + 1, deck.length)} / {deck.length}
            </strong>
          </div>
        </div>
      </div>

      {!completed && current ? (
        <Card className="border-2 border-[#E5DFD3] shadow-md">
          <CardContent className="p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant={current.level === "Advanced" ? "danger" : current.level === "Intermediate" ? "accent" : "success"}>
                    {current.level}
                  </Badge>
                  <Badge variant="outline">{current.category}</Badge>
                </div>
                <VoiceGuidanceButton
                  compact
                  textTe={`${current.titleTe}. ${current.situationTe}. ${current.messageTe}. ${current.questionTe}`}
                  textEn={`${current.titleEn}. ${current.situationEn}. ${current.messageEn}. ${current.questionEn}`}
                  labelTe="దృశ్యం వినండి"
                  labelEn="Listen"
                />
              </div>
              <Progress value={stats.completionPct} />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-extrabold text-[#0F172A]">
                {t(current.titleTe, current.titleEn)}
              </h2>
              <p className="text-sm text-slate-600">{t(current.situationTe, current.situationEn)}</p>
            </div>

            <div className="rounded-2xl border-2 border-slate-200 bg-[#FAF8F4] p-4 text-sm sm:text-base font-medium text-[#0F172A]">
              "{t(current.messageTe, current.messageEn)}"
            </div>

            <h3 className="font-bold text-base text-[#1B4332]">
              {t(current.questionTe, current.questionEn)}
            </h3>

            <div className="space-y-2.5">
              {(lang === "te" ? current.optionsTe : current.optionsEn).map((opt, idx) => {
                const isSelected = selectedOpt === idx;
                const isCorrect = idx === current.correctIndex;
                let cls = "border-[#D8D0C1] bg-white hover:bg-[#F4EFE4] text-[#0F172A]";
                if (selectedOpt !== null) {
                  if (isCorrect) cls = "border-emerald-600 bg-emerald-50 font-bold text-emerald-950";
                  else if (isSelected) cls = "border-red-500 bg-red-50 text-red-900";
                  else cls = "border-slate-200 bg-slate-50 text-slate-500";
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={selectedOpt !== null}
                    onClick={() => handleSelect(idx)}
                    className={`w-full rounded-xl border-2 px-4 py-3 text-left text-sm font-medium flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span>{opt}</span>
                    {selectedOpt !== null && isCorrect && (
                      <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
                    )}
                    {selectedOpt !== null && isSelected && !isCorrect && (
                      <XCircle className="h-5 w-5 text-red-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="rounded-2xl border-2 border-[#1B4332]/25 bg-[#F4EFE4] p-5 space-y-3">
                <p className="font-extrabold text-sm text-[#0F172A]">
                  {selectedOpt === current.correctIndex
                    ? t("సరైన సమాధానం!", "Correct!")
                    : t("వివరణ చూడండి:", "Explanation:")}
                </p>
                <p className="text-sm text-slate-800">
                  {t(current.explanationTe, current.explanationEn)}
                </p>
                <div className="rounded-xl bg-white border border-emerald-200 p-3 text-xs font-semibold text-[#1B4332] flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    {t("భద్రతా సూచన:", "Safety Recommendation:")}{" "}
                    {t(current.safetyTipTe, current.safetyTipEn)}
                  </span>
                </div>
                <div className="flex justify-end">
                  <Button type="button" onClick={handleNext}>
                    {index + 1 < deck.length
                      ? t("తర్వాతి దృశ్యం", "Next Scenario")
                      : t("సారాంశం & సర్టిఫికేట్", "View Learning Summary")}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="border-2 border-[#1B4332]">
          <CardContent className="p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-3">
              <Award className="h-14 w-14 text-[#1B4332] mx-auto" />
              <h2 className="text-2xl font-extrabold text-[#0F172A]">
                {t("సైబర్ భద్రత శిక్షణ పూర్తయింది!", "Cyber Safety Training Summary")}
              </h2>
              <p className="text-3xl font-extrabold text-[#1B4332]">
                {stats.correctCount} / {deck.length} (
                {Math.round((stats.correctCount / deck.length) * 100)}%)
              </p>
            </div>

            {/* Category-wise scores */}
            <div className="space-y-2">
              <h3 className="text-sm font-extrabold text-[#0F172A]">
                {t("విభాగాల వారీగా స్కోర్:", "Category-Wise Score Breakdown:")}
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(stats.byCategory).map(([cat, data]) => (
                  <div
                    key={cat}
                    className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold"
                  >
                    <span>{cat}</span>
                    <Badge variant={data.correct === data.total ? "success" : "accent"}>
                      {data.correct}/{data.total}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificate generator */}
            <div className="mx-auto max-w-md rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] p-5 space-y-3">
              <label className="block text-xs font-bold text-[#1B4332]">
                {t("సర్టిఫికేట్ కోసం మీ పేరు:", "Enter Name for Completion Certificate:")}
              </label>
              <input
                type="text"
                value={learnerName}
                onChange={(e) => setLearnerName(e.target.value)}
                placeholder={t("మీ పేరు", "Your Full Name")}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
              />
              <Button type="button" className="w-full" onClick={downloadTrainingCertificate}>
                <Download className="h-4 w-4" />
                <span>{t("శిక్షణ సర్టిఫికేట్ డౌన్‌లోడ్ (PNG)", "Download Training Certificate")}</span>
              </Button>
            </div>

            <div className="text-center">
              <Button type="button" variant="outline" onClick={() => startDeck(levelFilter)}>
                <RefreshCw className="h-4 w-4" />
                <span>{t("మళ్ళీ ప్రారంభించండి", "Restart Training")}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
