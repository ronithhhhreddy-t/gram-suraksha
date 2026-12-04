import React, { useState } from "react";
import {
  AlertTriangle,
  Forward,
  MessageCircle,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { WHATSAPP_SCENARIOS } from "@/data/detectionScenarios";
import { analyzeMessageContent, type DetectionAnalysisResult } from "@/lib/detectionEngine";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";
import { RiskAnalysisDisplay } from "./RiskAnalysisDisplay";

export const WhatsAppScamDetector: React.FC = () => {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(WHATSAPP_SCENARIOS[0].id);
  const [waInput, setWaInput] = useState("");
  const [isForwarded, setIsForwarded] = useState(true);
  const [customResult, setCustomResult] = useState<DetectionAnalysisResult | null>(null);

  const activeScenario =
    WHATSAPP_SCENARIOS.find((s) => s.id === selectedId) ?? WHATSAPP_SCENARIOS[0];

  const handleAnalyzeCustom = () => {
    const res = analyzeMessageContent({
      text: waInput,
      channel: "whatsapp",
      isForwarded,
    });
    setCustomResult(res);
  };

  return (
    <div className="space-y-8">
      {/* Part 1: 10 Realistic Chat Scenarios A–J */}
      <Card className="border-t-4 border-t-[#1B4332]">
        <CardContent className="p-6 space-y-5">
          <div>
            <Badge variant="default">
              <MessageCircle className="h-3.5 w-3.5" />
              {t("వాట్సాప్ మోసాల సిమ్యులేటర్ (A–J)", "WhatsApp Chat Scam Simulator (A–J)")}
            </Badge>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-2">
              {t("10 ప్రధాన WhatsApp మోసాల ఉదాహరణలు", "Inspect 10 Common WhatsApp Scam Scenarios")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {t(
                "క్రింది జాబితా నుండి ఏదైనా సందర్భాన్ని ఎంచుకుని చాట్ నమూనా మరియు రక్షణ సూచనలు చూడండి (కల్పిత నంబర్లు మాత్రమే).",
                "Select any scenario A–J to inspect the chat-style simulation using fictional identities."
              )}
            </p>
          </div>

          {/* Scenario Buttons A-J */}
          <div className="flex flex-wrap gap-2">
            {WHATSAPP_SCENARIOS.map((sc) => (
              <Button
                key={sc.id}
                type="button"
                size="sm"
                variant={selectedId === sc.id ? "default" : "outline"}
                onClick={() => setSelectedId(sc.id)}
              >
                <span className="font-extrabold">{sc.code}.</span>
                <span>{t(sc.titleTe, sc.titleEn)}</span>
              </Button>
            ))}
          </div>

          {/* Split Chat Mockup + Explanation */}
          <div className="grid gap-6 lg:grid-cols-12 items-start pt-2">
            {/* Realistic WhatsApp Chat Window */}
            <div className="lg:col-span-5 rounded-3xl border-4 border-[#0F172A] overflow-hidden shadow-lg bg-[#EFE7DD]">
              {/* WA Top Bar */}
              <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">{activeScenario.senderName}</p>
                  <p className="text-[11px] text-emerald-100">{activeScenario.senderNumber}</p>
                </div>
                <Badge variant="accent">DEMO CHAT</Badge>
              </div>

              <div className="p-4 space-y-3 min-h-[240px]">
                <div className="text-center">
                  <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold text-slate-600">
                    {t("అపరిచిత నంబర్ నుండి సందేశం", "Message from unsaved fictional contact")}
                  </span>
                </div>

                {/* Incoming Chat Bubble */}
                <div className="max-w-[92%] rounded-2xl rounded-tl-xs bg-white p-3.5 shadow-xs space-y-2">
                  {activeScenario.isForwarded && (
                    <p className="text-[11px] italic text-slate-500 flex items-center gap-1">
                      <Forward className="h-3 w-3" />
                      <span>{t("ఫార్వర్డ్ చేయబడింది (Forwarded)", "Forwarded many times")}</span>
                    </p>
                  )}
                  <p className="text-sm text-[#0F172A] leading-relaxed font-medium">
                    {t(activeScenario.messageTe, activeScenario.messageEn)}
                  </p>
                  <p className="text-[10px] text-right text-slate-400">10:42 AM</p>
                </div>

                {/* Safe Action Pill */}
                <div className="rounded-xl bg-red-100 border border-red-300 px-3 py-2 text-xs font-bold text-red-900 flex items-center justify-center gap-2">
                  <ShieldAlert className="h-4 w-4" />
                  <span>{t("అపరిచితుడిని బ్లాక్ & రిపోర్ట్ చేయండి", "Block & Report Suspicious Sender")}</span>
                </div>
              </div>
            </div>

            {/* Detailed Analysis Breakdown */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-[#1B4332]">
                  {activeScenario.code}. {t(activeScenario.titleTe, activeScenario.titleEn)}
                </h3>
                <VoiceGuidanceButton
                  compact
                  textTe={`${activeScenario.titleTe}. ఎందుకు అనుమానాస్పదం? ${activeScenario.whySuspiciousTe}. ఏం చేయాలి? ${activeScenario.whatToDoTe}`}
                  textEn={`${activeScenario.titleEn}. Why suspicious: ${activeScenario.whySuspiciousEn}. What to do: ${activeScenario.whatToDoEn}`}
                  labelTe="వివరణ వినండి"
                  labelEn="Listen"
                />
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 space-y-1">
                <p className="text-xs font-extrabold uppercase text-amber-900">
                  {t("ఇది ఎందుకు అనుమానాస్పదంగా ఉంది?", "Why It Is Suspicious")}
                </p>
                <p className="text-sm text-slate-800">
                  {t(activeScenario.whySuspiciousTe, activeScenario.whySuspiciousEn)}
                </p>
              </div>

              <div className="rounded-2xl border border-red-200 bg-red-50/50 p-4 space-y-2">
                <p className="text-xs font-extrabold uppercase text-red-900">
                  {t("హెచ్చరిక సంకేతాలు (Warning Signs)", "Warning Signs Present")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(t("te", "en") === "te"
                    ? activeScenario.warningSignsTe
                    : activeScenario.warningSignsEn
                  ).map((w, i) => (
                    <Badge key={i} variant="danger">
                      <AlertTriangle className="h-3 w-3" />
                      <span>{w}</span>
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-1">
                  <p className="text-xs font-extrabold text-emerald-900 flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4" />
                    <span>{t("మీరు ఏం చేయాలి?", "What You Should Do")}</span>
                  </p>
                  <p className="text-xs text-slate-800 leading-relaxed">
                    {t(activeScenario.whatToDoTe, activeScenario.whatToDoEn)}
                  </p>
                </div>

                <div className="rounded-2xl border border-red-200 bg-white p-4 space-y-1">
                  <p className="text-xs font-extrabold text-red-800">
                    {t("ఎప్పటికీ పంచుకోకూడనివి", "Never Share")}
                  </p>
                  <p className="text-xs text-slate-800 leading-relaxed">
                    {t(activeScenario.neverShareTe, activeScenario.neverShareEn)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Part 2: Paste & Analyze Any WhatsApp Message */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="text-lg font-extrabold text-[#0F172A]">
            {t("మీకు వచ్చిన WhatsApp మెసేజ్‌ను ఇక్కడ తనిఖీ చేయండి", "Paste & Check Any WhatsApp Message")}
          </h3>
          <textarea
            rows={3}
            value={waInput}
            onChange={(e) => setWaInput(e.target.value)}
            placeholder={t(
              "అనుమానాస్పద WhatsApp మెసేజ్ లేదా ఫార్వర్డ్ సందేశాన్ని ఇక్కడ పేస్ట్ చేయండి...",
              "Paste a WhatsApp message, offer, or suspicious customer support chat here..."
            )}
            className="w-full rounded-2xl border-2 border-[#D8D0C1] bg-[#FAF8F4] p-4 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isForwarded}
                onChange={(e) => setIsForwarded(e.target.checked)}
                className="h-4 w-4 accent-[#1B4332]"
              />
              <span>
                {t(
                  "ఇది ఫార్వర్డ్ చేయబడిన సందేశం ('Forwarded')",
                  "Marked as 'Forwarded' message"
                )}
              </span>
            </label>

            <Button type="button" onClick={handleAnalyzeCustom}>
              <SearchCheck className="h-4 w-4" />
              <span>{t("వాట్సాప్ మెసేజ్ విశ్లేషించండి", "Analyze WhatsApp Message")}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <RiskAnalysisDisplay result={customResult} />
    </div>
  );
};
