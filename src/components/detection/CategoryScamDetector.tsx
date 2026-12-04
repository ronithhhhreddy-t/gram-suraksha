import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Info, SearchCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { CategoryScamScenario } from "@/data/detectionScenarios";
import {
  analyzeMessageContent,
  type DetectionAnalysisResult,
  type DetectionChannel,
} from "@/lib/detectionEngine";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";
import { RiskAnalysisDisplay } from "./RiskAnalysisDisplay";

interface CategoryScamDetectorProps {
  channel: Extract<DetectionChannel, "social" | "job" | "investment">;
  titleTe: string;
  titleEn: string;
  subtitleTe: string;
  subtitleEn: string;
  scenarios: CategoryScamScenario[];
  placeholderTe: string;
  placeholderEn: string;
  advisoryTe: string;
  advisoryEn: string;
}

export const CategoryScamDetector: React.FC<CategoryScamDetectorProps> = ({
  channel,
  titleTe,
  titleEn,
  subtitleTe,
  subtitleEn,
  scenarios,
  placeholderTe,
  placeholderEn,
  advisoryTe,
  advisoryEn,
}) => {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(scenarios[0].id);
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState<DetectionAnalysisResult | null>(null);

  const active = scenarios.find((s) => s.id === selectedId) ?? scenarios[0];

  const handleAnalyze = () => {
    setResult(analyzeMessageContent({ text: inputText, channel }));
  };

  return (
    <div className="space-y-6">
      {/* Live Analyzer Box */}
      <Card className="border-t-4 border-t-[#1B4332]">
        <CardContent className="p-6 space-y-4">
          <div>
            <Badge variant="default">{t(titleTe, titleEn)}</Badge>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-2">
              {t(titleTe, titleEn)}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{t(subtitleTe, subtitleEn)}</p>
          </div>

          <textarea
            rows={3}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t(placeholderTe, placeholderEn)}
            className="w-full rounded-2xl border-2 border-[#D8D0C1] bg-[#FAF8F4] p-4 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button type="button" onClick={handleAnalyze}>
              <SearchCheck className="h-4 w-4" />
              <span>{t("సందేశాన్ని తనిఖీ చేయండి", "Check Message")}</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setInputText(t(active.exampleTe, active.exampleEn));
                setResult(null);
              }}
            >
              {t("ఎంచుకున్న ఉదాహరణను పరీక్షించండి", "Load Active Scenario into Analyzer")}
            </Button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#FAF8F4] px-4 py-2.5 text-xs text-slate-700 flex items-start gap-2">
            <Info className="h-4 w-4 text-[#1B4332] shrink-0 mt-0.5" />
            <span>{t(advisoryTe, advisoryEn)}</span>
          </div>
        </CardContent>
      </Card>

      <RiskAnalysisDisplay result={result} />

      {/* Interactive Scenario Explorer */}
      <Card>
        <CardContent className="p-6 space-y-5">
          <h3 className="text-lg font-extrabold text-[#0F172A]">
            {t(
              `సాధారణ మోసాల రకాలు (${scenarios.length} దృశ్యాలు)`,
              `Common Scam Patterns (${scenarios.length} Scenarios)`
            )}
          </h3>

          <div className="flex flex-wrap gap-2">
            {scenarios.map((sc, i) => (
              <Button
                key={sc.id}
                type="button"
                size="sm"
                variant={selectedId === sc.id ? "default" : "outline"}
                onClick={() => setSelectedId(sc.id)}
              >
                {i + 1}. {t(sc.typeTe, sc.typeEn)}
              </Button>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-[#E5DFD3] bg-[#FAF8F4] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-lg font-bold text-[#1B4332]">
                {t(active.typeTe, active.typeEn)}
              </h4>
              <VoiceGuidanceButton
                compact
                textTe={`${active.typeTe}. ఉదాహరణ: ${active.exampleTe}. సలహా: ${active.adviceTe}`}
                textEn={`${active.typeEn}. Example: ${active.exampleEn}. Safety advice: ${active.adviceEn}`}
                labelTe="వినండి"
                labelEn="Listen"
              />
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-4 text-sm text-slate-800">
              <span className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                {t("ఉదాహరణ:", "Example:")}
              </span>
              {t(active.exampleTe, active.exampleEn)}
            </div>

            <div className="flex flex-wrap gap-2">
              {(t("te", "en") === "te" ? active.signsTe : active.signsEn).map((sign, i) => (
                <Badge key={i} variant="danger">
                  <AlertTriangle className="h-3 w-3" />
                  <span>{sign}</span>
                </Badge>
              ))}
            </div>

            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-950 flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>{t(active.adviceTe, active.adviceEn)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
