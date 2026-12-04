import React, { useState } from "react";
import {
  Award,
  CheckCircle2,
  Download,
  HelpCircle,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { QUIZ_QUESTIONS } from "@/data/quizQuestions";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";

export const QuizPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { progress, recordQuizAttempt, markCertificateDownloaded } = useProgress();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => Array(QUIZ_QUESTIONS.length).fill(null)
  );
  const [completed, setCompleted] = useState(false);
  const [learnerName, setLearnerName] = useState("");

  const question = QUIZ_QUESTIONS[currentIdx];

  const correctCount = answers.reduce<number>((acc, ans, i) => {
    if (ans === QUIZ_QUESTIONS[i].correctIndex) return acc + 1;
    return acc;
  }, 0);

  const handleSelectOption = (optIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIndex);
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIdx] = optIndex;
      return next;
    });
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      const finalScore = answers.reduce<number>((acc, ans, i) => {
        if (ans === QUIZ_QUESTIONS[i].correctIndex) return acc + 1;
        return acc;
      }, 0);
      setCompleted(true);
      recordQuizAttempt(finalScore, QUIZ_QUESTIONS.length);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(null));
    setCompleted(false);
  };

  const downloadCertificate = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 850;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background
    ctx.fillStyle = "#FAF8F4";
    ctx.fillRect(0, 0, 1200, 850);

    // Outer Forest Green Border
    ctx.strokeStyle = "#1B4332";
    ctx.lineWidth = 18;
    ctx.strokeRect(30, 30, 1140, 790);

    // Inner Gold Border
    ctx.strokeStyle = "#D97706";
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, 1096, 746);

    // Header Banner
    ctx.fillStyle = "#1B4332";
    ctx.fillRect(52, 52, 1096, 130);

    ctx.fillStyle = "#FBBF24";
    ctx.font = "bold 24px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GRAM SURAKSHA • COMMUNITY SERVICE PROJECT", 600, 102);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 36px Poppins, sans-serif";
    ctx.fillText("CERTIFICATE OF DIGITAL SAFETY AWARENESS", 600, 152);

    // Body
    ctx.fillStyle = "#475569";
    ctx.font = "24px Poppins, sans-serif";
    ctx.fillText("This certificate is proudly presented to", 600, 265);

    const displayName = learnerName.trim() || "Village Digital Safety Champion";
    ctx.fillStyle = "#0F172A";
    ctx.font = "bold 48px Poppins, sans-serif";
    ctx.fillText(displayName, 600, 340);

    // Underline
    ctx.strokeStyle = "#D97706";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(280, 360);
    ctx.lineTo(920, 360);
    ctx.stroke();

    ctx.fillStyle = "#334155";
    ctx.font = "22px Poppins, sans-serif";
    ctx.fillText(
      `for successfully completing the 20-Question Digital Safety & Cyber Awareness Quiz`,
      600,
      425
    );
    ctx.fillText(
      `with a score of ${correctCount} / ${QUIZ_QUESTIONS.length} (${Math.round(
        (correctCount / QUIZ_QUESTIONS.length) * 100
      )}%).`,
      600,
      465
    );

    // Location & Helplines
    ctx.fillStyle = "#1B4332";
    ctx.font = "bold 22px Poppins, sans-serif";
    ctx.fillText(
      "Jonnada & D. Tallavalasa • Denkada Mandal • Vizianagaram District, A.P.",
      600,
      560
    );

    ctx.fillStyle = "#EA580C";
    ctx.font = "bold 20px Poppins, sans-serif";
    ctx.fillText(
      "Remember: Never share OTP or UPI PIN • Report Cyber Fraud immediately on 1930",
      600,
      610
    );

    // Date & Stamp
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
    link.download = `Gram-Suraksha-Certificate-${displayName.replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();

    markCertificateDownloaded(displayName);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-8">
      {/* Header */}
      <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 sm:p-8 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge variant="default">
              <HelpCircle className="h-3.5 w-3.5" />
              {t("20 ప్రశ్నల పరీక్ష", "20-Question Bilingual Assessment")}
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-2">
              {t("డిజిటల్ భద్రత అవగాహన క్విజ్", "Digital Safety Awareness Quiz")}
            </h1>
          </div>
          {progress.quizAttempts > 0 && (
            <Badge variant="accent">
              {t(
                `ఉత్తమ స్కోరు: ${progress.quizBestScore}/${QUIZ_QUESTIONS.length}`,
                `Best Score: ${progress.quizBestScore}/${QUIZ_QUESTIONS.length}`
              )}
            </Badge>
          )}
        </div>
        <p className="text-sm text-slate-600">
          {t(
            "ప్రతి ప్రశ్నకు సమాధానం ఇచ్చి వెంటనే వివరణ తెలుసుకోండి. క్విజ్ పూర్తయ్యాక సర్టిఫికేట్ డౌన్‌లోడ్ చేసుకోవచ్చు.",
            "Answer all 20 questions with instant explanations and download your completion certificate at the end."
          )}
        </p>
      </div>

      {!completed ? (
        <Card className="border-2 border-[#E5DFD3] shadow-md">
          <CardContent className="p-6 sm:p-8 space-y-6">
            {/* Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#1B4332]">
                <span>
                  {t("ప్రశ్న", "Question")} {currentIdx + 1} / {QUIZ_QUESTIONS.length}
                </span>
                <Badge variant="outline">{question.category}</Badge>
              </div>
              <Progress value={((currentIdx + (selectedOption !== null ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100} />
            </div>

            {/* Question */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                  {t(question.questionTe, question.questionEn)}
                </h2>
              </div>
              <VoiceGuidanceButton
                compact
                textTe={`${question.questionTe}. ${question.optionsTe.join(". ")}`}
                textEn={`${question.questionEn}. ${question.optionsEn.join(". ")}`}
                labelTe="ప్రశ్న వినండి"
                labelEn="Listen to Question"
              />
            </div>

            {/* Options */}
            <div className="space-y-3">
              {(lang === "te" ? question.optionsTe : question.optionsEn).map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === question.correctIndex;
                let btnStyle = "border-[#D8D0C1] bg-white hover:bg-[#F4EFE4] text-[#0F172A]";
                if (selectedOption !== null) {
                  if (isCorrect) {
                    btnStyle = "border-emerald-600 bg-emerald-50 text-emerald-950 font-bold";
                  } else if (isSelected) {
                    btnStyle = "border-red-500 bg-red-50 text-red-900";
                  } else {
                    btnStyle = "border-slate-200 bg-slate-50 text-slate-500";
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full rounded-xl border-2 px-4 py-3.5 text-left text-sm sm:text-base font-medium transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </span>
                    {selectedOption !== null && isCorrect && (
                      <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
                    )}
                    {selectedOption !== null && isSelected && !isCorrect && (
                      <XCircle className="h-5 w-5 text-red-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback */}
            {selectedOption !== null && (
              <div
                className={`rounded-2xl border-2 p-4 space-y-2 ${
                  selectedOption === question.correctIndex
                    ? "border-emerald-300 bg-emerald-50"
                    : "border-amber-300 bg-amber-50"
                }`}
              >
                <p className="font-bold text-sm text-[#0F172A]">
                  {selectedOption === question.correctIndex
                    ? t("సరైన సమాధానం! శభాష్.", "Correct Answer!")
                    : t("సరైన వివరణ:", "Correct Explanation:")}
                </p>
                <p className="text-sm text-slate-800">
                  {t(question.explanationTe, question.explanationEn)}
                </p>
                <div className="pt-2 flex justify-end">
                  <Button type="button" onClick={handleNext}>
                    {currentIdx + 1 < QUIZ_QUESTIONS.length
                      ? t("తర్వాతి ప్రశ్న", "Next Question")
                      : t("ఫలితాలు & సర్టిఫికేట్ చూడండి", "Finish & Get Certificate")}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Result & Certificate */}
          <Card className="border-2 border-[#1B4332]">
            <CardContent className="p-6 sm:p-8 text-center space-y-5">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E9EFEA] text-[#1B4332]">
                <Award className="h-9 w-9" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                {t("క్విజ్ పూర్తయింది!", "Quiz Completed!")}
              </h2>
              <p className="text-3xl font-extrabold text-[#1B4332]">
                {correctCount} / {QUIZ_QUESTIONS.length} (
                {Math.round((correctCount / QUIZ_QUESTIONS.length) * 100)}%)
              </p>
              <p className="text-sm text-slate-600 max-w-lg mx-auto">
                {correctCount >= 16
                  ? t(
                      "అద్భుతం! మీరు సైబర్ మోసాల నుండి మీ కుటుంబాన్ని రక్షించడానికి పూర్తిగా సిద్ధంగా ఉన్నారు.",
                      "Excellent! You have strong awareness to protect yourself and your family from digital scams."
                    )
                  : t(
                      "బాగుంది! క్రింద ఉన్న సరైన సమాధానాలను ఒకసారి సమీక్షించి మళ్ళీ ప్రయత్నించండి.",
                      "Good effort! Review the explanations below and retake anytime to sharpen your score."
                    )}
              </p>

              {/* Certificate Download Box */}
              <div className="mx-auto max-w-md rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] p-5 space-y-3 text-left">
                <label className="block text-xs font-bold text-[#1B4332]">
                  {t("సర్టిఫికేట్ కోసం మీ పేరు నమోదు చేయండి:", "Enter your name for the Certificate:")}
                </label>
                <input
                  type="text"
                  value={learnerName}
                  onChange={(e) => setLearnerName(e.target.value)}
                  placeholder={t("ఉదా: లక్ష్మీ నారాయణ / మీ పేరు", "e.g., Siva Prasad / Your Name")}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
                />
                <Button type="button" className="w-full" onClick={downloadCertificate}>
                  <Download className="h-4 w-4" />
                  <span>{t("సర్టిఫికేట్ డౌన్‌లోడ్ చేయండి (PNG)", "Download Completion Certificate")}</span>
                </Button>
              </div>

              <div>
                <Button type="button" variant="outline" onClick={handleRestart}>
                  <RotateCcw className="h-4 w-4" />
                  <span>{t("క్విజ్ మళ్ళీ ప్రారంభించండి", "Restart Quiz")}</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Answer Review List */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-bold text-[#0F172A]">
                {t("అన్ని ప్రశ్నలు & సరైన సమాధానాల సమీక్ష", "Answer Key & Explanations")}
              </h3>
              <div className="space-y-3">
                {QUIZ_QUESTIONS.map((q, i) => {
                  const userAns = answers[i];
                  const isCorrect = userAns === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border p-4 text-sm ${
                        isCorrect ? "border-emerald-200 bg-emerald-50/40" : "border-red-200 bg-red-50/40"
                      }`}
                    >
                      <p className="font-bold text-[#0F172A]">
                        {i + 1}. {t(q.questionTe, q.questionEn)}
                      </p>
                      <p className="text-xs text-emerald-800 font-semibold mt-1">
                        {t("సరైన సమాధానం:", "Correct:")}{" "}
                        {lang === "te" ? q.optionsTe[q.correctIndex] : q.optionsEn[q.correctIndex]}
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        {t(q.explanationTe, q.explanationEn)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
