import React from "react";
import { AlertTriangle, ExternalLink, PhoneCall, ShieldAlert } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";

export const EmergencyResponseBanner: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { t } = useLanguage();

  const steps = [
    {
      te: "అనుమానాస్పద వ్యక్తితో వెంటనే మాట్లాడటం/చాట్ ఆపండి.",
      en: "Stop all communication with the suspicious caller or sender immediately.",
    },
    {
      te: "OTP, పాస్‌వర్డ్‌లు, ATM CVV లేదా UPI PIN ఎప్పుడూ పంచుకోవద్దు.",
      en: "Never share OTPs, passwords, ATM CVV, or UPI PINs.",
    },
    {
      te: "బ్యాంకింగ్ వివరాలు ఇచ్చి ఉంటే వెంటనే మీ బ్యాంక్ అధికారిక నంబర్ ద్వారా ఖాతా/కార్డు లాక్ చేయండి.",
      en: "If banking details were shared, contact your bank through official channels to freeze your account/card.",
    },
    {
      te: "ఆర్థిక సైబర్ మోసం జరిగితే వెంటనే 1930కు కాల్ చేసి https://cybercrime.gov.in/ లో ఫిర్యాదు చేయండి.",
      en: "Call 1930 immediately for financial cyber fraud and lodge a report at https://cybercrime.gov.in/.",
    },
    {
      te: "ట్రాన్సాక్షన్ ID (UTR), SMS మరియు స్క్రీన్‌షాట్ ఆధారాలను భద్రపరచండి. శారీరక అత్యవసరమైతే 112కు కాల్ చేయండి.",
      en: "Preserve transaction IDs, chats, and screenshots as evidence. Call 112 for physical emergencies.",
    },
  ];

  return (
    <div className="rounded-2xl border-2 border-red-200 bg-red-50/70 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-red-900 font-extrabold text-base">
          <ShieldAlert className="h-5 w-5 text-red-700 shrink-0" />
          <span>{t("మోసం అనుమానం ఉంటే వెంటనే తీసుకోవాల్సిన చర్యలు", "Emergency Action Steps If You Suspect Fraud")}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          <a href="tel:1930">
            <Button variant="danger" size="sm">
              <PhoneCall className="h-4 w-4" />
              <span>1930</span>
            </Button>
          </a>
          <a href="tel:112">
            <Button variant="outline" size="sm" className="border-red-300 text-red-800">
              <PhoneCall className="h-4 w-4" />
              <span>112</span>
            </Button>
          </a>
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">
              <ExternalLink className="h-4 w-4" />
              <span>cybercrime.gov.in</span>
            </Button>
          </a>
        </div>
      </div>

      {!compact && (
        <ul className="space-y-2 text-xs sm:text-sm text-slate-800">
          {steps.map((s, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-700 text-[11px] font-bold text-white mt-0.5">
                {idx + 1}
              </span>
              <span>{t(s.te, s.en)}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="text-[11px] text-red-900/90 flex items-start gap-1.5 font-medium">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
        <span>
          {t(
            "గమనిక: పోయిన డబ్బు తిరిగి వస్తుందని ఏ వెబ్‌సైట్ లేదా అనధికార ఏజెంట్ హామీ ఇవ్వలేరు; తక్షణ 1930 రిపోర్టింగ్ మాత్రమే అధికారిక మార్గం.",
            "Note: No website or private agent can guarantee recovery of lost funds—only immediate official reporting via 1930 and cybercrime.gov.in helps authorities act."
          )}
        </span>
      </p>
    </div>
  );
};
