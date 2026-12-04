import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  GlobeLock,
  GraduationCap,
  Landmark,
  MailWarning,
  MessageCircle,
  MessageSquareText,
  PhoneIncoming,
  QrCode,
  Share2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  INVESTMENT_LOAN_SCAMS,
  JOB_SCAM_SCENARIOS,
  SOCIAL_MEDIA_SCAMS,
} from "@/data/detectionScenarios";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";
import { SmsFraudDetector } from "@/components/detection/SmsFraudDetector";
import { WhatsAppScamDetector } from "@/components/detection/WhatsAppScamDetector";
import { FakeCallSimulator } from "@/components/detection/FakeCallSimulator";
import { EmailFraudDetector } from "@/components/detection/EmailFraudDetector";
import { WebsiteUrlChecker } from "@/components/detection/WebsiteUrlChecker";
import { QrUpiFraudAwareness } from "@/components/detection/QrUpiFraudAwareness";
import { CategoryScamDetector } from "@/components/detection/CategoryScamDetector";
import { UnifiedMessageAnalyzer } from "@/components/detection/UnifiedMessageAnalyzer";

export type DetectionToolId =
  | "sms"
  | "whatsapp"
  | "call"
  | "email"
  | "url"
  | "qr-upi"
  | "social"
  | "job"
  | "investment"
  | "unified";

interface DetectionCategoryCard {
  id: DetectionToolId;
  number: number;
  titleTe: string;
  titleEn: string;
  descTe: string;
  descEn: string;
  icon: React.ReactNode;
  accent: string;
}

