import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Search,
  ShieldAlert,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { SCAM_MODULES } from "@/data/scams";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type CategoryFilter = "all" | "financial" | "upi" | "cyber" | "impersonation";

export const ScamsLibraryPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { progress } = useProgress();
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const categories: { id: CategoryFilter; labelTe: string; labelEn: string }[] = [
    { id: "all", labelTe: "అన్నీ (11)", labelEn: "All (11)" },
    { id: "financial", labelTe: "ఆర్థిక & ఉద్యోగ మోసాలు", labelEn: "Financial & Jobs" },
    { id: "upi", labelTe: "UPI & QR మోసాలు", labelEn: "UPI & QR" },
    { id: "cyber", labelTe: "లింక్స్ & రిమోట్ యాప్స్", labelEn: "Links & Remote Apps" },
    { id: "impersonation", labelTe: "డిజిటల్ అరెస్ట్ & AI", labelEn: "Impersonation & AI" },
  ];

  const filteredScams = SCAM_MODULES.filter((scam) => {
    const matchesCat = filter === "all" || scam.category === filter;
    const text = `${scam.title.te} ${scam.title.en} ${scam.shortDesc.te} ${scam.shortDesc.en}`.toLowerCase();
    const matchesQuery = !query.trim() || text.includes(query.trim().toLowerCase());
    return matchesCat && matchesQuery;
  });

  const learnedCount = progress.learnedScams.length;
  const percent = Math.round((learnedCount / SCAM_MODULES.length) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      {/* Header & Progress */}
      <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <Badge variant="accent">
              <ShieldAlert className="h-3.5 w-3.5" />
              {t("సైబర్ మోసాల అవగాహన లైబ్రరీ", "Scam Awareness Library")}
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              {t("11 ప్రధాన డిజిటల్ మోసాలు & రక్షణ మార్గాలు", "11 Common Scams & How to Stay Safe")}
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              {t(
                "ప్రతి కార్డును తెరిచి ఆ మోసం ఎలా జరుగుతుందో, హెచ్చరిక సంకేతాలు ఏమిటో మరియు తెలుగు వాయిస్ ద్వారా వినండి.",
                "Open any module for clear explanations, realistic examples, warning signs, protection steps, and Telugu voice guidance."
              )}
            </p>
          </div>

          <div className="w-full lg:w-72 rounded-2xl bg-[#F4EFE4] p-4 space-y-2">
            <div className="flex items-center justify-between text-sm font-bold text-[#1B4332]">
              <span>{t("మీ అభ్యాస పురోగతి", "Learning Progress")}</span>
              <span>
                {learnedCount}/{SCAM_MODULES.length}
              </span>
            </div>
            <Progress value={percent} />
            <p className="text-xs text-slate-600">
              {t(
                `${percent}% మోసాల పాఠాలు పూర్తి చేశారు`,
                `${percent}% of scam awareness modules completed`
              )}
            </p>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-6 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                type="button"
                size="sm"
                variant={filter === cat.id ? "default" : "outline"}
                onClick={() => setFilter(cat.id)}
              >
                {t(cat.labelTe, cat.labelEn)}
              </Button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("మోసం పేరు వెతకండి (ఉదా: OTP, QR)...", "Search scams (e.g. OTP, QR)...")}
              className="w-full rounded-xl border border-[#D8D0C1] bg-[#FAF8F4] pl-9 pr-4 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredScams.map((scam) => {
          const isLearned = progress.learnedScams.includes(scam.slug);
          return (
            <Card
              key={scam.id}
              className="flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#1B4332]/40"
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={scam.riskLevel === "critical" ? "danger" : "accent"}>
                    #{scam.number} •{" "}
                    {scam.riskLevel === "critical"
                      ? t("అత్యంత ప్రమాదకరం", "CRITICAL RISK")
                      : t("అప్రమత్తం", "HIGH RISK")}
                  </Badge>
                  {isLearned && (
                    <Badge variant="success">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {t("పూర్తి", "Learned")}
                    </Badge>
                  )}
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    {t(scam.title.te, scam.title.en)}
                  </h2>
                  <p className="text-xs font-medium text-[#1B4332] mt-0.5">
                    {lang === "te" ? scam.title.en : scam.title.te}
                  </p>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {t(scam.shortDesc.te, scam.shortDesc.en)}
                  </p>
                </div>

                <Link to={`/scams/${scam.slug}`} className="block pt-2">
                  <Button className="w-full" variant={isLearned ? "secondary" : "default"}>
                    <span>
                      {isLearned
                        ? t("మళ్ళీ చదవండి", "Review Lesson")
                        : t("పాఠం చదవండి", "Learn How to Stay Safe")}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredScams.length === 0 && (
        <div className="rounded-2xl border border-[#E5DFD3] bg-white p-10 text-center text-slate-600">
          {t("సరిపోయే మోసాల పాఠాలు కనబడలేదు. దయచేసి వేరే పదంతో వెతకండి.", "No matching scam guides found. Try another keyword.")}
        </div>
      )}
    </div>
  );
};
