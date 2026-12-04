import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LifeBuoy,
  MessageSquareQuote,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { SCAM_MODULES } from "@/data/scams";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";

export const ScamDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const { progress, markScamLearned } = useProgress();

  const index = SCAM_MODULES.findIndex((s) => s.slug === slug);
  const scam = index >= 0 ? SCAM_MODULES[index] : null;

  if (!scam) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold">{t("మోసం వివరాలు కనబడలేదు", "Scam Guide Not Found")}</h1>
        <Link to="/scams">
          <Button>{t("మోసాల లైబ్రరీకి వెళ్ళండి", "Back to Scam Library")}</Button>
        </Link>
      </div>
    );
  }

  const isLearned = progress.learnedScams.includes(scam.slug);
  const prevScam = index > 0 ? SCAM_MODULES[index - 1] : null;
  const nextScam = index < SCAM_MODULES.length - 1 ? SCAM_MODULES[index + 1] : null;

  const fullSpeechTe = `${scam.title.te}. ఈ మోసం అంటే ఏమిటి? ${scam.whatIsIt.te}. ఎలా జాగ్రత్త పడాలి? ${scam.howToProtect
    .map((p) => p.te)
    .join(" ")} మోసం జరిగితే ఏం చేయాలి? ${scam.ifAffected.map((a) => a.te).join(" ")}`;

  const fullSpeechEn = `${scam.title.en}. What is this scam? ${scam.whatIsIt.en}. How to protect yourself: ${scam.howToProtect
    .map((p) => p.en)
    .join(" ")} If affected: ${scam.ifAffected.map((a) => a.en).join(" ")}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/scams"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("అన్ని మోసాలకు తిరిగి వెళ్ళండి", "Back to All 11 Scams")}</span>
        </Link>

        <div className="flex items-center gap-2">
          <Badge variant={scam.riskLevel === "critical" ? "danger" : "accent"}>
            #{scam.number} / 11
          </Badge>
          {isLearned && (
            <Badge variant="success">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t("నేర్చుకున్నారు", "Completed")}
            </Badge>
          )}
        </div>
      </div>

      {/* Title Card */}
      <Card className="border-t-4 border-t-[#1B4332]">
        <CardContent className="p-6 sm:p-8 space-y-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            {t(scam.title.te, scam.title.en)}
          </h1>
          <p className="text-sm font-semibold text-[#1B4332]">
            {lang === "te" ? scam.title.en : scam.title.te}
          </p>
          <p className="text-base text-slate-700">{t(scam.shortDesc.te, scam.shortDesc.en)}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <VoiceGuidanceButton
              textTe={fullSpeechTe}
              textEn={fullSpeechEn}
              labelTe="ఈ పాఠాన్ని తెలుగులో వినండి"
              labelEn="Listen to Full Lesson"
            />

            <Button
              type="button"
              variant={isLearned ? "secondary" : "default"}
              onClick={() => markScamLearned(scam.slug, scam.title.te, scam.title.en)}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {isLearned
                  ? t("పూర్తి చేసినట్లు సేవ్ అయింది", "Marked as Learned")
                  : t("నేర్చుకున్నాను అని గుర్తించండి", "Mark as Learned")}
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 1. What is this scam? */}
      <Card>
        <CardContent className="p-6 space-y-2">
          <h2 className="text-lg font-bold text-[#1B4332]">
            {t("1. ఈ మోసం అంటే ఏమిటి?", "1. What is this scam?")}
          </h2>
          <p className="text-slate-700 leading-relaxed">{t(scam.whatIsIt.te, scam.whatIsIt.en)}</p>
        </CardContent>
      </Card>

      {/* 2. How does it work? */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#1B4332]">
            {t("2. ఈ మోసం ఎలా పనిచేస్తుంది?", "2. How does it work?")}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {scam.howItWorks.map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1B4332] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-sm text-slate-800">{t(step.te, step.en)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 3. Realistic Example */}
      <Card className="border-2 border-amber-300 bg-amber-50/50">
        <CardContent className="p-6 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg font-bold text-amber-950 flex items-center gap-2">
              <MessageSquareQuote className="h-5 w-5 text-[#EA580C]" />
              {t("3. నిజమైన ఉదాహరణ (నమూనా)", "3. Realistic Example (Training Sample)")}
            </h2>
            <Badge variant="accent">
              {t(scam.realisticExample.channel.te, scam.realisticExample.channel.en)}
            </Badge>
          </div>
          <p className="text-xs font-semibold text-amber-900">
            {t("పంపినవారు:", "Sender:")}{" "}
            {t(scam.realisticExample.sender.te, scam.realisticExample.sender.en)}
          </p>
          <blockquote className="rounded-xl bg-white p-4 border border-amber-200 text-sm sm:text-base font-medium text-slate-900 italic">
            {t(scam.realisticExample.message.te, scam.realisticExample.message.en)}
          </blockquote>
        </CardContent>
      </Card>

      {/* 4. Warning Signs & 5. How to Protect */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-t-4 border-t-red-600">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-bold text-red-800 flex items-center gap-2">
              <AlertOctagon className="h-5 w-5" />
              {t("4. హెచ్చరిక సంకేతాలు (Red Flags)", "4. Warning Signs")}
            </h2>
            <ul className="space-y-2.5">
              {scam.warningSigns.map((sign, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-red-600" />
                  <span>{t(sign.te, sign.en)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-[#1B4332]">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#1B4332] flex items-center gap-2">
              <ShieldCheck className="h-5 w-5" />
              {t("5. మిమ్మల్ని మీరు ఎలా రక్షించుకోవాలి?", "5. How to Protect Yourself")}
            </h2>
            <ul className="space-y-2.5">
              {scam.howToProtect.map((tip, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1B4332] mt-0.5" />
                  <span>{t(tip.te, tip.en)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* 6. What to do if affected */}
      <Card className="border-2 border-red-200 bg-red-50/40">
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-red-900 flex items-center gap-2">
              <LifeBuoy className="h-5 w-5 text-red-700" />
              {t("6. ఒకవేళ మోసానికి గురైతే వెంటనే ఏం చేయాలి?", "6. What to Do If Affected")}
            </h2>
            <a href="tel:1930">
              <Button variant="danger" size="sm">
                <PhoneCall className="h-4 w-4" />
                <span>{t("ఇప్పుడే 1930కు కాల్ చేయండి", "Call 1930 Now")}</span>
              </Button>
            </a>
          </div>
          <ul className="space-y-2">
            {scam.ifAffected.map((act, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-800 font-medium">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-700 text-[11px] font-bold text-white">
                  {i + 1}
                </span>
                <span>{t(act.te, act.en)}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Previous / Next Module Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {prevScam ? (
          <Link to={`/scams/${prevScam.slug}`}>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4" />
              <span>{t(prevScam.title.te, prevScam.title.en)}</span>
            </Button>
          </Link>
        ) : (
          <span />
        )}

        {nextScam && (
          <Link to={`/scams/${nextScam.slug}`}>
            <Button>
              <span>{t(nextScam.title.te, nextScam.title.en)}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};
