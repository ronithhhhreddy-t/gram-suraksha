import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Compass,
  HeartHandshake,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECT_INFO } from "@/data/safetyData";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";

export const ProjectInfoPage: React.FC = () => {
  const { t } = useLanguage();

  const speechTe = `గ్రామ సురక్ష కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్. ప్రదేశం: జొన్నాడ మరియు డి. తల్లవలస గ్రామాలు, డెంకాడ మండలం, విజయనగరం జిల్లా, ఆంధ్రప్రదేశ్. ఆన్‌లైన్ ఆర్థిక మోసాలు, యూపీఐ భద్రత మరియు వ్యక్తిగత భద్రతపై గ్రామస్థులకు అవగాహన కల్పించడమే ఈ ప్రాజెక్ట్ ప్రధాన ఉద్దేశ్యం.`;
  const speechEn = `Gram Suraksha Community Service Project conducted in Jonnada and D. Tallavalasa, Denkada Mandal, Vizianagaram District, Andhra Pradesh. Focuses on village-level awareness of financial fraud, cyberattacks, online scams, and personal safety.`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      {/* Header Banner */}
      <Card className="border-t-4 border-t-[#1B4332] overflow-hidden">
        <CardContent className="p-6 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="default">
              <HeartHandshake className="h-3.5 w-3.5" />
              {t("కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ (CSP)", "Community Service Project (CSP)")}
            </Badge>
            <Badge variant="accent">
              <MapPin className="h-3.5 w-3.5" />
              {t("విజయనగరం జిల్లా, ఆంధ్రప్రదేశ్", "Vizianagaram District, A.P.")}
            </Badge>
          </div>

          <div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A]">
              {PROJECT_INFO.name} — {t(PROJECT_INFO.nameTe, "Village Digital Safety Platform")}
            </h1>
            <p className="text-base font-semibold text-[#1B4332] mt-2 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#EA580C] shrink-0" />
              <span>{t(PROJECT_INFO.locationTe, PROJECT_INFO.locationEn)}</span>
            </p>
          </div>

          <p className="text-slate-700 leading-relaxed max-w-3xl">
            {t(
              "జొన్నాడ మరియు డి. తల్లవలస గ్రామాలలో నిర్వహించిన కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ ఆధారంగా రూపొందించబడిన డిజిటల్ భద్రత మరియు వ్యక్తిగత అవగాహన వేదిక. ఆర్థిక మోసాలు, సైబర్ దాడులు, నకిలీ సందేశాలు మరియు మహిళలు, పిల్లలు, వృద్ధుల భద్రతపై గ్రామీణ ప్రజలను చైతన్యపరచడమే ఈ కార్యక్రమం లక్ష్యం.",
              "GRAM SURAKSHA is built on a real Community Service Project conducted in Jonnada and D. Tallavalasa, Denkada Mandal, Vizianagaram District, Andhra Pradesh—focused on village-level awareness of financial fraud, cyberattacks, online scams, and personal safety."
            )}
          </p>

          <VoiceGuidanceButton
            textTe={speechTe}
            textEn={speechEn}
            labelTe="ప్రాజెక్ట్ పరిచయం వినండి"
            labelEn="Listen to Project Summary"
          />
        </CardContent>
      </Card>

      {/* Project Objectives */}
      <Card>
        <CardContent className="p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-[#1B4332]" />
            <h2 className="text-xl font-extrabold text-[#0F172A]">
              {t("ప్రాజెక్ట్ ప్రధాన లక్ష్యాలు", "Project Objectives")}
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {PROJECT_INFO.objectives.map((obj, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] p-4"
              >
                <CheckCircle2 className="h-5 w-5 text-[#1B4332] shrink-0 mt-0.5" />
                <p className="text-sm text-slate-800 leading-relaxed">{t(obj.te, obj.en)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Awareness Activities */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-[#EA580C]" />
          <h2 className="text-xl font-extrabold text-[#0F172A]">
            {t("గ్రామంలో నిర్వహించిన అవగాహన కార్యక్రమాలు", "Field Awareness Activities")}
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {PROJECT_INFO.activities.map((act, idx) => (
            <Card key={idx} className="border-t-4 border-t-[#EA580C]">
              <CardContent className="p-6 space-y-2.5">
                <ShieldCheck className="h-6 w-6 text-[#1B4332]" />
                <h3 className="text-base font-bold text-[#0F172A]">
                  {t(act.titleTe, act.titleEn)}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(act.descTe, act.descEn)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Community Recommendations */}
      <Card className="bg-[#F4EFE4] border border-[#D8D0C1]">
        <CardContent className="p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-[#D97706]" />
            <h2 className="text-xl font-extrabold text-[#0F172A]">
              {t("సమాజానికి సూచనలు (Community Recommendations)", "Community Recommendations")}
            </h2>
          </div>
          <ul className="space-y-3">
            {PROJECT_INFO.recommendations.map((rec, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-xl bg-white p-4 border border-[#E5DFD3] text-sm text-slate-800"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1B4332] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{t(rec.te, rec.en)}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link to="/dashboard">
              <Button>{t("గ్రామ డ్యాష్‌బోర్డ్ & లాగ్స్ చూడండి", "View Village Dashboard & Logs")}</Button>
            </Link>
            <Link to="/scams">
              <Button variant="outline">{t("మోసాల పాఠాలు చూడండి", "Explore Scam Library")}</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
