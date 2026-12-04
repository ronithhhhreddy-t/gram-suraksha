import React, { useState } from "react";
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  KeyRound,
  QrCode,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProgress } from "@/context/ProgressContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VoiceGuidanceButton } from "@/components/VoiceGuidanceButton";

type UpiMode = "send" | "receive" | "qr" | "collect" | "pin";

interface SimTx {
  id: string;
  titleTe: string;
  titleEn: string;
  amount: number;
  type: "debit" | "credit" | "blocked";
}

export const UpiSafetyPage: React.FC = () => {
  const { t } = useLanguage();
  const { progress, markUpiModeCompleted } = useProgress();

  const [mode, setMode] = useState<UpiMode>("send");
  const [demoBalance, setDemoBalance] = useState(10000);
  const [pinInput, setPinInput] = useState("");
  const [sendAmount, setSendAmount] = useState("500");
  const [qrSubMode, setQrSubMode] = useState<"safe_shop" | "scam_prize">("safe_shop");
  const [feedback, setFeedback] = useState<{
    type: "success" | "danger" | "info";
    te: string;
    en: string;
  } | null>(null);
  const [txHistory, setTxHistory] = useState<SimTx[]>([
    {
      id: "tx-init",
      titleTe: "ప్రారంభ డెమో బ్యాలెన్స్",
      titleEn: "Initial Demo Balance",
      amount: 10000,
      type: "credit",
    },
  ]);

  const modes: { id: UpiMode; labelTe: string; labelEn: string; icon: React.ReactNode }[] = [
    { id: "send", labelTe: "1. డబ్బు పంపడం", labelEn: "1. Send Money", icon: <ArrowUpRight className="h-4 w-4" /> },
    { id: "receive", labelTe: "2. డబ్బు పొందడం", labelEn: "2. Receive Money", icon: <ArrowDownLeft className="h-4 w-4" /> },
    { id: "qr", labelTe: "3. QR కోడ్ స్కాన్", labelEn: "3. Scan QR Code", icon: <QrCode className="h-4 w-4" /> },
    { id: "collect", labelTe: "4. కలెక్ట్ రిక్వెస్ట్", labelEn: "4. Collect Request", icon: <AlertTriangle className="h-4 w-4" /> },
    { id: "pin", labelTe: "5. UPI PIN నియమం", labelEn: "5. Enter UPI PIN", icon: <KeyRound className="h-4 w-4" /> },
  ];

  const switchMode = (newMode: UpiMode) => {
    setMode(newMode);
    setPinInput("");
    setFeedback(null);
  };

  const resetDemo = () => {
    setDemoBalance(10000);
    setPinInput("");
    setFeedback(null);
    setTxHistory([
      {
        id: "tx-init",
        titleTe: "ప్రారంభ డెమో బ్యాలెన్స్",
        titleEn: "Initial Demo Balance",
        amount: 10000,
        type: "credit",
      },
    ]);
  };

  const handleSendMoney = () => {
    const amt = Number(sendAmount) || 500;
    if (pinInput.length < 4) {
      setFeedback({
        type: "info",
        te: "డబ్బు పంపడానికి 4 అంకెల డెమో UPI PIN (ఉదా: 1234) ఎంటర్ చేయండి.",
        en: "Enter any 4-digit demo UPI PIN (e.g. 1234) to authorize sending money.",
      });
      return;
    }
    setDemoBalance((b) => Math.max(0, b - amt));
    setTxHistory((prev) => [
      {
        id: `tx-${Date.now()}`,
        titleTe: "కిరాణా షాప్‌కు చెల్లింపు (డెమో)",
        titleEn: "Paid to Kirana Store (Demo)",
        amount: amt,
        type: "debit",
      },
      ...prev,
    ]);
    setPinInput("");
    setFeedback({
      type: "success",
      te: `₹${amt} విజయవంతంగా పంపబడింది! గమనించండి: డబ్బు పంపడానికి మాత్రమే UPI PIN అవసరం అయింది.`,
      en: `₹${amt} sent successfully! Notice: UPI PIN was required ONLY because you were paying money out.`,
    });
    markUpiModeCompleted("send", "డబ్బు పంపడం", "Send Money");
  };

  const handleReceiveMoney = () => {
    setDemoBalance((b) => b + 1500);
    setTxHistory((prev) => [
      {
        id: `tx-${Date.now()}`,
        titleTe: "రమేష్ నుండి ₹1,500 జమ (PIN అవసరం లేదు)",
        titleEn: "Received ₹1,500 from Ramesh (No PIN)",
        amount: 1500,
        type: "credit",
      },
      ...prev,
    ]);
    setFeedback({
      type: "success",
      te: "₹1,500 నేరుగా మీ డెమో ఖాతాలో జమ అయింది! డబ్బు రావడానికి మీరు ఎక్కడా UPI PIN ఎంటర్ చేయాల్సిన అవసరం లేదు.",
      en: "₹1,500 credited automatically! Notice: NO UPI PIN or QR scan was needed to receive money.",
    });
    markUpiModeCompleted("receive", "డబ్బు పొందడం", "Receive Money");
  };

  const handleQrAction = () => {
    if (qrSubMode === "safe_shop") {
      if (pinInput.length < 4) {
        setFeedback({
          type: "info",
          te: "షాప్‌కు డబ్బు చెల్లించడానికి 4 అంకెల డెమో PIN ఎంటర్ చేయండి.",
          en: "Enter a 4-digit demo PIN to complete payment to the shop.",
        });
        return;
      }
      setDemoBalance((b) => Math.max(0, b - 250));
      setTxHistory((prev) => [
        {
          id: `tx-${Date.now()}`,
          titleTe: "మెడికల్ షాప్ QR చెల్లింపు",
          titleEn: "Medical Shop QR Payment",
          amount: 250,
          type: "debit",
        },
        ...prev,
      ]);
      setPinInput("");
      setFeedback({
        type: "success",
        te: "సురక్షిత QR చెల్లింపు: మీరు వస్తువు కొన్నప్పుడు మాత్రమే QR స్కాన్ చేసి డబ్బు కట్టాలి.",
        en: "Safe QR Payment: Scan QR codes ONLY when paying a merchant or person.",
      });
      markUpiModeCompleted("qr", "QR కోడ్ స్కాన్", "Scan QR Code");
    } else {
      if (pinInput.length < 4) {
        setFeedback({
          type: "danger",
          te: "హెచ్చరిక! '₹2,000 బహుమతి పొందడానికి QR స్కాన్ చేసి PIN కొట్టండి' అని చూపిస్తోంది — PIN కొడితే ఏమవుతుందో చూడటానికి 4 అంకెలు నొక్కండి లేదా రద్దు చేయండి.",
          en: "Warning! This fake QR says 'Scan & Enter PIN to receive ₹2,000'. Try entering a demo PIN to see what happens—or refuse!",
        });
        return;
      }
      setDemoBalance((b) => Math.max(0, b - 2000));
      setTxHistory((prev) => [
        {
          id: `tx-${Date.now()}`,
          titleTe: "నకిలీ QR మోసం — ₹2,000 కట్ అయింది!",
          titleEn: "Fake QR Trap — ₹2,000 Debited!",
          amount: 2000,
          type: "debit",
        },
        ...prev,
      ]);
      setPinInput("");
      setFeedback({
        type: "danger",
        te: "చూశారా! మీకు ₹2,000 రావడానికి బదులు మీ ఖాతా నుండే ₹2,000 కట్ అయ్యాయి! డబ్బు రావడానికి ఎప్పుడూ QR స్కాన్ చేయకండి.",
        en: "Trap triggered! Instead of receiving ₹2,000, ₹2,000 was DEBITED from your balance! Never scan a QR to receive money.",
      });
      markUpiModeCompleted("qr", "QR కోడ్ స్కాన్", "Scan QR Code");
    }
  };

  const handleCollectResponse = (action: "pay" | "decline") => {
    if (action === "decline") {
      setTxHistory((prev) => [
        {
          id: `tx-${Date.now()}`,
          titleTe: "అనుమానాస్పద కలెక్ట్ రిక్వెస్ట్ తిరస్కరించబడింది",
          titleEn: "Suspicious Collect Request Declined",
          amount: 5000,
          type: "blocked",
        },
        ...prev,
      ]);
      setFeedback({
        type: "success",
        te: "చాలా మంచిది! 'Decline' నొక్కడం వల్ల మీ ₹5,000 సురక్షితంగా ఉన్నాయి.",
        en: "Great choice! Declining the suspicious collect request kept your ₹5,000 safe.",
      });
      markUpiModeCompleted("collect", "కలెక్ట్ రిక్వెస్ట్", "Collect Request");
      return;
    }

    if (pinInput.length < 4) {
      setFeedback({
        type: "danger",
        te: "మీరు 'Pay' నొక్కారు! ఇప్పుడు PIN ఎంటర్ చేస్తే డబ్బు మీ ఖాతా నుండి పోతుంది (మీకు రాదు).",
        en: "You tapped Pay! If you enter your PIN now, money will LEAVE your account.",
      });
      return;
    }

    setDemoBalance((b) => Math.max(0, b - 5000));
    setTxHistory((prev) => [
      {
        id: `tx-${Date.now()}`,
        titleTe: "కలెక్ట్ రిక్వెస్ట్ మోసం — ₹5,000 కట్!",
        titleEn: "Collect Request Trap — ₹5,000 Lost!",
        amount: 5000,
        type: "debit",
      },
      ...prev,
    ]);
    setPinInput("");
    setFeedback({
      type: "danger",
      te: "₹5,000 మీ ఖాతా నుండి వెళ్ళిపోయింది! మోసగాడు 'డబ్బు పంపుతున్నా' అని చెప్పి Collect Request పంపాడు. ఎప్పుడూ Decline నొక్కండి.",
      en: "₹5,000 was debited! The scammer sent a Collect Request disguised as incoming money. Always tap Decline.",
    });
    markUpiModeCompleted("collect", "కలెక్ట్ రిక్వెస్ట్", "Collect Request");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      {/* Banner */}
      <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <Badge variant="default">
              <Smartphone className="h-3.5 w-3.5" />
              {t("సురక్షిత UPI అభ్యాస కేంద్రం", "Interactive UPI Safety Simulator")}
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              {t("UPI భద్రత సిమ్యులేటర్", "UPI Safety Simulator")}
            </h1>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={resetDemo}>
            <RotateCcw className="h-4 w-4" />
            <span>{t("డెమో రీసెట్", "Reset Demo")}</span>
          </Button>
        </div>

        {/* Golden Rule Highlight */}
        <div className="rounded-2xl bg-[#1B4332] text-white p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-7 w-7 text-[#FBBF24] shrink-0 mt-0.5" />
            <div>
              <p className="text-base sm:text-lg font-extrabold text-[#FDE68A]">
                {t(
                  "బంగారు నియమం: డబ్బు పంపడానికి మాత్రమే UPI PIN అవసరం — డబ్బు స్వీకరించడానికి కాదు!",
                  "Golden Rule: UPI PIN is required to authorize payments, NOT to receive money."
                )}
              </p>
              <p className="text-xs text-[#CBE0D0] mt-0.5">
                {t(
                  "ఇది విద్యా ప్రదర్శన మాత్రమే. నిజమైన బ్యాంక్ ఖాతా లేదా పేమెంట్ గేట్‌వే కనెక్ట్ చేయబడలేదు.",
                  "Educational demo only — not connected to any real bank account or payment gateway."
                )}
              </p>
            </div>
          </div>

          <VoiceGuidanceButton
            compact
            textTe="గుర్తుంచుకోండి. డబ్బు పంపడానికి మాత్రమే యూపీఐ పిన్ అవసరం, డబ్బు స్వీకరించడానికి కాదు. డబ్బు పొందడానికి క్యూఆర్ కోడ్ స్కాన్ చేయవద్దు లేదా కలెక్ట్ రిక్వెస్ట్ యాక్సెప్ట్ చేయవద్దు."
            textEn="Remember: UPI PIN is required only to authorize outgoing payments, never to receive money. Never scan a QR code or accept a collect request to get paid."
            labelTe="నియమం వినండి"
            labelEn="Listen"
          />
        </div>

        {/* Mode Selector */}
        <div className="flex flex-wrap gap-2 pt-2">
          {modes.map((m) => {
            const done = progress.completedUpiModes.includes(m.id);
            return (
              <Button
                key={m.id}
                type="button"
                variant={mode === m.id ? "default" : "outline"}
                onClick={() => switchMode(m.id)}
                className="relative"
              >
                {m.icon}
                <span>{t(m.labelTe, m.labelEn)}</span>
                {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Simulated Phone + Explanation & Transaction Log */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Simulated Smartphone */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[360px] rounded-[2.4rem] border-[8px] border-[#0F172A] bg-white shadow-xl overflow-hidden">
            {/* Phone Status Bar */}
            <div className="bg-[#0F172A] text-white px-5 py-2.5 flex items-center justify-between text-xs">
              <span className="font-semibold">DemoPay UPI</span>
              <span className="rounded-full bg-amber-400/20 text-amber-300 px-2 py-0.5 text-[10px] font-bold">
                SIMULATION
              </span>
            </div>

            {/* Balance Header */}
            <div className="bg-[#1B4332] text-white p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-[#CBE0D0]">
                  {t("డెమో బ్యాంక్ బ్యాలెన్స్", "Demo Bank Balance")}
                </p>
                <p className="text-2xl font-extrabold">₹{demoBalance.toLocaleString("en-IN")}</p>
              </div>
              <Badge variant="accent">{t("నమూనా ఖాతా", "Demo A/c")}</Badge>
            </div>

            {/* Interactive Phone Screen */}
            <div className="p-5 space-y-4 min-h-[370px] bg-[#FAF8F4]">
              {mode === "send" && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-white p-3.5 border border-[#E5DFD3]">
                    <p className="text-xs text-slate-500">{t("చెల్లింపుదారు", "Paying To")}</p>
                    <p className="font-bold text-[#0F172A]">Raju Kirana Store (demo@upi)</p>
                    <label className="block text-xs text-slate-500 mt-2">
                      {t("మొత్తం (₹)", "Amount (₹)")}
                    </label>
                    <input
                      type="number"
                      min={10}
                      max={5000}
                      value={sendAmount}
                      onChange={(e) => setSendAmount(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t("4 అంకెల డెమో UPI PIN ఎంటర్ చేయండి", "Enter 4-digit Demo UPI PIN")}
                    </label>
                    <input
                      type="password"
                      maxLength={4}
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
                      placeholder="••••"
                      className="w-full rounded-xl border-2 border-[#1B4332]/30 bg-white px-4 py-2.5 text-center text-xl tracking-[0.6em] font-bold"
                    />
                  </div>
                  <Button type="button" className="w-full" onClick={handleSendMoney}>
                    {t(`₹${sendAmount || 0} పంపండి (Pay Now)`, `Pay ₹${sendAmount || 0} Now`)}
                  </Button>
                </div>
              )}

              {mode === "receive" && (
                <div className="space-y-4 text-center pt-2">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <ArrowDownLeft className="h-7 w-7" />
                  </div>
                  <h3 className="font-bold text-base text-[#0F172A]">
                    {t("రమేష్ మీకు ₹1,500 పంపుతున్నారు", "Ramesh is sending you ₹1,500")}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {t(
                      "డబ్బు పొందడానికి మీరు ఏ PIN నొక్కాల్సిన అవసరం లేదు. కేవలం స్వీకరించే బటన్ నొక్కి చూసుకోండి.",
                      "Notice there is NO PIN keypad here! Incoming money enters automatically."
                    )}
                  </p>
                  <Button type="button" className="w-full" onClick={handleReceiveMoney}>
                    {t("₹1,500 స్వీకరించు (PIN అవసరం లేదు)", "Simulate Receiving ₹1,500 (No PIN)")}
                  </Button>
                </div>
              )}

              {mode === "qr" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={qrSubMode === "safe_shop" ? "default" : "outline"}
                      onClick={() => {
                        setQrSubMode("safe_shop");
                        setFeedback(null);
                      }}
                    >
                      {t("షాప్ చెల్లింపు QR", "Shop Pay QR")}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={qrSubMode === "scam_prize" ? "danger" : "outline"}
                      onClick={() => {
                        setQrSubMode("scam_prize");
                        setFeedback(null);
                      }}
                    >
                      {t("నకిలీ 'డబ్బు వస్తుంది' QR", "Scam 'Receive' QR")}
                    </Button>
                  </div>

                  <div
                    className={`rounded-xl border-2 p-3.5 text-center space-y-2 ${
                      qrSubMode === "safe_shop"
                        ? "border-emerald-200 bg-white"
                        : "border-red-300 bg-red-50"
                    }`}
                  >
                    <QrCode className="h-14 w-14 mx-auto text-[#0F172A]" />
                    <p className="text-xs font-bold">
                      {qrSubMode === "safe_shop"
                        ? t("మెడికల్ షాప్‌కు ₹250 చెల్లించండి", "Pay ₹250 to Village Medicals")
                        : t(
                            "మోసగాడు: '₹2,000 బహుమతి పొందడానికి స్కాన్ చేసి PIN కొట్టండి'",
                            "Scammer: 'Scan & Enter PIN to RECEIVE ₹2,000 Prize'"
                          )}
                    </p>
                  </div>

                  <input
                    type="password"
                    maxLength={4}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
                    placeholder={t("డెమో PIN (4 అంకెలు)", "Demo PIN (4 digits)")}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-center text-lg tracking-[0.5em] placeholder:tracking-normal placeholder:text-sm font-bold"
                  />

                  <Button
                    type="button"
                    variant={qrSubMode === "safe_shop" ? "default" : "danger"}
                    className="w-full"
                    onClick={handleQrAction}
                  >
                    {qrSubMode === "safe_shop"
                      ? t("₹250 చెల్లించండి", "Pay ₹250 via QR")
                      : t("PIN ఎంటర్ చేస్తే ఏమవుతుందో చూడండి", "Test Entering PIN (See Trap)")}
                  </Button>
                </div>
              )}

              {mode === "collect" && (
                <div className="space-y-3">
                  <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Badge variant="danger">{t("కలెక్ట్ రిక్వెస్ట్", "COLLECT REQUEST")}</Badge>
                      <span className="text-xs font-bold text-slate-600">₹5,000</span>
                    </div>
                    <p className="text-xs font-bold text-[#0F172A]">
                      {t("పంపినవారు: OLX_Buyer_99", "From: OLX_Buyer_99")}
                    </p>
                    <p className="text-xs text-slate-700">
                      {t(
                        "మోసగాడి ఫోన్ మాట: 'మీకు ₹5,000 వస్తాయి, Pay నొక్కి PIN కొట్టండి!'",
                        "Caller claims: 'Tap Pay & enter PIN to receive ₹5,000!'"
                      )}
                    </p>
                  </div>

                  <input
                    type="password"
                    maxLength={4}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
                    placeholder={t("PIN (Pay పరీక్షకు మాత్రమే)", "PIN (only if testing Pay)")}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-center text-sm tracking-[0.4em] placeholder:tracking-normal font-bold"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant="default"
                      onClick={() => handleCollectResponse("decline")}
                    >
                      {t("తిరస్కరించు (Decline)", "Decline (Safe)")}
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      onClick={() => handleCollectResponse("pay")}
                    >
                      {t("Pay ₹5,000", "Pay ₹5,000")}
                    </Button>
                  </div>
                </div>
              )}

              {mode === "pin" && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-white border border-[#E5DFD3] p-4 space-y-2">
                    <p className="text-xs font-bold uppercase text-[#EA580C]">
                      {t("UPI PIN నియమం పరీక్ష", "UPI PIN Keypad Lesson")}
                    </p>
                    <p className="text-sm font-bold text-[#0F172A]">
                      {t(
                        "UPI PIN స్క్రీన్ కనిపించింది అంటే కచ్చితంగా మీ ఖాతా నుండి డబ్బు బయటకు వెళ్తోందని అర్థం!",
                        "Whenever the UPI PIN screen opens, money is ALWAYS leaving your account!"
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, "C", 0, "✓"].map((k) => (
                      <button
                        key={String(k)}
                        type="button"
                        onClick={() => {
                          if (k === "C") setPinInput("");
                          else if (k === "✓") {
                            setFeedback({
                              type: "info",
                              te: "గుర్తుంచుకోండి: డబ్బు పంపడానికి మాత్రమే UPI PIN అవసరం, డబ్బు రావడానికి కాదు!",
                              en: "Verified: UPI PIN is required ONLY to authorize payments, NEVER to receive money.",
                            });
                            markUpiModeCompleted("pin", "UPI PIN నియమం", "Enter UPI PIN");
                          } else if (pinInput.length < 4) {
                            setPinInput((p) => p + String(k));
                          }
                        }}
                        className="rounded-xl border border-slate-200 bg-white py-2.5 text-base font-bold text-[#0F172A] hover:bg-[#EFECE4] cursor-pointer"
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                  <p className="text-center text-sm font-bold tracking-[0.5em] text-[#1B4332]">
                    {pinInput.replace(/./g, "●") || "----"}
                  </p>
                </div>
              )}

              {/* Live Phone Feedback */}
              {feedback && (
                <div
                  className={`rounded-xl p-3 text-xs font-semibold border ${
                    feedback.type === "success"
                      ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                      : feedback.type === "danger"
                      ? "bg-red-50 border-red-300 text-red-900"
                      : "bg-amber-50 border-amber-300 text-amber-900"
                  }`}
                >
                  {t(feedback.te, feedback.en)}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Educational Breakdown + Sample Transaction Log */}
        <div className="lg:col-span-7 space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-xl font-extrabold text-[#1B4332]">
                {t("ఎలాంటి సమయంలో ఏం చేయాలి?", "Key Takeaways for Every UPI Action")}
              </h2>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-emerald-900 text-sm">
                    <ShieldCheck className="h-4 w-4" />
                    <span>{t("సురక్షితమైనవి (Safe)", "Always Safe")}</span>
                  </div>
                  <ul className="text-xs text-slate-700 space-y-1.5 pt-1">
                    <li>• {t("డబ్బు పొందడానికి PIN అవసరం లేదు.", "Receiving money requires ZERO PIN entry.")}</li>
                    <li>• {t("నిజమైన షాపులో వస్తువు కొన్నప్పుడే QR స్కాన్ చేయండి.", "Scan QR codes only when paying for goods/services.")}</li>
                    <li>• {t("తెలియని కలెక్ట్ రిక్వెస్ట్‌లను Decline చేయండి.", "Decline unexpected UPI collect requests.")}</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-red-200 bg-red-50/60 p-4 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-red-900 text-sm">
                    <ShieldAlert className="h-4 w-4" />
                    <span>{t("మోసపూరిత ఉచ్చులు (Danger)", "Scam Traps to Avoid")}</span>
                  </div>
                  <ul className="text-xs text-slate-700 space-y-1.5 pt-1">
                    <li>• {t("'క్యాష్‌బ్యాక్/లాటరీ కోసం QR స్కాన్ చెయ్' అంటే మోసం.", "'Scan QR to receive prize/refund' is always a scam.")}</li>
                    <li>• {t("ఫోన్‌లో 'Pay నొక్కి PIN కొట్టు డబ్బు వస్తుంది' అంటే మోసం.", "'Tap Pay & enter PIN to receive money' is a scam.")}</li>
                    <li>• {t("అపరిచితులతో UPI PIN లేదా OTP పంచుకోవద్దు.", "Never share UPI PIN or OTP with anyone.")}</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Simulated Transaction Log */}
          <Card>
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#0F172A]">
                  {t("డెమో లావాదేవీల లాగ్ (Sample Transactions)", "Simulated Transaction History")}
                </h3>
                <Badge variant="outline">{t("శిక్షణ డేటా", "Training Only")}</Badge>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {txHistory.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-4 py-2.5 text-sm"
                  >
                    <span className="font-medium text-slate-800">{t(tx.titleTe, tx.titleEn)}</span>
                    <span
                      className={`font-extrabold ${
                        tx.type === "credit"
                          ? "text-emerald-700"
                          : tx.type === "blocked"
                          ? "text-[#1B4332]"
                          : "text-red-600"
                      }`}
                    >
                      {tx.type === "credit" ? "+" : tx.type === "blocked" ? "BLOCKED " : "-"}₹
                      {tx.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
