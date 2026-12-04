import React from "react";
import {
  AlertTriangle,
  Clock,
  ExternalLink,
  FileText,
  PhoneCall,
  ShieldAlert,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { EMERGENCY_CONTACTS } from "@/data/translations";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";

export const EmergencyPage: React.FC = () => {
  const { t } = useLanguage();
  const { addCustomLog } = useProgress();

  const handleActionLog = (label: string) => {
    addCustomLog(
      "emergency",
      `అత్యవసర వనరు చూసారు: ${label}`,
      `Accessed Emergency Resource: ${label}`
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      {/* Urgent Golden Hour Banner */}
      <div className="rounded-3xl border-2 border-red-300 bg-red-50 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <Badge variant="danger">
              <ShieldAlert className="h-3.5 w-3.5" />
              {t("తక్షణ అత్యవసర సహాయం", "Immediate Emergency Action")}
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-red-950">
              {t("అత్యవసర సహాయం & సైబర్ మోసం రిపోర్టింగ్", "Emergency Help & Official Reporting")}
            </h1>
            <p className="text-sm sm:text-base font-medium text-red-900">
              {t(
                "ఆన్‌లైన్ ఆర్థిక మోసం జరిగితే ఒక్క నిమిషం కూడా ఆలస్యం చేయకుండా వెంటనే 1930కు కాల్ చేసి, అధికారిక పోర్టల్ cybercrime.gov.in లో ఫిర్యాదు చేయండి.",
                "If you experience financial fraud, call 1930 immediately and submit a complaint at cybercrime.gov.in. Rapid action during the golden hour helps banks freeze stolen money."
              )}
            </p>
          </div>

          <a href="tel:1930" onClick={() => handleActionLog("1930")}>
            <Button variant="danger" size="lg" className="text-base px-8">
              <PhoneCall className="h-5 w-5" />
              <span>{t("ఇప్పుడే 1930కు కాల్ చేయండి", "Call 1930 Immediately")}</span>
            </Button>
          </a>
        </div>

        <VoiceGuidanceButton
          textTe="అత్యవసర సమాచారం. ఆన్‌లైన్ ఆర్థిక మోసం జరిగిన వెంటనే 1930కు కాల్ చేయండి మరియు cybercrime.gov.in లో ఫిర్యాదు చేయండి. పోలీసు సహాయం కోసం 112, మహిళల కోసం 181, పిల్లల రక్షణ కోసం 1098 నంబర్లకు కాల్ చేయండి."
          textEn="Emergency guidance. For financial fraud, call 1930 immediately and report on cybercrime.gov.in. Dial 112 for police emergency, 181 for women's helpline, and 1098 for child helpline."
          labelTe="అత్యవసర సూచనలు వినండి"
          labelEn="Listen to Emergency Instructions"
        />

        <div className="rounded-xl border border-red-200 bg-white px-4 py-3 text-xs font-semibold text-slate-700 flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
          <span>
            {t(
              "ముఖ్య గమనిక: ఈ గ్రామ్ సురక్ష వెబ్‌సైట్ కేవలం అవగాహన కోసం మాత్రమే. ఈ వెబ్‌సైట్ స్వయంగా పోలీసు ఫిర్యాదులు నమోదు చేయదు లేదా డబ్బును రికవరీ చేయదు. దయచేసి పైన పేర్కొన్న అధికారిక ప్రభుత్వ నంబర్లు మరియు పోర్టల్‌లను మాత్రమే ఉపయోగించండి.",
              "Important Notice: GRAM SURAKSHA is an educational awareness platform. This website does NOT file complaints or recover money directly—please use official government helplines (1930, 112, 181, 1098) and cybercrime.gov.in."
            )}
          </span>
        </div>
      </div>

      {/* All 6 Official Contacts & Portals */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {EMERGENCY_CONTACTS.map((c) => (
          <Card
            key={c.id}
            className={`flex flex-col justify-between ${
              c.urgent ? "border-2 border-red-200 bg-white" : "border border-[#E5DFD3] bg-white"
            }`}
          >
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <Badge variant={c.urgent ? "danger" : "default"}>
                  {t(c.badgeTe, c.badgeEn)}
                </Badge>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#1B4332] break-all">
                  {c.number}
                </p>
                <h2 className="text-lg font-bold text-[#0F172A] mt-1">
                  {t(c.titleTe, c.titleEn)}
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {t(c.descTe, c.descEn)}
                </p>
              </div>

              {c.type === "call" ? (
                <a
                  href={`tel:${c.number}`}
                  onClick={() => handleActionLog(c.number)}
                  className="block"
                >
                  <Button variant={c.urgent ? "danger" : "default"} className="w-full">
                    <PhoneCall className="h-4 w-4" />
                    <span>{t(`${c.number}కు కాల్ చేయండి`, `Call ${c.number}`)}</span>
                  </Button>
                </a>
              ) : (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleActionLog(c.number)}
                  className="block"
                >
                  <Button variant="outline" className="w-full">
                    <ExternalLink className="h-4 w-4" />
                    <span>{t("అధికారిక వెబ్‌సైట్ తెరవండి", `Visit ${c.number}`)}</span>
                  </Button>
                </a>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Golden Hour Step-by-step Checklist */}
      <Card>
        <CardContent className="p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#EA580C]" />
            <h2 className="text-xl font-extrabold text-[#0F172A]">
              {t(
                "ఆర్థిక మోసం జరిగిన మొదటి గంటలో చేయవలసిన 4 దశలు",
                "4 Immediate Steps After Financial Fraud"
              )}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                teTitle: "1. 1930కు కాల్ చేయండి",
                enTitle: "1. Dial 1930 Immediately",
                teDesc: "పోయిన మొత్తం, సమయం, మీ బ్యాంక్ ఖాతా & ట్రాన్సాక్షన్ ID చెప్పండి.",
                enDesc: "Provide lost amount, timestamp, bank account, and transaction ID.",
              },
              {
                teTitle: "2. బ్యాంక్ కార్డు/ఖాతా బ్లాక్",
                enTitle: "2. Freeze Bank / Card",
                teDesc: "వెంటనే మీ బ్యాంక్ బ్రాంచ్ లేదా కస్టమర్ కేర్ ద్వారా ఖాతా/UPI లాక్ చేయండి.",
                enDesc: "Alert your bank branch or official helpline to block compromised UPI/cards.",
              },
              {
                teTitle: "3. ఆధారాలు భద్రపరచండి",
                enTitle: "3. Save All Evidence",
                teDesc: "SMSలు, WhatsApp చాట్, మోసగాడి ఫోన్ నంబర్ & UTR నంబర్ స్క్రీన్‌షాట్ తీసుకోండి.",
                enDesc: "Save SMS alerts, WhatsApp chats, scam phone numbers, and UTR reference.",
              },
              {
                teTitle: "4. పోర్టల్‌లో ఫిర్యాదు",
                enTitle: "4. Report on Official Portal",
                teDesc: "cybercrime.gov.in లో వివరాలను అప్‌లోడ్ చేసి రిఫరెన్స్ నంబర్ పొందండి.",
                enDesc: "Submit details at cybercrime.gov.in and note your acknowledgement ID.",
              },
            ].map((step, i) => (
              <div key={i} className="rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] p-4 space-y-1.5">
                <FileText className="h-5 w-5 text-[#1B4332]" />
                <h3 className="font-bold text-sm text-[#0F172A]">{t(step.teTitle, step.enTitle)}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{t(step.teDesc, step.enDesc)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
