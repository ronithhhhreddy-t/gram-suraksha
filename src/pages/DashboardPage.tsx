import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  AlertCircle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Database,
  History,
  Info,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Trophy,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { SCAM_MODULES } from "@/data/scams";
import { QUIZ_QUESTIONS } from "@/data/quizQuestions";
import { DEMO_DASHBOARD_DATA } from "@/data/safetyData";
import { formatTimestamp } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type LogFilter = "all" | "user_session" | "demo_workshop";

export const DashboardPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { progress, resetProgress } = useProgress();
  const [logFilter, setLogFilter] = useState<LogFilter>("all");

  const scamPercent = Math.round((progress.learnedScams.length / SCAM_MODULES.length) * 100);
  const upiPercent = Math.round((progress.completedUpiModes.length / 5) * 100);
  const fakeAccuracy =
    progress.fakeDetectorAttempts > 0
      ? Math.round((progress.fakeDetectorCorrect / progress.fakeDetectorAttempts) * 100)
      : 0;
  const quizPercent = Math.round((progress.quizBestScore / QUIZ_QUESTIONS.length) * 100);

  const filteredLogs = progress.logs.filter((entry) => {
    if (logFilter === "all") return true;
    return entry.source === logFilter;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      {/* Header & Honest Data Distinction Banner */}
      <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <Badge variant="default">
              <BarChart3 className="h-3.5 w-3.5" />
              {t("ప్రదర్శన డ్యాష్‌బోర్డ్ & లాగ్స్", "Demonstration Dashboard & Logs")}
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              {t("గ్రామ అవగాహన డ్యాష్‌బోర్డ్", "Village Awareness Dashboard")}
            </h1>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={resetProgress}>
            <RotateCcw className="h-4 w-4" />
            <span>{t("నా అభ్యాస డేటా రీసెట్", "Reset My Local Progress")}</span>
          </Button>
        </div>

        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
          <Info className="h-5 w-5 text-[#D97706] shrink-0 mt-0.5" />
          <p>
            {t(
              "పారదర్శకత గమనిక: పై విభాగంలో కనిపించే పురోగతి మీ ప్రస్తుత బ్రౌజర్ (LocalStorage) నుండి వస్తుంది. దిగువ చూపబడిన 'గ్రామ వర్క్‌షాప్ & గందరగోళ అంశాలు' కేవలం డెమో/నమూనా (Sample Demo Data) మాత్రమే — ఇవి అసలైన గ్రామ జనాభా సర్వే గణాంకాలు కావు.",
              "Transparency Notice: 'Your Live Learning Progress' is stored locally in this browser. 'Sample Workshop Topics & Misunderstood Scams' are clearly marked Demo/Sample Data for Community Service Project evaluation—not claimed as live village survey statistics."
            )}
          </p>
        </div>
      </div>

      {/* SECTION 1: LIVE LOCALSTORAGE USER PROGRESS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#0F172A] flex items-center gap-2">
            <Activity className="h-5 w-5 text-[#1B4332]" />
            <span>{t("మీ ప్రస్తుత అభ్యాస పురోగతి (Live LocalStorage)", "Your Live Learning Progress")}</span>
          </h2>
          <Badge variant="success">{t("స్థానిక బ్రౌజర్ డేటా", "Live Browser State")}</Badge>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <BookOpen className="h-5 w-5 text-[#1B4332]" />
                <span className="text-xs font-bold text-slate-500">11 {t("పాఠాలు", "Modules")}</span>
              </div>
              <p className="text-2xl font-extrabold text-[#0F172A]">
                {progress.learnedScams.length} / {SCAM_MODULES.length}
              </p>
              <p className="text-xs font-semibold text-slate-600">
                {t("నేర్చుకున్న మోసాల పాఠాలు", "Scam Modules Learned")}
              </p>
              <Progress value={scamPercent} />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <Smartphone className="h-5 w-5 text-[#EA580C]" />
                <span className="text-xs font-bold text-slate-500">5 {t("మోడ్‌లు", "Modes")}</span>
              </div>
              <p className="text-2xl font-extrabold text-[#0F172A]">
                {progress.completedUpiModes.length} / 5
              </p>
              <p className="text-xs font-semibold text-slate-600">
                {t("UPI సిమ్యులేటర్ సాధన", "UPI Simulator Modes")}
              </p>
              <Progress value={upiPercent} indicatorClassName="bg-[#EA580C]" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <ShieldCheck className="h-5 w-5 text-[#2D6A4F]" />
                <span className="text-xs font-bold text-slate-500">
                  {progress.fakeDetectorAttempts} {t("ప్రయత్నాలు", "Checks")}
                </span>
              </div>
              <p className="text-2xl font-extrabold text-[#0F172A]">{fakeAccuracy}%</p>
              <p className="text-xs font-semibold text-slate-600">
                {t("నకిలీ గుర్తింపు ఖచ్చితత్వం", "Fake Detector Accuracy")}
              </p>
              <Progress value={fakeAccuracy} />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <Trophy className="h-5 w-5 text-[#D97706]" />
                <span className="text-xs font-bold text-slate-500">
                  {progress.quizAttempts} {t("సార్లు", "Attempts")}
                </span>
              </div>
              <p className="text-2xl font-extrabold text-[#0F172A]">
                {progress.quizBestScore} / {QUIZ_QUESTIONS.length}
              </p>
              <p className="text-xs font-semibold text-slate-600">
                {t("క్విజ్ ఉత్తమ స్కోరు", "Best Quiz Score")}
              </p>
              <Progress value={quizPercent} indicatorClassName="bg-[#D97706]" />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SECTION 2: DEMO / SAMPLE VILLAGE WORKSHOP INSIGHTS */}
      <section className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-[#0F172A]">
                {t("ప్రధాన అవగాహన అంశాలు", "Core Awareness Topics")}
              </h2>
              <Badge variant="accent">
                <Database className="h-3 w-3" />
                {t("డెమో నమూనా", "DEMO DATA")}
              </Badge>
            </div>
            <p className="text-xs text-slate-600">
              {t(
                "ప్రదర్శన కోసం రూపొందించిన అంశాల ప్రాధాన్యత సూచిక (నమూనా డేటా).",
                "Illustrative demonstration curriculum focus indicators (Sample Data)."
              )}
            </p>
            <div className="space-y-3.5 pt-1">
              {DEMO_DASHBOARD_DATA.coveredTopics.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span>{t(item.topicTe, item.topicEn)}</span>
                    <span className="text-xs text-[#1B4332]">{item.tag}</span>
                  </div>
                  <Progress value={item.focusLevel} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-[#0F172A]">
                {t("తరచుగా గందరగోళం కలిగించే మోసాలు", "Frequently Misunderstood Scam Types")}
              </h2>
              <Badge variant="accent">
                <Database className="h-3 w-3" />
                {t("డెమో నమూనా", "DEMO DATA")}
              </Badge>
            </div>
            <div className="space-y-3">
              {DEMO_DASHBOARD_DATA.commonlyMisunderstoodScams.map((scam, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-3.5 space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-sm text-[#0F172A] flex items-center gap-1.5">
                      <AlertCircle className="h-4 w-4 text-[#EA580C] shrink-0" />
                      {t(scam.nameTe, scam.nameEn)}
                    </span>
                    <Badge variant="danger">{t(scam.difficultyTe, scam.difficultyEn)}</Badge>
                  </div>
                  <p className="text-xs text-slate-600">{t(scam.noteTe, scam.noteEn)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Sample Village Session Highlights */}
      <section className="grid gap-5 md:grid-cols-2">
        {DEMO_DASHBOARD_DATA.sampleVillageSessions.map((vs, idx) => (
          <Card key={idx} className="border-l-4 border-l-[#1B4332]">
            <CardContent className="p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-extrabold text-[#1B4332]">{vs.village}</h3>
                <Badge variant="outline" className="whitespace-nowrap shrink-0">
                  {vs.mandal} • DEMO
                </Badge>
              </div>
              <p className="text-sm font-semibold text-[#0F172A]">
                {t(vs.sessionTypeTe, vs.sessionTypeEn)}
              </p>
              <p className="text-xs text-slate-600">
                {t("చర్చించిన అంశాలు:", "Topics Covered:")} {t(vs.topicsCoveredTe, vs.topicsCoveredEn)}
              </p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* SECTION 3: ALL ACTIVITY & WORKSHOP LOGS */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <History className="h-5 w-5 text-[#1B4332]" />
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                {t(
                  `అభ్యాస & వర్క్‌షాప్ లాగ్స్ (${filteredLogs.length})`,
                  `Activity & Awareness Logs (${filteredLogs.length})`
                )}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant={logFilter === "all" ? "default" : "outline"}
                onClick={() => setLogFilter("all")}
              >
                {t("అన్నీ", "All Logs")}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={logFilter === "user_session" ? "default" : "outline"}
                onClick={() => setLogFilter("user_session")}
              >
                {t("నా సెషన్ లాగ్స్", "My Session Logs")}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={logFilter === "demo_workshop" ? "default" : "outline"}
                onClick={() => setLogFilter("demo_workshop")}
              >
                {t("డెమో వర్క్‌షాప్ లాగ్స్", "Demo Workshop Logs")}
              </Button>
            </div>
          </div>

          <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={log.source === "user_session" ? "success" : "accent"}>
                      {log.source === "user_session"
                        ? t("వినియోగదారు సెషన్", "Live Session")
                        : t("డెమో వర్క్‌షాప్", "Demo Log")}
                    </Badge>
                    <Badge variant="outline">{log.category}</Badge>
                    {log.village && <Badge variant="default">{log.village}</Badge>}
                  </div>
                  <p className="text-sm font-bold text-[#0F172A] pt-1">
                    {t(log.actionTe, log.actionEn)}
                  </p>
                  {(log.detailsTe || log.detailsEn) && (
                    <p className="text-xs text-slate-600">
                      {t(log.detailsTe || "", log.detailsEn || "")}
                    </p>
                  )}
                </div>
                <span className="text-xs font-medium text-slate-500 shrink-0">
                  {formatTimestamp(log.timestamp, lang)}
                </span>
              </div>
            ))}

            {filteredLogs.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
                {t(
                  "ఈ విభాగంలో ఇంకా లాగ్స్ లేవు. పాఠాలు చదవండి లేదా సిమ్యులేటర్ ఉపయోగించండి.",
                  "No logs in this filter yet. Try completing a scam lesson, simulator, or quiz!"
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/scams">
              <Button size="sm" variant="secondary">
                <CheckCircle2 className="h-4 w-4" />
                <span>{t("మోసాల పాఠాలు పూర్తి చేయండి", "Complete Scam Lessons")}</span>
              </Button>
            </Link>
            <Link to="/quiz">
              <Button size="sm" variant="outline">
                <span>{t("క్విజ్ రాయండి", "Take Quiz")}</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
