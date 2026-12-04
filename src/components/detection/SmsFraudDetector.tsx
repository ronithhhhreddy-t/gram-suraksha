import React, { useState } from "react";
import { ClipboardPaste, Eraser, MessageSquareText, SearchCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { SAMPLE_SMS_LIST } from "@/data/detectionScenarios";
import { analyzeMessageContent, type DetectionAnalysisResult } from "@/lib/detectionEngine";
import { fetchOptionalGeminiInsight, type GeminiAnalysisLayer } from "@/lib/geminiAnalyzer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GeminiConsentToggle } from "./GeminiConsentToggle";
import { RiskAnalysisDisplay } from "./RiskAnalysisDisplay";

export const SmsFraudDetector: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const { addCustomLog } = useProgress();

  const [smsText, setSmsText] = useState("");
  const [selectedSample, setSelectedSample] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DetectionAnalysisResult | null>(null);
  const [useGemini, setUseGemini] = useState(false);
  const [geminiInsight, setGeminiInsight] = useState<GeminiAnalysisLayer | null>(null);
  const [clipboardError, setClipboardError] = useState<string | null>(null);

  const handlePaste = async () => {
    setClipboardError(null);
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        setClipboardError(
          t(
            "బ్రౌజర్ క్లిప్‌బోర్డ్ అనుమతి ఇవ్వలేదు — దయచేసి బాక్స్‌లో లాంగ్-ప్రెస్ లేదా Ctrl+V తో పేస్ట్ చేయండి.",
            "Clipboard access unavailable — please paste manually inside the text box."
          )
        );
        return;
      }
      const clip = await navigator.clipboard.readText();
      if (clip) {
        setSmsText(clip);
      } else {
        setClipboardError(t("క్లిప్‌బోర్డ్ ఖాళీగా ఉంది.", "Clipboard is empty."));
      }
    } catch {
      setClipboardError(
        t(
          "క్లిప్‌బోర్డ్ పేస్ట్ అనుమతి నిరాకరించబడింది — బాక్స్‌లో నేరుగా టైప్ లేదా పేస్ట్ చేయండి.",
          "Clipboard permission denied — please paste directly into the box."
        )
      );
    }
  };

  const handleSampleChange = (sampleId: string) => {
    setSelectedSample(sampleId);
    const found = SAMPLE_SMS_LIST.find((s) => s.id === sampleId);
    if (found) {
      setSmsText(lang === "te" ? found.textTe : found.textEn);
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    setIsLoading(true);
    setResult(null);
    setGeminiInsight(null);
    const res = analyzeMessageContent({ text: smsText, channel: "sms" });
    setResult(res);
    addCustomLog(
      "fake_detector",
      `SMS డిటెక్టర్ పరీక్ష (రిస్క్ స్కోర్: ${res.riskScore}/100)`,
      `SMS Detector Check (Heuristic Score: ${res.riskScore}/100)`,
      "గోప్యత కోసం యూజర్ సందేశం సేవ్ చేయబడలేదు.",
      "Submitted SMS text not stored for privacy."
    );
    if (useGemini && res.verdict !== "unable_to_determine") {
      const ai = await fetchOptionalGeminiInsight({
        text: smsText,
        channel: "SMS",
        ruleResult: res,
        explicitConsent: useGemini,
      });
      setGeminiInsight(ai);
    }
    setIsLoading(false);
  };

  const handleClear = () => {
    setSmsText("");
    setSelectedSample("");
    setResult(null);
    setGeminiInsight(null);
    setClipboardError(null);
  };

  return (
    <div className="space-y-6">
      <Card className="border-t-4 border-t-[#1B4332]">
        <CardContent className="p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Badge variant="default">
                <MessageSquareText className="h-3.5 w-3.5" />
                {t("SMS మోసాల తనిఖీ", "SMS Fraud Detector")}
              </Badge>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-2">
                {t("అనుమానాస్పద SMS ను ఇక్కడ పరీక్షించండి", "Analyze Suspicious SMS Messages")}
              </h2>
            </div>

            {/* Inline Telugu / English toggle */}
            <div className="flex items-center gap-1 rounded-xl border border-[#D8D0C1] bg-[#FAF8F4] p-1">
              <button
                type="button"
                onClick={() => setLang("te")}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                  lang === "te" ? "bg-[#1B4332] text-white" : "text-slate-700"
                }`}
              >
                తెలుగు
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                  lang === "en" ? "bg-[#1B4332] text-white" : "text-slate-700"
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Sample SMS Dropdown */}
          <div className="space-y-1.5">
            <label htmlFor="sample-sms-select" className="block text-xs font-bold text-[#1B4332]">
              {t("నమూనా SMS ఎంచుకోండి (పరీక్ష కోసం):", "Select a Sample SMS to Test:")}
            </label>
            <select
              id="sample-sms-select"
              value={selectedSample}
              onChange={(e) => handleSampleChange(e.target.value)}
              className="w-full rounded-xl border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#1B4332] focus:outline-none"
            >
              <option value="">
                {t("-- నమూనా SMS ఎంచుకోండి --", "-- Choose a sample SMS scenario --")}
              </option>
              {SAMPLE_SMS_LIST.map((s) => (
                <option key={s.id} value={s.id}>
                  {t(s.labelTe, s.labelEn)}
                </option>
              ))}
            </select>
          </div>

          {/* Large SMS Input Box */}
          <div className="space-y-2">
            <label htmlFor="sms-input" className="block text-xs font-bold text-slate-700">
              {t("అనుమానాస్పద SMS సందేశం:", "Paste or Type Suspicious SMS:")}
            </label>
            <textarea
              id="sms-input"
              rows={4}
              value={smsText}
              onChange={(e) => setSmsText(e.target.value)}
              placeholder={t(
                "ఉదా: మీ బ్యాంక్ KYC గడువు ముగిసింది, ఇప్పుడే లింక్ క్లిక్ చేసి OTP ఇవ్వండి...",
                "Example: ALERT: Your Bank KYC expired. Click http://bit.ly/... and share OTP..."
              )}
              className="w-full rounded-2xl border-2 border-[#D8D0C1] bg-[#FAF8F4] p-4 text-sm sm:text-base text-[#0F172A] focus:border-[#1B4332] focus:bg-white focus:outline-none"
            />
            <p className="text-[11px] text-slate-500">
              {t(
                "గోప్యత హామీ: మీరు నమోదు చేసిన సందేశాలు మీ ఫోన్ బ్రౌజర్‌లోనే పరిశీలించబడతాయి — సర్వర్‌కు లేదా స్టోరేజ్‌కు పంపబడవు.",
                "Privacy Guarantee: Submitted messages are inspected locally in your browser memory only—never uploaded or stored."
              )}
            </p>
          </div>

          {clipboardError && (
            <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
              {clipboardError}
            </p>
          )}

          <GeminiConsentToggle enabled={useGemini} onChange={setUseGemini} />

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <Button type="button" size="lg" onClick={handleAnalyze}>
              <SearchCheck className="h-5 w-5" />
              <span>{t("SMS విశ్లేషించండి (Analyze SMS)", "Analyze SMS")}</span>
            </Button>
            <Button type="button" variant="outline" onClick={handlePaste}>
              <ClipboardPaste className="h-4 w-4" />
              <span>{t("పేస్ట్ చేయండి (Paste)", "Paste Message")}</span>
            </Button>
            <Button type="button" variant="ghost" onClick={handleClear}>
              <Eraser className="h-4 w-4" />
              <span>{t("క్లియర్ (Clear)", "Clear")}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <RiskAnalysisDisplay result={result} isLoading={isLoading} geminiInsight={geminiInsight} />
    </div>
  );
};
