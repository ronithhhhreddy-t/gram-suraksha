import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#E5DFD3] bg-[#142F23] text-[#FAF8F4] mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Project Location */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-[#FBBF24]" />
              <span className="text-lg font-extrabold tracking-tight">GRAM SURAKSHA</span>
            </div>
            <p className="text-sm text-[#CBE0D0] leading-relaxed">
              {t(
                "గ్రామీణ ప్రజలలో ఆన్‌లైన్ ఆర్థిక మోసాలు, UPI భద్రత మరియు వ్యక్తిగత భద్రతపై అవగాహన కల్పించే కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ వేదిక.",
                "A Community Service Project digital awareness initiative educating rural families on online fraud, UPI safety, and personal security."
              )}
            </p>
            <div className="flex items-start gap-2 text-xs text-[#FDE68A] pt-1">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                {t(
                  "జొన్నాడ & డి. తల్లవలస, డెంకాడ మండలం, విజయనగరం జిల్లా, ఆంధ్రప్రదేశ్",
                  "Jonnada & D. Tallavalasa, Denkada Mandal, Vizianagaram District, Andhra Pradesh"
                )}
              </span>
            </div>
          </div>

          {/* Learning Modules */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#FBBF24] mb-3">
              {t("నేర్చుకోండి", "Learning Modules")}
            </h4>
            <ul className="space-y-2 text-sm text-[#E2ECE5]">
              <li>
                <Link to="/detection" className="hover:text-white hover:underline font-semibold text-[#FDE68A]">
                  {t("సైబర్ మోసాల డిటెక్షన్ సెంటర్", "Cyber Fraud Detection Center")}
                </Link>
              </li>
              <li>
                <Link to="/cyber-training" className="hover:text-white hover:underline">
                  {t("30 దృశ్యాల భద్రత శిక్షణ", "30-Scenario Safety Training")}
                </Link>
              </li>
              <li>
                <Link to="/scams" className="hover:text-white hover:underline">
                  {t("11 ప్రధాన సైబర్ మోసాలు", "11 Common Scam Guides")}
                </Link>
              </li>
              <li>
                <Link to="/upi-safety" className="hover:text-white hover:underline">
                  {t("UPI భద్రత సిమ్యులేటర్", "UPI Safety Simulator")}
                </Link>
              </li>
              <li>
                <Link to="/identify-fake" className="hover:text-white hover:underline">
                  {t("నకిలీ సందేశాన్ని గుర్తించండి", "Identify the Fake Simulator")}
                </Link>
              </li>
              <li>
                <Link to="/personal-safety" className="hover:text-white hover:underline">
                  {t("మహిళలు, పిల్లలు & వృద్ధుల భద్రత", "Women, Child & Senior Safety")}
                </Link>
              </li>
              <li>
                <Link to="/quiz" className="hover:text-white hover:underline">
                  {t("20 ప్రశ్నల అవగాహన క్విజ్", "20-Question Awareness Quiz")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Project & Dashboard */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#FBBF24] mb-3">
              {t("ప్రాజెక్ట్ & లాగ్స్", "Project & Transparency")}
            </h4>
            <ul className="space-y-2 text-sm text-[#E2ECE5]">
              <li>
                <Link to="/dashboard" className="hover:text-white hover:underline">
                  {t("గ్రామ అవగాహన డ్యాష్‌బోర్డ్ & లాగ్స్", "Village Dashboard & Logs")}
                </Link>
              </li>
              <li>
                <Link to="/project-info" className="hover:text-white hover:underline">
                  {t("కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ వివరాలు", "Community Service Project Info")}
                </Link>
              </li>
              <li>
                <Link to="/emergency" className="hover:text-white hover:underline">
                  {t("అత్యవసర హెల్ప్‌లైన్ కేంద్రం", "Emergency Help Center")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Helplines */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#FBBF24] mb-3">
              {t("అధికారిక హెల్ప్‌లైన్‌లు", "Official Helplines")}
            </h4>
            <div className="space-y-2 text-sm">
              <a
                href="tel:1930"
                className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 hover:bg-white/15"
              >
                <span>{t("సైబర్ క్రైమ్ (ఆర్థిక మోసం)", "Cyber Crime Helpline")}</span>
                <span className="font-bold text-[#FBBF24] flex items-center gap-1">
                  <PhoneCall className="h-3.5 w-3.5" /> 1930
                </span>
              </a>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <a href="tel:112" className="rounded-lg bg-white/10 py-1.5 hover:bg-white/15 font-semibold">
                  112 SOS
                </a>
                <a href="tel:181" className="rounded-lg bg-white/10 py-1.5 hover:bg-white/15 font-semibold">
                  181 Women
                </a>
                <a href="tel:1098" className="rounded-lg bg-white/10 py-1.5 hover:bg-white/15 font-semibold">
                  1098 Child
                </a>
              </div>
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-[#CBE0D0] hover:text-white pt-1"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>cybercrime.gov.in</span>
              </a>
              <a
                href="https://sancharsaathi.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-[#CBE0D0] hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>sancharsaathi.gov.in</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#B7D1BE]">
          <p>
            {t(
              "గమనిక: ఇది విద్యా అవగాహన వేదిక మాత్రమే. ఈ వెబ్‌సైట్ ద్వారా నేరుగా పోలీసు ఫిర్యాదులు నమోదు కావు లేదా బ్యాంకు డబ్బు రికవరీ చేయబడదు — దయచేసి 1930 లేదా cybercrime.gov.in ఉపయోగించండి.",
              "Disclaimer: Educational awareness platform only. This website does not file complaints or recover money directly—always call 1930 or visit cybercrime.gov.in."
            )}
          </p>
          <span className="shrink-0 font-semibold text-white">
            GRAM SURAKSHA • CSP Vizianagaram
          </span>
        </div>
      </div>
    </footer>
  );
};
