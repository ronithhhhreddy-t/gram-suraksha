import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Gift,
  ImageOff,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";

export const QrUpiFraudAwareness: React.FC = () => {
  const { t } = useLanguage();
  const [cashbackTested, setCashbackTested] = useState(false);
  const [qrQuizAns, setQrQuizAns] = useState<number | null>(null);
  const [screenshotQuizAns, setScreenshotQuizAns] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-t-4 border-t-[#EA580C]">
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Badge variant="accent">
                <QrCode className="h-3.5 w-3.5" />
                {t("QR కోడ్ & UPI మోసాల అవగాహన", "QR Code & UPI Fraud Awareness")}
              </Badge>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-2">
                {t(
                  "నకిలీ క్యాష్‌బ్యాక్, ఫేక్ స్క్రీన్‌షాట్ & QR కోడ్ మోసాలను గుర్తించండి",
                  "Spot Fake Cashback Offers, Fake Screenshots & QR Traps"
                )}
              </h2>
            </div>

            <Link to="/upi-safety">
              <Button variant="default" size="sm">
                <span>{t("పూర్తి UPI ఫోన్ సిమ్యులేటర్ తెరవండి", "Open Full UPI Phone Simulator")}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="rounded-2xl bg-[#1B4332] text-white p-4 text-sm font-semibold flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span>
              {t(
                "నియమం: QR కోడ్ స్కాన్ చేస్తే డబ్బు రాదు. UPI PIN ఎంటర్ చేయడం అంటే మీరు డబ్బు పంపడానికి అనుమతి ఇస్తున్నారు అని అర్థం.",
                "Rule: Scanning a QR code does not mean you receive money. Entering your UPI PIN authorizes a payment out."
              )}
            </span>
            <VoiceGuidanceButton
              compact
              textTe="క్యూఆర్ కోడ్ స్కాన్ చేస్తే డబ్బు రాదు. యూపీఐ పిన్ ఎంటర్ చేయడం అంటే మీరు డబ్బు చెల్లిస్తున్నారు అని అర్థం. నకిలీ పేమెంట్ స్క్రీన్‌షాట్‌లను నమ్మకండి."
              textEn="Scanning a QR code never credits money. Entering your UPI PIN always authorizes a payment out. Never trust a buyer's payment screenshot without checking your own app."
              labelTe="వినండి"
              labelEn="Listen"
            />
          </div>
        </CardContent>
      </Card>

      {/* Fake Cashback & Fake Payment Screenshot Demos */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Fake Cashback Offer Demo */}
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Gift className="h-5 w-5 text-[#EA580C]" />
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                {t("నకిలీ క్యాష్‌బ్యాక్ స్క్రాచ్ కార్డు ఉచ్చు", "Fake Cashback Offer Trap Demo")}
              </h3>
            </div>
            <div className="rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-5 text-center space-y-3">
              <p className="text-sm font-bold text-amber-950">
                {t(
                  "నకిలీ ప్రకటన: 'మీకు ₹1,999 క్యాష్‌బ్యాక్ వచ్చింది! పొందడానికి ఇప్పుడే Claim నొక్కి UPI PIN కొట్టండి'",
                  "Fake Offer: 'You unlocked ₹1,999 Cashback! Tap Claim and enter UPI PIN to receive'"
                )}
              </p>
              <Button
                type="button"
                variant={cashbackTested ? "danger" : "accent"}
                onClick={() => setCashbackTested(!cashbackTested)}
              >
                {cashbackTested
                  ? t("హెచ్చరిక: ఇది పేమెంట్ అభ్యర్థన!", "Trap Exposed: It's a Debit Request!")
                  : t("Claim నొక్కితే ఏమవుతుందో చూడండి (డెమో)", "See What Happens If You Tap Claim")}
              </Button>
              {cashbackTested && (
                <div className="rounded-xl bg-white border border-red-300 p-3 text-xs text-red-900 text-left font-medium">
                  {t(
                    "వాస్తవం: 'Claim Cashback' బటన్ నొక్కిన వెంటనే అది మీ PhonePe/GPay లో ₹1,999 'Pay' స్క్రీన్ ఓపెన్ చేస్తుంది! మీరు PIN కొడితే మీ ఖాతా నుండే డబ్బు పోతుంది.",
                    "Reality: Tapping 'Claim' opens a ₹1,999 'Pay' screen in your UPI app! Entering your UPI PIN deducts ₹1,999 from your own bank."
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Fake Payment Screenshot Inspector */}
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ImageOff className="h-5 w-5 text-red-700" />
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                {t("నకిలీ పేమెంట్ స్క్రీన్‌షాట్‌ను ఎలా గుర్తించాలి?", "Spotting Fake Payment Screenshots")}
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-red-300 bg-red-50/50 p-3 space-y-1.5">
                <Badge variant="danger">{t("నకిలీ స్క్రీన్‌షాట్", "Fake Screenshot")}</Badge>
                <p className="font-bold text-slate-900">₹2,000 Paid ✓ (Spoof App)</p>
                <p className="text-slate-600">
                  {t(
                    "మోసగాడు ఫోన్‌లో ఎడిట్ చేసిన ఫోటో చూపిస్తాడు, కానీ మీ ఫోన్‌కు SMS రాదు.",
                    "Shows green tick on buyer's phone, but NO bank SMS or credit in your app."
                  )}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-300 bg-emerald-50/50 p-3 space-y-1.5">
                <Badge variant="success">{t("నిజమైన నిర్ధారణ", "Real Verification")}</Badge>
                <p className="font-bold text-slate-900">{t("మీ ఫోన్‌లో తనిఖీ", "Check Your Own App")}</p>
                <p className="text-slate-600">
                  {t(
                    "మీ సొంత UPI యాప్ 'History' మరియు బ్యాంక్ SMS లో డబ్బు జమ అయినట్లు నిర్ధారించుకోండి.",
                    "Always open YOUR OWN UPI history & bank SMS to verify credit."
                  )}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Interactive Questions */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardContent className="p-6 space-y-3">
            <Badge variant="outline">{t("ప్రశ్న 1", "Interactive Check 1")}</Badge>
            <h4 className="font-bold text-base text-[#0F172A]">
              {t(
                "ఎవరో మీకు QR కోడ్ పంపి 'డబ్బు పొందడానికి దీన్ని స్కాన్ చేయండి' అని చెప్పారు. మీరు ఏం చేయాలి?",
                "Someone sends you a QR code and says scan it to receive money. What should you do?"
              )}
            </h4>
            <div className="space-y-2">
              {[
                {
                  te: "వెంటనే స్కాన్ చేసి PIN ఎంటర్ చేయాలి",
                  en: "Scan it immediately and enter my UPI PIN",
                },
                {
                  te: "తిరస్కరించాలి — డబ్బు పొందడానికి QR స్కాన్ చేయకూడదు, PIN ఎంటర్ చేయకూడదు",
                  en: "Refuse — scanning a QR code never credits money, and PIN is only to pay",
                },
              ].map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setQrQuizAns(idx)}
                  className={`w-full rounded-xl border-2 p-3 text-left text-xs sm:text-sm font-medium flex items-center justify-between cursor-pointer ${
                    qrQuizAns === idx
                      ? idx === 1
                        ? "border-emerald-600 bg-emerald-50"
                        : "border-red-500 bg-red-50"
                      : "border-slate-200 bg-white hover:bg-[#FAF8F4]"
                  }`}
                >
                  <span>{t(opt.te, opt.en)}</span>
                  {qrQuizAns === idx &&
                    (idx === 1 ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600 shrink-0" />
                    ))}
                </button>
              ))}
            </div>
            {qrQuizAns !== null && (
              <p className="text-xs text-slate-700 bg-[#FAF8F4] rounded-xl p-3 border border-[#E5DFD3]">
                {t(
                  "QR కోడ్ స్కాన్ చేసి UPI PIN కొట్టడం ఎల్లప్పుడూ మీ ఖాతా నుండి డబ్బు చెల్లిస్తుంది. ప్రతి లావాదేవీ ముందు పేరు & మొత్తం సరిచూసుకోండి.",
                  "Scanning a QR code and entering your UPI PIN always authorizes a payment out. Always verify recipient and amount before paying."
                )}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-3">
            <Badge variant="outline">{t("ప్రశ్న 2", "Interactive Check 2")}</Badge>
            <h4 className="font-bold text-base text-[#0F172A]">
              {t(
                "కస్టమర్ చూపించిన 'Payment Successful' స్క్రీన్‌షాట్ ఆధారంగా సరుకులు ఇవ్వవచ్చా?",
                "Should you hand over goods solely because a buyer shows a 'Payment Successful' screenshot?"
              )}
            </h4>
            <div className="space-y-2">
              {[
                {
                  te: "అవును, గ్రీన్ టిక్ కనిపిస్తే సరిపోతుంది",
                  en: "Yes, a green tick screenshot is proof enough",
                },
                {
                  te: "కాదు — నా సొంత ఫోన్‌లో UPI/బ్యాంక్ SMS లో డబ్బు జమ అయిందో లేదో నిర్ధారించుకోవాలి",
                  en: "No — always verify the credit inside my own UPI app or bank SMS",
                },
              ].map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setScreenshotQuizAns(idx)}
                  className={`w-full rounded-xl border-2 p-3 text-left text-xs sm:text-sm font-medium flex items-center justify-between cursor-pointer ${
                    screenshotQuizAns === idx
                      ? idx === 1
                        ? "border-emerald-600 bg-emerald-50"
                        : "border-red-500 bg-red-50"
                      : "border-slate-200 bg-white hover:bg-[#FAF8F4]"
                  }`}
                >
                  <span>{t(opt.te, opt.en)}</span>
                  {screenshotQuizAns === idx &&
                    (idx === 1 ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600 shrink-0" />
                    ))}
                </button>
              ))}
            </div>
            {screenshotQuizAns !== null && (
              <p className="text-xs text-slate-700 bg-[#FAF8F4] rounded-xl p-3 border border-[#E5DFD3]">
                {t(
                  "ఫేక్ యాప్‌లతో స్క్రీన్‌షాట్లు సులభంగా మార్చవచ్చు. మీ ఖాతాలోకి డబ్బు జమ అయిన తర్వాతే వస్తువులు ఇవ్వండి.",
                  "Fake screenshot apps are common. Always confirm receipt in your own UPI transaction history or bank alert."
                )}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Summary Rules */}
      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
        <div className="flex items-start gap-2">
          <ShieldCheck className="h-4 w-4 text-[#1B4332] shrink-0 mt-0.5" />
          <span>{t("డబ్బు పొందడానికి QR స్కాన్ చేయవద్దు.", "Never scan QR codes to receive money.")}</span>
        </div>
        <div className="flex items-start gap-2">
          <ShieldCheck className="h-4 w-4 text-[#1B4332] shrink-0 mt-0.5" />
          <span>{t("డబ్బు పంపడానికి మాత్రమే UPI PIN ఎంటర్ చేయాలి.", "UPI PIN is strictly for paying money out.")}</span>
        </div>
        <div className="flex items-start gap-2">
          <ShieldAlert className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
          <span>{t("UPI PIN లేదా OTP ఎప్పుడూ చెప్పకండి.", "Never share your UPI PIN or OTP.")}</span>
        </div>
        <div className="flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 text-[#D97706] shrink-0 mt-0.5" />
          <span>{t("చెల్లింపు ముందు పేరు & మొత్తం సరిచూసుకోండి.", "Always verify recipient name & amount first.")}</span>
        </div>
      </div>
    </div>
  );
};