const CATEGORIES: DetectionCategoryCard[] = [
  {
    id: "sms",
    number: 1,
    titleTe: "SMS మోసాల డిటెక్టర్",
    titleEn: "SMS Fraud Detection",
    descTe: "KYC, బ్యాంక్, ఓటీపీ లేదా కరెంట్ బిల్లు SMS లను పేస్ట్ చేసి తనిఖీ చేయండి.",
    descEn: "Paste suspicious SMS alerts to detect phishing links, OTP traps & fake blocks.",
    icon: <MessageSquareText className="h-6 w-6" />,
    accent: "bg-[#E9EFEA] text-[#1B4332]",
  },
  {
    id: "whatsapp",
    number: 2,
    titleTe: "WhatsApp స్కామ్ డిటెక్టర్",
    titleEn: "WhatsApp Scam Detection",
    descTe: "10 వాట్సాప్ చాట్ మోసాలు (A–J) మరియు ఫార్వర్డ్ సందేశాల తనిఖీ.",
    descEn: "Inspect 10 WhatsApp chat scam scenarios (A–J) and analyze forwarded messages.",
    icon: <MessageCircle className="h-6 w-6" />,
    accent: "bg-emerald-100 text-emerald-800",
  },
  {
    id: "call",
    number: 3,
    titleTe: "నకిలీ ఫోన్ కాల్ సిమ్యులేటర్",
    titleEn: "Fake Call Simulator",
    descTe: "ఇన్‌కమింగ్ కాల్ స్క్రీన్‌పై 10 మోసపూరిత కాల్స్‌ను ఎదుర్కొనే శిక్షణ.",
    descEn: "Interactive incoming call screen with 10 scam calls & replayable scripts.",
    icon: <PhoneIncoming className="h-6 w-6" />,
    accent: "bg-amber-100 text-[#EA580C]",
  },
  {
    id: "email",
    number: 4,
    titleTe: "ఇమెయిల్ మోసాల డిటెక్టర్",
    titleEn: "Email Fraud Detection",
    descTe: "నకిలీ బ్యాంక్, స్కాలర్‌షిప్, ఇన్‌వాయిస్ మరియు ఉద్యోగ ఇమెయిల్స్ తనిఖీ.",
    descEn: "Inspect sender domains, subjects, attachment traps & 8 sample scam emails.",
    icon: <MailWarning className="h-6 w-6" />,
    accent: "bg-sky-100 text-sky-900",
  },
  {
    id: "url",
    number: 5,
    titleTe: "నకిలీ వెబ్‌సైట్ / URL చెకర్",
    titleEn: "Fake Website / URL Checker",
    descTe: "లింక్ ఓపెన్ చేయకముందే డొమైన్, షార్ట్ లింక్ & నకిలీ స్పెల్లింగ్ చూడండి.",
    descEn: "Safely inspect domain spelling, IP links, subdomains & URL shorteners.",
    icon: <GlobeLock className="h-6 w-6" />,
    accent: "bg-indigo-100 text-indigo-900",
  },
  {
    id: "qr-upi",
    number: 6,
    titleTe: "QR కోడ్ & UPI మోసాల అవగాహన",
    titleEn: "QR Code & UPI Fraud Awareness",
    descTe: "నకిలీ క్యాష్‌బ్యాక్, ఫేక్ పేమెంట్ స్క్రీన్‌షాట్ & QR ఉచ్చుల డెమో.",
    descEn: "Fake cashback traps, fake payment screenshots & interactive QR/PIN quizzes.",
    icon: <QrCode className="h-6 w-6" />,
    accent: "bg-orange-100 text-orange-900",
  },
  {
    id: "social",
    number: 7,
    titleTe: "సోషల్ మీడియా స్కామ్ డిటెక్టర్",
    titleEn: "Social Media Scam Detection",
    descTe: "నకిలీ Instagram గివ్‌అవేలు, బ్లూ-టిక్ & ఆన్‌లైన్ షాపింగ్ పేజీల మోసాలు.",
    descEn: "Spot fake giveaways, clone profiles, blue-tick traps & fake shopping pages.",
    icon: <Share2 className="h-6 w-6" />,
    accent: "bg-rose-100 text-rose-900",
  },
  {
    id: "job",
    number: 8,
    titleTe: "ఉద్యోగ & WFH మోసాల డిటెక్టర్",
    titleEn: "Job & Employment Scam Detection",
    descTe: "రిజిస్ట్రేషన్ ఫీజు, వర్క్ ఫ్రమ్ హోమ్ & నకిలీ ప్రభుత్వ ఉద్యోగ ఆఫర్ల తనిఖీ.",
    descEn: "Detect advance-fee traps, fake WFH tasks & forged recruitment letters.",
    icon: <Briefcase className="h-6 w-6" />,
    accent: "bg-teal-100 text-teal-900",
  },
  {
    id: "investment",
    number: 9,
    titleTe: "పెట్టుబడి & లోన్ మోసాల డిటెక్టర్",
    titleEn: "Investment & Loan Scam Detection",
    descTe: "రెట్టింపు లాభాల గ్రూపులు, క్రిప్టో & నకిలీ లోన్ యాప్స్ తనిఖీ.",
    descEn: "Identify guaranteed-return traps, fake trading groups & loan approval fee scams.",
    icon: <Landmark className="h-6 w-6" />,
    accent: "bg-yellow-100 text-yellow-900",
  },
  {
    id: "unified",
    number: 10,
    titleTe: "యూనిఫైడ్ మెసేజ్ ఎనలైజర్",
    titleEn: "Unified Message Analyzer",
    descTe: "ఏ రకమైన అనుమానాస్పద సందేశమైనా ఒకే చోట తనిఖీ చేసే ఆఫ్‌లైన్ ఇంజిన్.",
    descEn: "All-in-one rule-based analyzer that auto-detects channel and warning indicators.",
    icon: <Sparkles className="h-6 w-6" />,
    accent: "bg-[#1B4332] text-white",
  },
];

