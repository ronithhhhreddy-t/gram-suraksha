import React, { useState } from "react";
import {
  Baby,
  CheckCircle2,
  HeartHandshake,
  PhoneCall,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { PERSONAL_SAFETY_GROUPS } from "@/data/safetyData";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";

export const PersonalSafetyPage: React.FC = () => {
  const { t } = useLanguage();
  const { progress, markSafetySectionRead } = useProgress();
  const [activeTab, setActiveTab] = useState<"women" | "children" | "seniors">("women");

  const activeGroup =
    PERSONAL_SAFETY_GROUPS.find((g) => g.id === activeTab) ?? PERSONAL_SAFETY_GROUPS[0];

  const getIcon = (id: string) => {
    if (id === "women") return <ShieldCheck className="h-5 w-5" />;
    if (id === "children") return <Baby className="h-5 w-5" />;
    return <UserCheck className="h-5 w-5" />;
  };

  const speechTe = `${activeGroup.titleTe}. ${activeGroup.subtitleTe}. ${activeGroup.cards
    .map((c) => `${c.headingTe}. ${c.pointsTe.join(" ")}`)
    .join(" ")}`;

  const speechEn = `${activeGroup.titleEn}. ${activeGroup.subtitleEn}. ${activeGroup.cards
    .map((c) => `${c.headingEn}. ${c.pointsEn.join(" ")}`)
    .join(" ")}`;

  const isRead = progress.safetySectionsRead.includes(activeGroup.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      {/* Header */}
      <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <div className="space-y-2">
          <Badge variant="default">
            <HeartHandshake className="h-3.5 w-3.5" />
            {t("కుటుంబ మరియు వ్యక్తిగత భద్రత", "Family & Personal Safety Center")}
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            {t("మహిళలు, పిల్లలు & వృద్ధుల భద్రతా కేంద్రం", "Personal Safety Center")}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
            {t(
              "ప్రతి కుటుంబ సభ్యుని భద్రత కోసం సులభమైన మార్గదర్శకాలు, హెల్ప్‌లైన్ నంబర్లు మరియు తెలుగు వాయిస్ సూచనలు.",
              "Dedicated safety guidance, emergency contacts, and protective habits for women, children, and senior citizens."
            )}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3">
          {PERSONAL_SAFETY_GROUPS.map((group) => {
            const selected = group.id === activeTab;
            const reviewed = progress.safetySectionsRead.includes(group.id);
            return (
              <Button
                key={group.id}
                type="button"
                size="lg"
                variant={selected ? "default" : "outline"}
                onClick={() => setActiveTab(group.id)}
              >
                {getIcon(group.id)}
                <span>{t(group.titleTe, group.titleEn)}</span>
                {reviewed && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Active Category Details */}
      <div className="space-y-6">
        <Card className="border-t-4 border-t-[#1B4332]">
          <CardContent className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                {t(activeGroup.titleTe, activeGroup.titleEn)}
              </h2>
              <p className="text-sm text-slate-600">
                {t(activeGroup.subtitleTe, activeGroup.subtitleEn)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a href={`tel:${activeGroup.helplineNumber}`}>
                <Button variant="accent">
                  <PhoneCall className="h-4 w-4" />
                  <span>{t(activeGroup.helplineLabelTe, activeGroup.helplineLabelEn)}</span>
                </Button>
              </a>
              <VoiceGuidanceButton
                textTe={speechTe}
                textEn={speechEn}
                labelTe="వాయిస్ గైడ్ వినండి"
                labelEn="Listen to Guide"
              />
              <Button
                type="button"
                variant={isRead ? "secondary" : "outline"}
                onClick={() =>
                  markSafetySectionRead(activeGroup.id, activeGroup.titleTe, activeGroup.titleEn)
                }
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {isRead ? t("చదివినట్లు గుర్తించబడింది", "Reviewed") : t("చదివాను", "Mark Reviewed")}
                </span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-3">
          {activeGroup.cards.map((card, i) => (
            <Card key={i} className="h-full border border-[#E5DFD3]">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1B4332] text-xs font-extrabold text-white">
                    {i + 1}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    {t(card.headingTe, card.headingEn)}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {(t("te", "en") === "te" ? card.pointsTe : card.pointsEn).map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2D6A4F] mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
