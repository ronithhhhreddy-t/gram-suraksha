import React, { useState } from "react";
import { AlertTriangle, Eraser, MailWarning, SearchCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SAMPLE_EMAIL_LIST } from "@/data/detectionScenarios";
import { analyzeMessageContent, type DetectionAnalysisResult } from "@/lib/detectionEngine";
import { fetchOptionalGeminiInsight, type GeminiAnalysisLayer } from "@/lib/geminiAnalyzer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GeminiConsentToggle } from "./GeminiConsentToggle";
import { RiskAnalysisDisplay } from "./RiskAnalysisDisplay";

export const EmailFraudDetector: React.FC = () => {
  const { t } = useLanguage();
  const [sender, setSender] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [selectedSample, setSelectedSample] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DetectionAnalysisResult | null>(null);
  const [useGemini, setUseGemini] = useState(false);
  const [geminiInsight, setGeminiInsight] = useState<GeminiAnalysisLayer | null>(null);

  const handleLoadSample = (id: string) => {
    setSelectedSample(id);
    const found = SAMPLE_EMAIL_LIST.find((e) => e.id === id);
    if (found) {
      setSender(found.sender);
      setSubject(found.subject);
      setBody(found.body);
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    setIsLoading(true);
    setResult(null);
    setGeminiInsight(null);
    const res = analyzeMessageContent({
      text: body,
      sender,
      subject,
      channel: "email",
    });
    setResult(res);
    if (useGemini && res.verdict !== "unable_to_determine") {
      const ai = await fetchOptionalGeminiInsight({
        text: `Sender: ${sender}\nSubject: ${subject}\n${body}`,
        channel: "Email",
        ruleResult: res,
        explicitConsent: useGemini,
      });
      setGeminiInsight(ai);
    }
    setIsLoading(false);
  };

  const handleClear = () => {
    setSender("");
    setSubject("");
    setBody("");
    setSelectedSample("");
    setResult(null);
    setGeminiInsight(null);
  };

  return (
    <div className="space-y-6">
      <Card className="border-t-4 border-t-[#1B4332]">
        <CardContent className="p-6 space-y-5">
          <div>
            <Badge variant="default">
              <MailWarning className="h-3.5 w-3.5" />
              {t("ఇమెయిల్ మోసాల తనిఖీ", "Email Fraud Detector")}
            </Badge>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-2">
              {t("అనుమానాస్పద ఇమెయిల్స్‌ను పరిశీలించండి", "Inspect Suspicious Emails")}
            </h2>
          </div>

          {/* 8 Sample Emails Selector */}
          <div className="space-y-1.5">
            <label htmlFor="sample-email" className="block text-xs font-bold text-[#1B4332]">
              {t("8 నమూనా ఇమెయిల్స్ నుండి ఎంచుకోండి:", "Load One of 8 Sample Scam Emails:")}
            </label>
            <select
              id="sample-email"
              value={selectedSample}
              onChange={(e) => handleLoadSample(e.target.value)}
              className="w-full rounded-xl border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 py-2.5 text-sm font-medium focus:border-[#1B4332] focus:outline-none"
            >
              <option value="">{t("-- నమూనా ఇమెయిల్ ఎంచుకోండి --", "-- Choose a sample email --")}</option>
              {SAMPLE_EMAIL_LIST.map((em) => (
                <option key={em.id} value={em.id}>
                  {t(em.labelTe, em.labelEn)}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="email-sender" className="block text-xs font-bold text-slate-700 mb-1">
                {t("పంపినవారి ఇమెయిల్ (ఐచ్ఛికం):", "Sender Email Address (Optional):")}
              </label>
              <input
                id="email-sender"
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="e.g. bank-support@gmail.com"
                className="w-full rounded-xl border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 py-2 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="email-subject" className="block text-xs font-bold text-slate-700 mb-1">
                {t("ఇమెయిల్ సబ్జెక్ట్ (ఐచ్ఛికం):", "Email Subject (Optional):")}
              </label>
              <input
                id="email-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. URGENT: Account Suspended"
                className="w-full rounded-xl border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 py-2 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email-body" className="block text-xs font-bold text-slate-700 mb-1">
              {t("ఇమెయిల్ సందేశం (Body):", "Paste Email Content:")}
            </label>
            <textarea
              id="email-body"
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder={t(
                "అనుమానాస్పద ఇమెయిల్ వివరాలను ఇక్కడ పేస్ట్ చేయండి...",
                "Paste email text here..."
              )}
              className="w-full rounded-2xl border-2 border-[#D8D0C1] bg-[#FAF8F4] p-4 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs text-amber-950 flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
            <span>
              {t(
                "హెచ్చరిక: అనుమానాస్పద ఇమెయిల్‌లో ఉన్న అటాచ్‌మెంట్లను (.zip, .exe, .apk, invoice) ఎప్పుడూ డౌన్‌లోడ్ లేదా ఓపెన్ చేయకండి.",
                "Safety Rule: Never open or download unexpected attachments (.zip, .exe, .apk, unknown invoices) from suspicious emails."
              )}
            </span>
          </div>

          <GeminiConsentToggle enabled={useGemini} onChange={setUseGemini} />

          <div className="flex flex-wrap gap-3">
            <Button type="button" size="lg" onClick={handleAnalyze}>
              <SearchCheck className="h-5 w-5" />
              <span>{t("ఇమెయిల్ విశ్లేషించండి", "Analyze Email")}</span>
            </Button>
            <Button type="button" variant="ghost" onClick={handleClear}>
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
