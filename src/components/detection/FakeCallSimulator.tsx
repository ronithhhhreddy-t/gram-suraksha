import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneOff,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { FAKE_CALL_SCENARIOS } from "@/data/detectionScenarios";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";

export const FakeCallSimulator: React.FC = () => {
  const { t } = useLanguage();
  const { addCustomLog } = useProgress();

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [callStage, setCallStage] = useState<"ringing" | "active" | "ended">("active");
  const [selectedOpt, setSelectedOpt] = useState<"A" | "B" | "C" | null>(null);

  const scenario = FAKE_CALL_SCENARIOS[scenarioIdx];

  const selectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setCallStage("ringing");
    setSelectedOpt(null);
  };

  const handleAnswerOption = (opt: "A" | "B" | "C") => {
    if (selectedOpt !== null) return;
    setSelectedOpt(opt);
    const isCorrect = opt === scenario.correctOption;
    addCustomLog(
      "fake_detector",
      `ఫేక్ కాల్ సిమ్యులేటర్ (#${scenario.number}): ${isCorrect ? "సరైన నిర్ణయం" : "సమీక్షించబడింది"}`,
      `Fake Call Simulator (#${scenario.number}): ${isCorrect ? "Correct Action" : "Reviewed"}`
    );
  };

  const handleReplay = () => {
    setCallStage("ringing");
    setSelectedOpt(null);
  };

  return (
    <div className="space-y-6">
      {/* Scenario Picker */}
      <Card className="border-t-4 border-t-[#1B4332]">
        <CardContent className="p-6 space-y-4">
          <div>
            <Badge variant="accent">
              <PhoneIncoming className="h-3.5 w-3.5" />
              {t("నకిలీ ఫోన్ కాల్ సిమ్యులేటర్ (10 దృశ్యాలు)", "Fake Phone Call Simulator (10 Scenarios)")}
            </Badge>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-2">
              {t("ఫోన్ కాల్ మోసాలను ఎదుర్కొనే శిక్షణ", "Practice Handling Suspicious Phone Calls")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {t(
                "ఇవి కల్పిత ఫోన్ నంబర్లు మరియు కల్పిత సంభాషణలు మాత్రమే. నిజమైన కాల్స్ చేయబడవు.",
                "All phone numbers and conversations below are fictional educational simulations. No real calls are made."
              )}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FAKE_CALL_SCENARIOS.map((sc, i) => (
              <Button
                key={sc.id}
                type="button"
                size="sm"
                variant={scenarioIdx === i ? "default" : "outline"}
                onClick={() => selectScenario(i)}
              >
                <span>#{sc.number}</span>
                <span className="hidden sm:inline">{t(sc.roleTe, sc.roleEn)}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Simulator Grid */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Simulated Incoming Call Smartphone Screen */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[340px] rounded-[2.4rem] border-[8px] border-[#0F172A] bg-gradient-to-b from-[#142F23] to-[#0F172A] text-white shadow-xl overflow-hidden">
            <div className="px-5 py-3 flex items-center justify-between text-[11px] text-emerald-200 border-b border-white/10">
              <span>{t("ఇన్‌కమింగ్ కాల్ డెమో", "INCOMING CALL DEMO")}</span>
              <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300 font-bold">
                FICTIONAL
              </span>
            </div>

            <div className="p-6 text-center space-y-4 min-h-[370px] flex flex-col justify-between">
              <div className="space-y-2 pt-2">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 ring-4 ring-amber-400/40">
                  <PhoneCall className="h-8 w-8 text-amber-300" />
                </div>
                <p className="text-xs uppercase tracking-wider text-amber-300 font-bold">
                  {callStage === "ringing"
                    ? t("రింగ్ అవుతోంది...", "Ringing...")
                    : callStage === "active"
                    ? t("కాల్ సంభాషణ నడుస్తోంది (00:18)", "Call Active (00:18)")
                    : t("కాల్ కట్ చేయబడింది", "Call Disconnected")}
                </p>
                <h3 className="text-lg font-extrabold">
                  {t(scenario.callerLabelTe, scenario.callerLabelEn)}
                </h3>
                <p className="text-xs text-slate-300 font-mono">{scenario.fictionalNumber}</p>
              </div>

              {callStage === "ringing" && (
                <div className="space-y-4 pt-4">
                  <p className="text-xs text-slate-300">
                    {t(
                      "అపరిచిత కాల్ ఆన్ చేసి ఏమి అడుగుతున్నారో వినండి లేదా నేరుగా తిరస్కరించండి.",
                      "Answer the demo call to hear the fictional script, or decline safely."
                    )}
                  </p>
                  <div className="flex items-center justify-center gap-6">
                    <button
                      type="button"
                      onClick={() => setCallStage("ended")}
                      className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 hover:bg-red-700 cursor-pointer"
                      aria-label="Decline demo call"
                    >
                      <PhoneOff className="h-6 w-6" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCallStage("active")}
                      className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 hover:bg-emerald-700 animate-pulse cursor-pointer"
                      aria-label="Answer demo call"
                    >
                      <Phone className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              )}

              {callStage === "active" && (
                <div className="space-y-3 text-left">
                  <div className="rounded-2xl bg-white/10 p-3.5 text-xs sm:text-sm leading-relaxed text-white border border-white/15">
                    <span className="block text-[10px] font-bold text-amber-300 mb-1">
                      {t("కాలర్ మాటలు:", "Caller says:")}
                    </span>
                    {t(scenario.dialogueTe, scenario.dialogueEn)}
                  </div>
                  <div className="flex justify-center">
                    <VoiceGuidanceButton
                      compact
                      textTe={scenario.dialogueTe}
                      textEn={scenario.dialogueEn}
                      labelTe="కాల్ వాయిస్ వినండి"
                      labelEn="Play Caller Voice"
                    />
                  </div>
                </div>
              )}

              {callStage === "ended" && (
                <div className="rounded-2xl bg-emerald-900/60 border border-emerald-500/40 p-4 text-xs text-emerald-100">
                  {t(
                    "కాల్ డిస్‌కనెక్ట్ చేయబడింది! కుడి వైపున ప్రశ్నకు సమాధానం ఇవ్వండి లేదా మళ్ళీ ప్లే చేయండి.",
                    "Call disconnected! Complete the decision question on the right or replay the conversation."
                  )}
                </div>
              )}

              <div className="pt-2 flex justify-center">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleReplay}
                  className="bg-white/10 border-white/25 text-white hover:bg-white/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t("సంభాషణ మళ్ళీ ప్లే చేయి", "Replay Conversation")}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Decision Quiz for Call */}
        <div className="lg:col-span-7 space-y-5">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-[#0F172A]">
                  #{scenario.number}. {t(scenario.roleTe, scenario.roleEn)}
                </h3>
                <Badge variant="outline">{t("నిర్ణయ పరీక్ష", "Decision Check")}</Badge>
              </div>

              <div className="rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] p-4 text-sm text-slate-800">
                <strong className="text-[#1B4332] block text-xs uppercase mb-1">
                  {t("కాలర్ సంభాషణ:", "Caller Script:")}
                </strong>
                {t(scenario.dialogueTe, scenario.dialogueEn)}
              </div>

              <h4 className="font-bold text-base text-[#0F172A]">
                {t("ఈ పరిస్థితిలో మీరు ఏం చేయాలి?", "What should you do?")}
              </h4>

              <div className="space-y-2.5">
                {scenario.options.map((opt) => {
                  const isSelected = selectedOpt === opt.id;
                  const isCorrect = opt.id === scenario.correctOption;
                  let cls = "border-[#D8D0C1] bg-white hover:bg-[#F4EFE4] text-[#0F172A]";
                  if (selectedOpt !== null) {
                    if (isCorrect) cls = "border-emerald-600 bg-emerald-50 text-emerald-950 font-bold";
                    else if (isSelected) cls = "border-red-500 bg-red-50 text-red-900";
                    else cls = "border-slate-200 bg-slate-50 text-slate-500";
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={selectedOpt !== null}
                      onClick={() => handleAnswerOption(opt.id)}
                      className={`w-full rounded-xl border-2 px-4 py-3 text-left text-sm font-medium flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span>
                        <strong className="mr-2">{opt.id}.</strong>
                        {t(opt.textTe, opt.textEn)}
                      </span>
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
                <div className="space-y-3 pt-2">
                  <div
                    className={`rounded-2xl border-2 p-4 space-y-2 ${
                      selectedOpt === scenario.correctOption
                        ? "border-emerald-300 bg-emerald-50"
                        : "border-red-300 bg-red-50"
                    }`}
                  >
                    <p className="font-extrabold text-sm">
                      {selectedOpt === scenario.correctOption
                        ? t("సరైన నిర్ణయం! మీరు సురక్షితంగా ఉన్నారు.", "Correct Decision! Well done.")
                        : t("జాగ్రత్త! ఇది సురక్షితమైన ఎంపిక కాదు.", "Incorrect! Review why this is dangerous.")}
                    </p>
                    <p className="text-sm text-slate-800">
                      {t(scenario.explanationTe, scenario.explanationEn)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs space-y-1">
                    <p className="font-extrabold text-amber-950 flex items-center gap-1.5">
                      <AlertTriangle className="h-4 w-4 text-[#EA580C]" />
                      <span>{t("ప్రమాదకరమైన మాట (Dangerous Statement):", "Dangerous Statement:")}</span>
                    </p>
                    <p className="font-semibold text-red-800">
                      {t(scenario.dangerousStatementTe, scenario.dangerousStatementEn)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-300 bg-white p-3.5 text-xs space-y-1">
                    <p className="font-extrabold text-[#1B4332] flex items-center gap-1.5">
                      <ShieldAlert className="h-4 w-4" />
                      <span>{t("అత్యంత సురక్షితమైన చర్య:", "Safest Action:")}</span>
                    </p>
                    <p className="text-slate-700">
                      {t(scenario.safestActionTe, scenario.safestActionEn)}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
