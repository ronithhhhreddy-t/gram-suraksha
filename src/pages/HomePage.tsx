import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  HeartHandshake,
  Lock,
  MessageSquareWarning,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { SCAM_MODULES } from "@/data/scams";
import { EMERGENCY_CONTACTS, GOLDEN_RULES } from "@/data/translations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";
import { HeroSafetyIllustration } from "@/components/illustrations/SafetyIllustrations";

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const { progress } = useProgress();

  const featuredScams = SCAM_MODULES.slice(0, 6);
  const quickHelplines = EMERGENCY_CONTACTS.slice(0, 4);

  const heroSpeechTe =
    "గ్రామ సురక్షకు స్వాగతం. మీ డిజిటల్ భద్రత మీ చేతుల్లోనే! అపరిచితులకు ఓటీపీ చెప్పకండి. డబ్బు రావడానికి యూపీఐ పిన్ అవసరం లేదు. ఆర్థిక మోసం జరిగితే వెంటనే 1930కు కాల్ చేయండి.";
  const heroSpeechEn =
    "Welcome to Gram Suraksha. Stay alert, stay safe. Protect yourself and your family from online fraud. Never share your OTP, remember UPI PIN is only to send money, and call 1930 immediately if scammed.";

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E5DFD3] bg-gradient-to-b from-[#F4EFE4] to-[#FAF8F4]">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/20 bg-white px-4 py-1.5 text-xs font-semibold text-[#1B4332] shadow-xs">
                <ShieldCheck className="h-4 w-4 text-[#D97706]" />
                <span>
                  {t(
                    "కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ • జొన్నాడ & డి. తల్లవలస, విజయనగరం",
                    "Community Service Project • Jonnada & D. Tallavalasa, Vizianagaram"
                  )}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.2]">
                  {t("మీ డిజిటల్ భద్రత.. మీ చేతుల్లోనే!", "Your Digital Safety.. Is in Your Hands!")}
                </h1>
                <p className="text-base sm:text-lg font-medium text-[#1B4332]">
                  Stay alert. Stay safe. Protect yourself and your family from online fraud and personal safety threats.
                </p>
                <p className="text-sm sm:text-base text-slate-700 max-w-2xl">
                  {t(
                    "గ్రామీణ కుటుంబాలు, వృద్ధులు, మహిళలు మరియు యువత సులభంగా అర్థం చేసుకునే విధంగా సైబర్ మోసాలు, UPI భద్రత మరియు అత్యవసర సహాయ సమాచారం.",
                    "Simple, practical education on cyber scams, safe UPI usage, personal safety, and official emergency reporting designed for rural families and first-time smartphone users."
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link to="/detection">
                  <Button size="lg" className="text-base">
                    <ShieldCheck className="h-5 w-5" />
                    <span>{t("సైబర్ డిటెక్షన్ సెంటర్", "Cyber Detection Center")}</span>
                  </Button>
                </Link>
                <Link to="/scams">
                  <Button size="lg" variant="outline" className="text-base">
                    <span>{t("నేర్చుకోవడం ప్రారంభించండి", "Start Learning")}</span>
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/emergency">
                  <Button size="lg" variant="accent" className="text-base">
                    <PhoneCall className="h-5 w-5" />
                    <span>{t("అత్యవసర సహాయం", "Emergency Help")}</span>
                  </Button>
                </Link>
              </div>

              <VoiceGuidanceButton
                textTe={heroSpeechTe}
                textEn={heroSpeechEn}
                labelTe="హోమ్ సందేశాన్ని తెలుగులో వినండి"
                labelEn="Listen to Safety Intro"
              />

              {/* Three Important Awareness Highlights (No invented survey stats) */}
              <div className="grid gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E5DFD3] bg-white p-4 shadow-xs">
                  <p className="text-xl font-extrabold text-[#EA580C]">1930</p>
                  <p className="text-xs font-bold text-[#0F172A] mt-0.5">
                    {t("జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్", "National Cyber Helpline")}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-1">
                    {t("మోసం జరిగిన మొదటి గంటలోనే కాల్ చేయండి", "Call within the golden hour of fraud")}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5DFD3] bg-white p-4 shadow-xs">
                  <p className="text-xl font-extrabold text-[#1B4332]">0 PIN</p>
                  <p className="text-xs font-bold text-[#0F172A] mt-0.5">
                    {t("డబ్బు రావడానికి PIN వద్దు", "No PIN to Receive Money")}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-1">
                    {t("డబ్బు పంపడానికి మాత్రమే UPI PIN అవసరం", "UPI PIN is strictly for paying out")}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5DFD3] bg-white p-4 shadow-xs">
                  <p className="text-xl font-extrabold text-[#1B4332]">11 + 20</p>
                  <p className="text-xs font-bold text-[#0F172A] mt-0.5">
                    {t("మోసాల పాఠాలు & క్విజ్", "Scam Guides & Quiz")}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-1">
                    {t("తెలుగు వాయిస్ & ప్రాక్టికల్ సిమ్యులేటర్లు", "Bilingual interactive simulators")}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Hero Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <div className="w-full max-w-md rounded-3xl border border-[#E5DFD3] bg-white p-4 shadow-lg">
                <HeroSafetyIllustration className="w-full h-auto" />
                <div className="mt-2 flex items-center justify-between rounded-2xl bg-[#F4EFE4] px-4 py-2.5 text-xs">
                  <span className="font-semibold text-[#1B4332]">
                    {t("మీ అభ్యాస పురోగతి", "Your Learning Progress")}
                  </span>
                  <span className="font-bold text-[#EA580C]">
                    {progress.learnedScams.length}/11 {t("పాఠాలు పూర్తి", "Lessons Done")}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* QUICK EMERGENCY CONTACTS STRIP */}
      <section className="mx-auto max-w-7xl px-4 -mt-6 relative z-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickHelplines.map((item) => (
            <Card
              key={item.id}
              className="border-2 border-[#E5DFD3] hover:border-[#1B4332]/40 transition-colors"
            >
              <CardContent className="p-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#EA580C]">
                    {t(item.badgeTe, item.badgeEn)}
                  </span>
                  <p className="text-2xl font-extrabold text-[#1B4332]">{item.number}</p>
                  <p className="text-xs font-semibold text-slate-700">
                    {t(item.titleTe, item.titleEn)}
                  </p>
                </div>
                <a
                  href={`tel:${item.number}`}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1B4332] text-white hover:bg-[#143326]"
                  aria-label={`Call ${item.number}`}
                >
                  <PhoneCall className="h-5 w-5" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* COMMON ONLINE THREATS */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <Badge variant="accent" className="mb-2">
              <AlertTriangle className="h-3.5 w-3.5" />
              {t("అవగాహన లైబ్రరీ", "Awareness Library")}
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              {t("సాధారణ ఆన్‌లైన్ మోసాలు", "Common Online Threats")}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {t(
                "ప్రతి మోసం ఎలా జరుగుతుందో మరియు దాని నుండి ఎలా రక్షించుకోవాలో సులభంగా తెలుసుకోండి.",
                "Learn how common scams operate, spot red flags early, and know exact steps to stay safe."
              )}
            </p>
          </div>
          <Link to="/scams">
            <Button variant="outline">
              <span>{t("అన్ని 11 మోసాలు చూడండి", "View All 11 Scams")}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredScams.map((scam) => {
            const isLearned = progress.learnedScams.includes(scam.slug);
            return (
              <Link key={scam.id} to={`/scams/${scam.slug}`} className="group block h-full">
                <Card className="h-full transition-all duration-200 group-hover:-translate-y-1 group-hover:border-[#1B4332]/40">
                  <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <Badge variant={scam.riskLevel === "critical" ? "danger" : "accent"}>
                          #{scam.number} • {t("అప్రమత్తత", scam.riskLevel.toUpperCase())}
                        </Badge>
                        {isLearned && (
                          <Badge variant="success">
                            <CheckCircle2 className="h-3 w-3" />
                            {t("నేర్చుకున్నారు", "Learned")}
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#1B4332]">
                        {t(scam.title.te, scam.title.en)}
                      </h3>
                      <p className="text-sm text-slate-600 mt-2">
                        {t(scam.shortDesc.te, scam.shortDesc.en)}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332]">
                      {t("పూర్తి వివరాలు చదవండి", "Read full guide")}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE LEARNING SECTION */}
      <section className="border-y border-[#E5DFD3] bg-[#F2EEE5]/70 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge className="mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              {t("ప్రాక్టికల్ శిక్షణ", "Interactive Learning")}
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              {t("స్వయంగా అభ్యాసం చేసి సురక్షితంగా ఉండండి", "Practice Safely with Interactive Simulators")}
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              {t(
                "నిజమైన డబ్బు లేదా ఖాతాలకు ఎలాంటి సంబంధం లేకుండా నకిలీ సందేశాలు మరియు UPI చెల్లింపులను సాధన చేయండి.",
                "Practice spotting fake SMS/WhatsApp traps and test UPI flows safely—zero real accounts or payments involved."
              )}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-t-4 border-t-[#EA580C]">
              <CardContent className="p-6 space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-[#EA580C]">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">
                  {t("సైబర్ మోసాల డిటెక్షన్ సెంటర్ (10 టూల్స్)", "Cyber Fraud Detection Center")}
                </h3>
                <p className="text-sm text-slate-600">
                  {t(
                    "SMS, WhatsApp, ఫోన్ కాల్, ఇమెయిల్, URL, ఉద్యోగ మరియు పెట్టుబడి మోసాలను పేస్ట్ చేసి తనిఖీ చేయండి.",
                    "Inspect SMS, WhatsApp, calls, emails, URLs, jobs, social media, and investment offers."
                  )}
                </p>
                <Link to="/detection" className="block">
                  <Button variant="accent" className="w-full">
                    {t("డిటెక్షన్ సెంటర్ తెరవండి", "Open Detection Center")}
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-[#1B4332]">
              <CardContent className="p-6 space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9EFEA] text-[#1B4332]">
                  <MessageSquareWarning className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">{t("నకిలీని గుర్తించండి", "Identify the Fake")}</h3>
                <p className="text-sm text-slate-600">
                  {t(
                    "12 నమూనా SMS, WhatsApp, ఉద్యోగ ఆఫర్లలో ఏది నిజమో ఏది నకిలీదో పరీక్షించండి.",
                    "Test 12 realistic SMS, WhatsApp, and job offers to tell genuine from fraudulent."
                  )}
                </p>
                <Link to="/identify-fake" className="block">
                  <Button className="w-full">{t("ఇప్పుడే ప్రయత్నించండి", "Start Detector")}</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-[#EA580C]">
              <CardContent className="p-6 space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-[#EA580C]">
                  <Smartphone className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">{t("UPI భద్రత సిమ్యులేటర్", "UPI Safety Simulator")}</h3>
                <p className="text-sm text-slate-600">
                  {t(
                    "డబ్బు పంపడం, పొందడం, QR స్కాన్ & కలెక్ట్ రిక్వెస్ట్‌లను డెమో ఫోన్ స్క్రీన్‌పై చూడండి.",
                    "Practice sending, receiving, QR scanning, and collect requests on a simulated phone."
                  )}
                </p>
                <Link to="/upi-safety" className="block">
                  <Button variant="accent" className="w-full">
                    {t("UPI డెమో చూడండి", "Open UPI Simulator")}
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-[#2D6A4F]">
              <CardContent className="p-6 space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9EFEA] text-[#2D6A4F]">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">{t("వ్యక్తిగత భద్రత కేంద్రం", "Personal Safety Center")}</h3>
                <p className="text-sm text-slate-600">
                  {t(
                    "మహిళలు (181), పిల్లలు (1098) మరియు సీనియర్ సిటిజన్ల కోసం ప్రత్యేక మార్గదర్శకాలు.",
                    "Dedicated safety guides for women (181), children (1098), and senior citizens."
                  )}
                </p>
                <Link to="/personal-safety" className="block">
                  <Button variant="secondary" className="w-full">
                    {t("భద్రతా సూచనలు", "Explore Guides")}
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-[#1B4332]">
              <CardContent className="p-6 space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9EFEA] text-[#1B4332]">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">
                  {t("30 దృశ్యాల భద్రత శిక్షణ", "30-Scenario Safety Training")}
                </h3>
                <p className="text-sm text-slate-600">
                  {t(
                    "ప్రారంభ, మధ్యస్థ, అధునాతన స్థాయిలలో 30 సైబర్ భద్రత దృశ్యాలను అభ్యాసం చేయండి.",
                    "Test your cyber safety knowledge across 30 Beginner, Intermediate & Advanced scenarios."
                  )}
                </p>
                <Link to="/cyber-training" className="block">
                  <Button variant="default" className="w-full">
                    {t("శిక్షణ ప్రారంభించండి", "Start Training")}
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-[#D97706]">
              <CardContent className="p-6 space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-[#D97706]">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">{t("అవగాహన క్విజ్ & సర్టిఫికేట్", "Awareness Quiz")}</h3>
                <p className="text-sm text-slate-600">
                  {t(
                    "20 తెలుగు & ఇంగ్లీష్ ప్రశ్నలకు సమాధానం ఇచ్చి మీ డిజిటల్ భద్రత సర్టిఫికేట్ పొందండి.",
                    "Answer 20 bilingual questions with instant explanations and download a certificate."
                  )}
                </p>
                <Link to="/quiz" className="block">
                  <Button variant="outline" className="w-full">
                    {t("క్విజ్ ప్రారంభించండి", "Take Quiz")}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* WHY DIGITAL SAFETY MATTERS + IMPORTANT SAFETY RULES */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Why Digital Safety Matters */}
          <div className="lg:col-span-5 space-y-5">
            <Badge variant="default">
              <HeartHandshake className="h-3.5 w-3.5" />
              {t("గ్రామీణ సమాజ రక్షణ", "Why Digital Safety Matters")}
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              {t("డిజిటల్ భద్రత ఎందుకు అత్యవసరం?", "Why Rural Digital Safety Matters")}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {t(
                "నేడు గ్రామాలలో రైతులు, కూలీలు, మహిళలు మరియు వృద్ధులు ప్రతిరోజూ UPI చెల్లింపులు, ప్రభుత్వ పథకాలు మరియు స్మార్ట్‌ఫోన్లు ఉపయోగిస్తున్నారు. చిన్న అవగాహన లోపం వల్ల కష్టపడి సంపాదించిన డబ్బు క్షణాల్లో పోయే ప్రమాదం ఉంది.",
                "Today, farmers, artisans, women, and elders across villages rely on smartphones for UPI payments, pensions, and banking. A single deceptive call or link can wipe out hard-earned savings in seconds."
              )}
            </p>
            <div className="space-y-3 rounded-2xl border border-[#E5DFD3] bg-white p-5">
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-[#1B4332] shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700">
                  {t(
                    "సరైన సమాచారం తెలుగులో తెలిస్తే ప్రతి కుటుంబం మోసగాళ్లను ధైర్యంగా తిప్పికొట్టగలదు.",
                    "Simple awareness in Telugu empowers every family to recognize traps before sharing OTPs or money."
                  )}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldAlert className="h-5 w-5 text-[#EA580C] shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700">
                  {t(
                    "జొన్నాడ మరియు డి. తల్లవలస గ్రామాలలో నిర్వహించిన కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ అనుభవాలతో ఈ వేదిక రూపొందించబడింది.",
                    "Built from real field awareness sessions in Jonnada & D. Tallavalasa, Denkada Mandal, Vizianagaram."
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/project-info">
                <Button variant="outline">
                  {t("ప్రాజెక్ట్ వివరాలు చూడండి", "Read Project Info")}
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="secondary">
                  {t("గ్రామ డ్యాష్‌బోర్డ్ & లాగ్స్", "Village Dashboard & Logs")}
                </Button>
              </Link>
            </div>
          </div>

          {/* Important Safety Rules */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                {t("6 బంగారు భద్రతా నియమాలు", "6 Golden Digital Safety Rules")}
              </h3>
              <VoiceGuidanceButton
                compact
                textTe={GOLDEN_RULES.map((r) => `${r.titleTe}. ${r.descTe}`).join(" ")}
                textEn={GOLDEN_RULES.map((r) => `${r.titleEn}. ${r.descEn}`).join(" ")}
                labelTe="నియమాలు వినండి"
                labelEn="Listen to Rules"
              />
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {GOLDEN_RULES.map((rule, idx) => (
                <Card key={idx} className="border border-[#E5DFD3] bg-white">
                  <CardContent className="p-4 flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1B4332] text-xs font-extrabold text-white">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-[#0F172A]">
                        {t(rule.titleTe, rule.titleEn)}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {t(rule.descTe, rule.descEn)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