export const DetectionCenterPage: React.FC = () => {
  const { tool } = useParams<{ tool?: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const activeTool = CATEGORIES.find((c) => c.id === tool)?.id ?? null;

  const renderActiveTool = () => {
    switch (activeTool) {
      case "sms":
        return <SmsFraudDetector />;
      case "whatsapp":
        return <WhatsAppScamDetector />;
      case "call":
        return <FakeCallSimulator />;
      case "email":
        return <EmailFraudDetector />;
      case "url":
        return <WebsiteUrlChecker />;
      case "qr-upi":
        return <QrUpiFraudAwareness />;
      case "social":
        return (
          <CategoryScamDetector
            channel="social"
            titleTe="సోషల్ మీడియా స్కామ్ డిటెక్టర్"
            titleEn="Social Media Scam Detector"
            subtitleTe="ఇన్‌స్టాగ్రామ్, ఫేస్‌బుక్ లేదా టెలిగ్రామ్‌లో వచ్చే నకిలీ ఆఫర్లు మరియు ప్రొఫైల్ మోసాలను గుర్తించండి."
            subtitleEn="Identify fake Instagram giveaways, clone profiles, fake blue-tick alerts, and deceptive shopping pages."
            scenarios={SOCIAL_MEDIA_SCAMS}
            placeholderTe="అనుమానాస్పద సోషల్ మీడియా DM, ఆఫర్ లేదా పేజీ వివరణను ఇక్కడ పేస్ట్ చేయండి..."
            placeholderEn="Paste a suspicious Instagram/Facebook DM, giveaway claim, or page post..."
            advisoryTe="సోషల్ మీడియాలో బ్లూ టిక్ లేదా సెలబ్రిటీ ఫోటో ఉన్నంత మాత్రాన ప్రకటన నిజమైనది కాదు."
            advisoryEn="Never trust giveaways or shopping deals just because an ad shows verified badges or celebrity photos."
          />
        );
      case "job":
        return (
          <CategoryScamDetector
            channel="job"
            titleTe="ఉద్యోగ & ఉపాధి మోసాల డిటెక్టర్"
            titleEn="Job & Employment Scam Detector"
            subtitleTe="నకిలీ వర్క్ ఫ్రమ్ హోమ్, రిజిస్ట్రేషన్ ఫీజు మరియు నకిలీ ప్రభుత్వ ఉద్యోగ ఆఫర్లను పరీక్షించండి."
            subtitleEn="Check job offers for upfront fee traps, unrealistic daily WFH pay, and fake selection letters."
            scenarios={JOB_SCAM_SCENARIOS}
            placeholderTe="మీకు వచ్చిన ఉద్యోగ ఆఫర్ లేదా జాయినింగ్ మెసేజ్‌ను ఇక్కడ పేస్ట్ చేయండి..."
            placeholderEn="Paste a suspicious job offer, WFH message, or recruitment notice..."
            advisoryTe="నిజమైన కంపెనీలు లేదా ప్రభుత్వ సంస్థలు ఉద్యోగం ఇవ్వడానికి ఎప్పుడూ రిజిస్ట్రేషన్ ఫీజు అడగవు."
            advisoryEn="Genuine employers never charge registration, uniform, or refundable security fees for hiring."
          />
        );
      case "investment":
        return (
          <CategoryScamDetector
            channel="investment"
            titleTe="పెట్టుబడి & లోన్ మోసాల డిటెక్టర్"
            titleEn="Investment & Loan Fraud Detector"
            subtitleTe="నకిలీ ట్రేడింగ్ గ్రూపులు, గ్యారంటీ లాభాలు మరియు లోన్ అప్రూవల్ ఫీజు మోసాలను గుర్తించండి."
            subtitleEn="Detect guaranteed-return traps, fake trading groups, illegal loan apps, and recovery threats."
            scenarios={INVESTMENT_LOAN_SCAMS}
            placeholderTe="పెట్టుబడి గ్రూప్ ఆహ్వానం లేదా లోన్ అప్రూవల్ మెసేజ్‌ను ఇక్కడ పేస్ట్ చేయండి..."
            placeholderEn="Paste a trading group message, crypto pitch, or instant loan approval notice..."
            advisoryTe="ఈ వేదిక ఎలాంటి పెట్టుబడి సలహాలు ఇవ్వదు. ఏ ఆర్థిక సేవనైనా SEBI / RBI అధికారిక పోర్టల్‌లో స్వయంగా తనిఖీ చేయండి."
            advisoryEn="GRAM SURAKSHA does not provide investment advice. Always verify financial providers independently on official RBI/SEBI portals."
          />
        );
      case "unified":
        return <UnifiedMessageAnalyzer />;
      default:
        return null;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      {/* Main Header */}
      <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <Badge variant="accent">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t("సైబర్ మోసాల గుర్తింపు & అవగాహన వేదిక", "Interactive Cyber Fraud Detection Module")}
            </Badge>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A]">
              {t("సైబర్ మోసాలను గుర్తించండి – సురక్షితంగా ఉండండి", "Cyber Fraud Detection Center")}
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              {t(
                "అనుమానాస్పద సందేశాలు, ఫోన్ కాల్స్, లింక్‌లు మరియు ఆన్‌లైన్ ఆఫర్లను నమ్మే ముందు ఇక్కడ ఉచితంగా పరిశీలించండి.",
                "Check suspicious messages, calls, links and online offers before trusting them."
              )}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/cyber-training">
              <Button variant="accent" size="lg">
                <GraduationCap className="h-5 w-5" />
                <span>{t("30 దృశ్యాల శిక్షణ (Test Knowledge)", "Test Your Cyber Safety Knowledge")}</span>
              </Button>
            </Link>
          </div>
        </div>

        <VoiceGuidanceButton
          textTe="సైబర్ మోసాలను గుర్తించండి, సురక్షితంగా ఉండండి. ఎస్.ఎం.ఎస్, వాట్సాప్, ఫోన్ కాల్స్, ఇమెయిల్, వెబ్‌సైట్ లింకులు మరియు యూపీఐ క్యూఆర్ కోడ్ మోసాలను ఇక్కడ సులభంగా తనిఖీ చేసి నేర్చుకోండి."
          textEn="Welcome to the Cyber Fraud Detection Center. Check suspicious SMS, WhatsApp messages, phone calls, emails, website links, and UPI QR traps before trusting them."
          labelTe="డిటెక్షన్ సెంటర్ పరిచయం వినండి"
          labelEn="Listen to Overview"
        />

        {/* Quick Tool Switcher Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E5DFD3]">
          <Button
            type="button"
            size="sm"
            variant={activeTool === null ? "default" : "outline"}
            onClick={() => navigate("/detection")}
          >
            {t("అన్ని 10 డిటెక్టర్లు (Dashboard)", "All 10 Detectors")}
          </Button>
          {CATEGORIES.map((c) => (
            <Button
              key={c.id}
              type="button"
              size="sm"
              variant={activeTool === c.id ? "default" : "outline"}
              onClick={() => navigate(`/detection/${c.id}`)}
            >
              <span>{c.number}.</span>
              <span>{t(c.titleTe, c.titleEn)}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Active Tool OR 10-Category Hub Grid */}
      {activeTool ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Button type="button" variant="ghost" size="sm" onClick={() => navigate("/detection")}>
              <ArrowLeft className="h-4 w-4" />
              <span>{t("అన్ని 10 విభాగాలకు తిరిగి వెళ్ళండి", "Back to Detection Center Overview")}</span>
            </Button>
          </div>
          {renderActiveTool()}
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <Card
                key={cat.id}
                className="flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#1B4332]/40"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${cat.accent}`}>
                      {cat.icon}
                    </div>
                    <Badge variant="outline">#{cat.number}</Badge>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#0F172A]">
                      {t(cat.titleTe, cat.titleEn)}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {t(cat.descTe, cat.descEn)}
                    </p>
                  </div>
                  <Button
                    type="button"
                    className="w-full"
                    variant={cat.id === "unified" ? "accent" : "default"}
                    onClick={() => navigate(`/detection/${cat.id}`)}
                  >
                    <span>{t("ప్రారంభించండి (Open Tool)", "Open Interactive Detector")}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 30-Scenario Training Banner */}
          <Card className="border-2 border-[#1B4332] bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white">
            <CardContent className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <Badge variant="accent">{t("30 దృశ్యాలు • 3 స్థాయిలు", "30 Scenarios • Beginner to Advanced")}</Badge>
                <h2 className="text-2xl font-extrabold">
                  {t(
                    "మీ సైబర్ భద్రత జ్ఞానాన్ని పరీక్షించుకోండి!",
                    "Test Your Cyber Safety Knowledge"
                  )}
                </h2>
                <p className="text-sm text-[#CBE0D0]">
                  {t(
                    "ప్రారంభ, మధ్యస్థ మరియు అధునాతన స్థాయిలలో 30 వాస్తవిక మోస దృశ్యాలను అభ్యాసం చేసి విభాగాల వారీ స్కోరు మరియు సర్టిఫికేట్ పొందండి.",
                    "Practice 30 randomized real-world scenarios across Beginner, Intermediate, and Advanced levels with category-wise scores and a completion certificate."
                  )}
                </p>
              </div>
              <Link to="/cyber-training" className="shrink-0">
                <Button variant="accent" size="lg">
                  <GraduationCap className="h-5 w-5" />
                  <span>{t("శిక్షణ ప్రారంభించండి", "Start Scenario Training")}</span>
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
