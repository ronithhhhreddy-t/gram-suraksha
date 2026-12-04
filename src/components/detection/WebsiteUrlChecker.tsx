import React, { useState } from "react";
import { AlertTriangle, GlobeLock, Info, SearchCheck, ShieldAlert } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  analyzeMessageContent,
  parseUrlSafely,
  type DetectionAnalysisResult,
  type UrlStructureInfo,
} from "@/lib/detectionEngine";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RiskAnalysisDisplay } from "./RiskAnalysisDisplay";

const SAMPLE_URLS = [
  { label: "Fake SBI Lookalike", url: "https://sbi.co.in.kyc-verify-now.xyz/login" },
  { label: "Shortened Prize Link", url: "http://bit.ly/win-25-lakhs-claim" },
  { label: "Raw IP Address Link", url: "http://198.51.100.42/ap-power-pay" },
  { label: "Official Cybercrime Portal", url: "https://cybercrime.gov.in/" },
];

export const WebsiteUrlChecker: React.FC = () => {
  const { t } = useLanguage();
  const [urlInput, setUrlInput] = useState("");
  const [parsedInfo, setParsedInfo] = useState<UrlStructureInfo | null>(null);
  const [result, setResult] = useState<DetectionAnalysisResult | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);

  const handleInspect = (targetUrl?: string) => {
    const raw = (targetUrl ?? urlInput).trim();
    if (targetUrl) setUrlInput(targetUrl);
    setParseError(null);
    const info = parseUrlSafely(raw);
    if (!info) {
      setParsedInfo(null);
      setResult(null);
      setParseError(
        t(
          "దయచేసి సరైన వెబ్‌సైట్ URL ను నమోదు చేయండి (ఉదా: https://example.com).",
          "Please enter a valid website URL format to inspect (e.g., https://example.com)."
        )
      );
      return;
    }
    setParsedInfo(info);
    setResult(analyzeMessageContent({ text: raw, channel: "url" }));
  };

  return (
    <div className="space-y-6">
      <Card className="border-t-4 border-t-[#1B4332]">
        <CardContent className="p-6 space-y-5">
          <div>
            <Badge variant="default">
              <GlobeLock className="h-3.5 w-3.5" />
              {t("నకిలీ వెబ్‌సైట్ / URL తనిఖీ", "Fake Website & URL Checker")}
            </Badge>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-2">
              {t("లింక్ ఓపెన్ చేయకముందే దాని నిర్మాణాన్ని పరిశీలించండి", "Inspect Website URL Before Clicking")}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SAMPLE_URLS.map((s) => (
              <Button
                key={s.url}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleInspect(s.url)}
              >
                {s.label}
              </Button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://example-link.xyz/verify"
              className="flex-1 rounded-xl border-2 border-[#D8D0C1] bg-[#FAF8F4] px-4 py-3 text-sm font-mono focus:border-[#1B4332] focus:bg-white focus:outline-none"
            />
            <Button type="button" size="lg" onClick={() => handleInspect()}>
              <SearchCheck className="h-5 w-5" />
              <span>{t("URL తనిఖీ చేయండి", "Inspect URL")}</span>
            </Button>
          </div>

          {parseError && (
            <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
              {parseError}
            </p>
          )}

          {/* Crucial Safety Notices */}
          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 flex items-start gap-2 text-amber-950">
              <AlertTriangle className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
              <span>
                {t(
                  "HTTPS ఉన్నంత మాత్రాన ఒక వెబ్‌సైట్ నిజమైనది కాదు! మోసగాళ్ల సైట్లు కూడా HTTPS వాడతాయి. ఈ సాధనం లింక్‌ను ఎప్పుడూ ఓపెన్ చేయదు.",
                  "HTTPS does NOT mean a site is genuine—phishing sites also use HTTPS. This tool inspects text locally and never visits submitted links."
                )}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#FAF8F4] p-3 flex items-start gap-2 text-slate-700">
              <Info className="h-4 w-4 text-[#1B4332] shrink-0 mt-0.5" />
              <span>
                {t(
                  "ఇది స్థానిక ప్యాటర్న్ విశ్లేషణ (Local Pattern Analysis) మాత్రమే; బయటి డొమైన్ రిజిస్ట్రీ వెరిఫికేషన్ కాదు.",
                  "Transparency: This performs local pattern-based URL inspection only, not live external domain registry or reputation lookups."
                )}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* URL Structure Breakdown */}
      {parsedInfo && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-[#1B4332]" />
              <span>{t("URL నిర్మాణ విభజన (URL Structure)", "URL Structure Breakdown")}</span>
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
              <div className="rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] p-3">
                <span className="text-slate-500 block">{t("ప్రోటోకాల్", "Protocol")}</span>
                <strong className="text-sm font-mono text-[#0F172A]">{parsedInfo.protocol}</strong>
              </div>
              <div className="rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] p-3">
                <span className="text-slate-500 block">{t("సబ్‌డొమైన్", "Subdomain")}</span>
                <strong className="text-sm font-mono text-[#0F172A] break-all">
                  {parsedInfo.subdomain || "(none)"}
                </strong>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3">
                <span className="text-amber-900 font-bold block">
                  {t("అసలు డొమైన్ (Root Domain)", "Actual Root Domain")}
                </span>
                <strong className="text-sm font-mono text-[#0F172A] break-all">
                  {parsedInfo.rootDomain}
                </strong>
              </div>
              <div className="rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] p-3">
                <span className="text-slate-500 block">{t("పాత్", "Path")}</span>
                <strong className="text-sm font-mono text-[#0F172A] break-all">
                  {parsedInfo.path || "/"}
                </strong>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <RiskAnalysisDisplay result={result} />
    </div>
  );
};
