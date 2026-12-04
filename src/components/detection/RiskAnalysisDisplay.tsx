import React from "react";
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Info,
  Link2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { DetectionAnalysisResult } from "@/lib/detectionEngine";
import type { GeminiAnalysisLayer } from "@/lib/geminiAnalyzer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";
import { EmergencyResponseBanner } from "./EmergencyResponseBanner";

interface RiskAnalysisDisplayProps {
  result: DetectionAnalysisResult | null;
  isLoading?: boolean;
  geminiInsight?: GeminiAnalysisLayer | null;
}

export const RiskAnalysisDisplay: React.FC<RiskAnalysisDisplayProps> = ({
  result,
  isLoading = false,
  geminiInsight = null,
}) => {
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <Card className="border-2 border-[#E5DFD3]">
        <CardContent className="p-8 text-center space-y-3">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#1B4332]/20 border-t-[#1B4332]" />
          <p className="text-sm font-semibold text-[#1B4332]">
            {t("సందేశంలోని ప్రమాద సంకేతాలను పరిశీలిస్తోంది...", "Inspecting patterns and risk indicators locally...")}
          </p>
        </CardContent>
      </Card>
    );
  }

  if (!result) return null;

  const getVisualTheme = () => {
    switch (result.riskLevel) {
      case "very_high":
        return {
          border: "border-red-400 bg-red-50/50",
          badgeBg: "bg-red-700 text-white",
          barColor: "bg-red-600",
          icon: <AlertOctagon className="h-7 w-7 text-red-700" />,
          labelTe: "80–100: అత్యంత తీవ్రమైన మోస సంకేతాలు",
          labelEn: "80–100: Multiple Serious Warning Signs",
        };
      case "high":
        return {
          border: "border-orange-400 bg-orange-50/50",
          badgeBg: "bg-orange-600 text-white",
          barColor: "bg-orange-500",
          icon: <ShieldAlert className="h-7 w-7 text-orange-700" />,
          labelTe: "60–79: అధిక అనుమానాస్పదం",
          labelEn: "60–79: High Suspicion",
        };
      case "caution":
        return {
          border: "border-amber-400 bg-amber-50/60",
          badgeBg: "bg-amber-600 text-white",
          barColor: "bg-amber-500",
          icon: <AlertTriangle className="h-7 w-7 text-amber-700" />,
          labelTe: "30–59: జాగ్రత్త అవసరం (Caution)",
          labelEn: "30–59: Caution",
        };
      case "undetermined":
        return {
          border: "border-slate-300 bg-slate-50",
          badgeBg: "bg-slate-600 text-white",
          barColor: "bg-slate-400",
          icon: <HelpCircle className="h-7 w-7 text-slate-600" />,
          labelTe: "నిర్ధారించలేము",
          labelEn: "Unable to Determine",
        };
      default:
        return {
          border: "border-emerald-300 bg-emerald-50/50",
          badgeBg: "bg-emerald-700 text-white",
          barColor: "bg-emerald-600",
          icon: <ShieldCheck className="h-7 w-7 text-emerald-700" />,
          labelTe: "0–29: స్పష్టమైన హెచ్చరిక సంకేతాలు కనబడలేదు",
          labelEn: "0–29: Low Apparent Risk Indicators",
        };
    }
  };

  const theme = getVisualTheme();

  const verdictLabel = () => {
    if (result.verdict === "likely_suspicious")
      return t("అనుమానాస్పదంగా ఉంది (Likely Suspicious)", "Likely Suspicious");
    if (result.verdict === "potentially_suspicious")
      return t("సందేహాస్పదంగా ఉంది (Potentially Suspicious)", "Potentially Suspicious");
    if (result.verdict === "unable_to_determine")
      return t("నిర్ధారించలేము (Unable to Determine)", "Unable to Determine");
    return t(
      "స్పష్టమైన హెచ్చరిక సంకేతాలు కనబడలేదు",
      "No Obvious Warning Signs Detected"
    );
  };

  const speechTe = `విశ్లేషణ ఫలితం: ${verdictLabel()}. అంచనా రిస్క్ స్కోరు ${result.riskScore}. ${result.recommendedActionTe}`;
  const speechEn = `Analysis verdict: ${verdictLabel()}. Educational heuristic score ${result.riskScore} out of 100. ${result.recommendedActionEn}`;

  return (
    <div className="space-y-5">
      <Card className={`border-2 ${theme.border}`}>
        <CardContent className="p-6 space-y-5">
          {/* Header & Score */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              {theme.icon}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t("ఆఫ్‌లైన్ నియమ-ఆధారిత విశ్లేషణ (Rule-Based Heuristic)", "Offline Rule-Based Analysis")}
                </p>
                <h3 className="text-xl font-extrabold text-[#0F172A]">{verdictLabel()}</h3>
                <p className="text-xs font-semibold text-slate-700 mt-0.5">
                  {t(result.riskCategoryTe, result.riskCategoryEn)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="block text-[11px] font-bold text-slate-500">
                  {t("అవగాహన రిస్క్ స్కోర్", "Heuristic Score")}
                </span>
                <span className="text-3xl font-extrabold text-[#0F172A]">
                  {result.riskScore}
                  <span className="text-sm font-normal text-slate-500">/100</span>
                </span>
              </div>
              <VoiceGuidanceButton
                compact
                textTe={speechTe}
                textEn={speechEn}
                labelTe="ఫలితం వినండి"
                labelEn="Listen"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Progress value={result.riskScore} indicatorClassName={theme.barColor} />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600">
              <span>{t(theme.labelTe, theme.labelEn)}</span>
              <Badge variant="outline">
                {t("గుర్తించిన రకం:", "Detected Category:")} {result.detectedType.toUpperCase()}
              </Badge>
            </div>
          </div>

          {/* Warning Signs Breakdown */}
          {result.indicators.length > 0 ? (
            <div className="space-y-3">
              <h4 className="text-sm font-extrabold text-[#0F172A]">
                {t(
                  `గుర్తించిన హెచ్చరిక సంకేతాలు (${result.indicators.length})`,
                  `Detected Warning Signs (${result.indicators.length})`
                )}
              </h4>
              <div className="grid gap-3 md:grid-cols-2">
                {result.indicators.map((ind) => (
                  <div
                    key={ind.id}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-red-800">
                        {t(ind.titleTe, ind.titleEn)}
                      </span>
                      <Badge variant="danger">+{ind.weight}</Badge>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {t(ind.explanationTe, ind.explanationEn)}
                    </p>
                    {ind.matchedSnippet && (
                      <p className="text-[11px] font-mono bg-slate-100 rounded px-2 py-0.5 text-slate-700 inline-block break-all">
                        {t("గుర్తించిన భాగం:", "Matched:")} "{ind.matchedSnippet}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-200 bg-white p-4 text-sm text-slate-700 flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                {t(
                  "మా స్థానిక ప్యాటర్న్ నియమాలలో స్పష్టమైన మోస పదాలు కనబడలేదు. అయినప్పటికీ, పంపినవారు నిజమైనవారని దీని అర్థం కాదు — ఎల్లప్పుడూ అధికారికంగా ధృవీకరించండి.",
                  "No obvious scam patterns matched our local rules. However, absence of flags never proves a message is genuine—always verify independently."
                )}
              </span>
            </div>
          )}

          {/* Extracted URL Structure (never clickable!) */}
          {result.urlsFound.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
              <p className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                <Link2 className="h-4 w-4 text-[#EA580C]" />
                <span>
                  {t(
                    "గుర్తించిన లింక్‌లు (భద్రత కోసం క్లిక్ చేయకుండా చూపించబడింది)",
                    "Extracted URLs (Displayed safely as plain text — never auto-visited)"
                  )}
                </span>
              </p>
              <div className="space-y-1.5">
                {result.urlsFound.map((u, i) => (
                  <div key={i} className="text-xs font-mono bg-slate-100 rounded-lg p-2.5 break-all">
                    <div>
                      <strong>Host:</strong> {u.rootDomain} | <strong>Protocol:</strong> {u.protocol}
                      {u.isShortener && " | [URL SHORTENER]"}
                      {u.isIpBased && " | [IP ADDRESS URL]"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Safe Action */}
          <div className="rounded-xl border border-[#1B4332]/25 bg-white p-4 space-y-1">
            <p className="text-xs font-extrabold uppercase text-[#1B4332]">
              {t("సూచించిన సురక్షిత చర్య", "Recommended Safe Action")}
            </p>
            <p className="text-sm font-semibold text-[#0F172A]">
              {t(result.recommendedActionTe, result.recommendedActionEn)}
            </p>
          </div>

          {/* Heuristic & Non-Genuine Disclaimer */}
          <div className="rounded-xl bg-white/80 border border-slate-200 p-3 text-xs text-slate-600 flex items-start gap-2">
            <Info className="h-4 w-4 text-[#1B4332] shrink-0 mt-0.5" />
            <span>{t(result.educationalNoteTe, result.educationalNoteEn)}</span>
          </div>
        </CardContent>
      </Card>

      {geminiInsight && (
        <Card className="border-2 border-[#1B4332]/25 bg-[#F4EFE4]/60">
          <CardContent className="p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-extrabold text-sm text-[#1B4332]">
                <Sparkles className="h-4 w-4 text-[#D97706]" />
                <span>
                  {t(
                    "Gemini AI అదనపు విద్యా వివరణ (Optional Layer)",
                    "Gemini AI Additional Educational Layer"
                  )}
                </span>
              </div>
              <Badge variant={geminiInsight.status === "success" ? "success" : "outline"}>
                {geminiInsight.status === "success"
                  ? geminiInsight.modelUsed || "Gemini"
                  : t("ఆఫ్‌లైన్ ఫాల్‌బ్యాక్", "Offline Fallback")}
              </Badge>
            </div>
            <p className="text-sm text-[#0F172A] leading-relaxed">
              {t(geminiInsight.summaryTe, geminiInsight.summaryEn)}
            </p>
            {(t("te", "en") === "te" ? geminiInsight.keyReasonsTe : geminiInsight.keyReasonsEn)
              .length > 0 && (
              <ul className="space-y-1 text-xs text-slate-700 list-disc pl-5">
                {(t("te", "en") === "te"
                  ? geminiInsight.keyReasonsTe
                  : geminiInsight.keyReasonsEn
                ).map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            )}
            <p className="text-xs font-semibold text-[#1B4332]">
              {t("సూచన:", "Safe Next Step:")}{" "}
              {t(geminiInsight.safeNextStepTe, geminiInsight.safeNextStepEn)}
            </p>
          </CardContent>
        </Card>
      )}

      {result.riskScore >= 30 && <EmergencyResponseBanner compact={result.riskScore < 60} />}
    </div>
  );
};
