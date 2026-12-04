import React, { useState } from "react";
import { Cpu, Eraser, SearchCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { analyzeMessageContent, type DetectionAnalysisResult } from "@/lib/detectionEngine";
import { fetchOptionalGeminiInsight, type GeminiAnalysisLayer } from "@/lib/geminiAnalyzer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GeminiConsentToggle } from "./GeminiConsentToggle";
import { RiskAnalysisDisplay } from "./RiskAnalysisDisplay";

const QUICK_EXAMPLES = [
  {
    labelTe: "నకిలీ WhatsApp KYC",
    labelEn: "Fake WhatsApp KYC",
    text: "URGENT: Your SBI KYC expired. Account blocked in 2 hours. Click http://sbi-kyc.xyz and share OTP.",
  },
  {
    labelTe: "నకిలీ ఉద్యోగ ఆఫర్",
    labelEn: "Fake WFH Job",
    text: "Earn ₹3,500 daily liking YouTube videos! Join Telegram VIP task group and pay ₹1,000 registration fee.",
  },
  {
    labelTe: "డిజిటల్ అరెస్ట్ బెదిరింపు",
    labelEn: "Digital Arrest Threat",
    text: "CBI Crime Branch notice: Drugs parcel linked to your Aadhaar. You are under Digital Arrest. Transfer ₹50,000 immediately.",
  },
  {
    labelTe: "నకిలీ ఇమెయిల్ ఇన్‌వాయిస్",
    labelEn: "Fake Email Invoice",
    text: "Subject: Invoice Due Today ₹24,999. Open attached invoice.zip or install AnyDesk support immediately.",
  },
];

export const UnifiedMessageAnalyzer: React.FC = () => {
  const { t } = useLanguage();
  const { addCustomLog } = useProgress();
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DetectionAnalysisResult | null>(null);
  const [useGemini, setUseGemini] = useState(false);
  const [geminiInsight, setGeminiInsight] = useState<GeminiAnalysisLayer | null>(null);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setResult(null);
    setGeminiInsight(null);
    const res = analyzeMessageContent({ text, channel: "unified" });
    setResult(res);
    addCustomLog(
      "fake_detector",
      `యూనిఫైడ్ ఎనలైజర్ (${res.detectedType.toUpperCase()}): స్కోర్ ${res.riskScore}/100`,
      `Unified Analyzer (${res.detectedType.toUpperCase()}): Heuristic ${res.riskScore}/100`
    );
    if (useGemini && res.verdict !== "unable_to_determine") {
      const ai = await fetchOptionalGeminiInsight({
        text,
        channel: res.detectedType,
        ruleResult: res,
        explicitConsent: useGemini,
      });
      setGeminiInsight(ai);
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      <Card className="border-t-4 border-t-[#1B4332]">
        <CardContent className="p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Badge variant="default">
                <Sparkles className="h-3.5 w-3.5" />
                {t("యూనిఫైడ్ మెసేజ్ ఎనలైజర్", "Unified Message Analyzer")}
              </Badge>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-2">
                {t(
                  "SMS, WhatsApp, Email లేదా సోషల్ మీడియా — ఏ సందేశమైనా ఇక్కడ తనిఖీ చేయండి",
                  "One Place to Inspect SMS, WhatsApp, Email, Social & Job Messages"
                )}
              </h2>
            </div>
            <Badge variant="outline" className="gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-[#1B4332]" />
              <span>{t("ఆఫ్‌లైన్ రూల్-బేస్డ్ ఇంజిన్", "Offline Rule-Based Engine")}</span>
            </Badge>
          </div>

          <div className="flex flex-wrap gap-2">
            {QUICK_EXAMPLES.map((ex, i) => (
              <Button
                key={i}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setText(ex.text);
                  setResult(null);
                }}
              >
                {t(ex.labelTe, ex.labelEn)}
              </Button>
            ))}
          </div>

          <textarea
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t(
              "SMS, WhatsApp, Email, ఇన్‌స్టాగ్రామ్ మెసేజ్ లేదా వెబ్‌సైట్ లింక్ — ఏదైనా ఇక్కడ పేస్ట్ చేయండి. సిస్టమ్ స్వయంగా రకాన్ని గుర్తించి హెచ్చరిక సంకేతాలను చూపుతుంది...",
              "Paste any suspicious SMS, WhatsApp message, Email, Social Media DM, Job offer, or URL here. The local rule engine automatically classifies the channel and inspects warning indicators..."
            )}
            className="w-full rounded-2xl border-2 border-[#D8D0C1] bg-[#FAF8F4] p-4 text-sm sm:text-base focus:border-[#1B4332] focus:bg-white focus:outline-none"
          />

          <div className="rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] px-4 py-2.5 text-xs text-slate-600">
            {t(
              "పారదర్శకత: ఈ విశ్లేషకుడు ప్యాటర్న్ మ్యాచింగ్, కీవర్డ్ హ్యూరిస్టిక్స్ మరియు URL నిర్మాణ తనిఖీని ఉపయోగిస్తుంది (ఎటువంటి కృత్రిమ AI API కి కనెక్ట్ కాలేదు; మీ టెక్స్ట్ ఎక్కడా సేవ్ చేయబడదు).",
              "Transparency: Powered by a modular offline rule-based engine (pattern matching, keyword heuristics, and URL inspection). No fake AI claims and zero storage of submitted text."
            )}
          </div>

          <GeminiConsentToggle enabled={useGemini} onChange={setUseGemini} />

          <div className="flex flex-wrap gap-3">
            <Button type="button" size="lg" onClick={handleAnalyze}>
              <SearchCheck className="h-5 w-5" />
              <span>{t("పూర్తి విశ్లేషణ ప్రారంభించండి", "Run Unified Analysis")}</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setText("");
                setResult(null);
                setGeminiInsight(null);
              }}
            >
              <Eraser className="h-4 w-4" />
              <span>{t("క్లియర్", "Clear")}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <RiskAnalysisDisplay result={result} isLoading={isLoading} geminiInsight={geminiInsight} />
    </div>
  );
};
