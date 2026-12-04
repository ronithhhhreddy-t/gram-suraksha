import React from "react";
import { Cpu, KeyRound, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getGeminiModelName, isGeminiConfigured } from "@/lib/geminiAnalyzer";
import { Badge } from "@/components/ui/badge";

interface GeminiConsentToggleProps {
  enabled: boolean;
  onChange: (checked: boolean) => void;
}

export const GeminiConsentToggle: React.FC<GeminiConsentToggleProps> = ({
  enabled,
  onChange,
}) => {
  const { t } = useLanguage();
  const configured = isGeminiConfigured();
  const model = getGeminiModelName();

  return (
    <div className="rounded-2xl border border-[#D8D0C1] bg-[#FAF8F4] p-4 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#0F172A] cursor-pointer">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => onChange(e.target.checked)}
            disabled={!configured}
            className="h-4 w-4 accent-[#1B4332] disabled:opacity-50"
          />
          <Sparkles className="h-4 w-4 text-[#D97706]" />
          <span>
            {t(
              "ఐచ్ఛికం: Gemini AI అదనపు వివరణ పొందండి (నా స్పష్టమైన అనుమతితో)",
              "Optional: Add Gemini AI Explanation Layer (with my explicit consent)"
            )}
          </span>
        </label>

        {configured ? (
          <Badge variant="success">
            <KeyRound className="h-3 w-3" />
            <span>
              {t(`Gemini సిద్ధం (${model})`, `Gemini Ready (${model})`)}
            </span>
          </Badge>
        ) : (
          <Badge variant="outline">
            <Cpu className="h-3 w-3" />
            <span>
              {t("ఆఫ్‌లైన్ రూల్ మోడ్ (.env లో కీ లేదు)", "Offline Rules Only (No .env API Key)")}
            </span>
          </Badge>
        )}
      </div>

      <p className="text-[11px] text-slate-600 leading-relaxed">
        {configured
          ? t(
              "మీరు ఈ బాక్స్‌ను టిక్ చేస్తే మాత్రమే, పరీక్షించిన సందేశం అదనపు తెలుగు/ఇంగ్లీష్ వివరణ కోసం Google Gemini API కి పంపబడుతుంది. లేకపోతే పూర్తిగా ఆఫ్‌లైన్ నియమాలతోనే పనిచేస్తుంది.",
              "Your message is only sent to the Google Gemini API if you check this box. Otherwise, analysis stays 100% offline using local rules."
            )
          : t(
              "Gemini AI ఐచ్ఛిక లేయర్ వాడాలంటే ప్రాజెక్ట్ రూట్ లోని .env ఫైల్‌లో VITE_GEMINI_API_KEY జతచేసి రీస్టార్ట్ చేయండి. ప్రస్తుతానికి ఆఫ్‌లైన్ నియమ-ఆధారిత డిటెక్టర్ పూర్తిగా పనిచేస్తోంది.",
              "To enable the optional Gemini AI layer, add VITE_GEMINI_API_KEY in .env and restart the dev server. The offline rule-based detector continues working cleanly."
            )}
      </p>
    </div>
  );
};
