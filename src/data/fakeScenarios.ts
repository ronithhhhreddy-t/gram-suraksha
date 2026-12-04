import type { FakeScenario } from "@/types";

export const FAKE_SCENARIOS: FakeScenario[] = [
  {
    id: "fake-1",
    channel: "WhatsApp",
    senderLabel: "+91-70842-XXXXX (Prize Desk)",
    messageTe:
      "అభినందనలు! మీరు ₹25,00,000 గెలుచుకున్నారు. మీ బహుమతి పొందడానికి ₹999 ప్రాసెసింగ్ ఫీజు చెల్లించండి.",
    messageEn:
      "Congratulations! You won ₹25,00,000. Pay ₹999 processing fee to receive your prize.",
    isGenuine: false,
    explanationTe:
      "ఇది 100% నకిలీ లాటరీ మోసం! మీరు పాల్గొనని పోటీలో ఎప్పుడూ బహుమతి రాదు. నిజమైన బహుమతుల కోసం ముందుగా ప్రాసెసింగ్ ఫీజు వసూలు చేయరు.",
    explanationEn:
      "This is a classic lottery scam. You never win a prize in a contest you didn't enter, and genuine prizes never ask for an upfront processing fee.",
    redFlagsTe: ["పాల్గొనని లాటరీ గెలుపు", "₹999 ముందస్తు ఫీజు డిమాండ్", "వ్యక్తిగత వాట్సాప్ నంబర్"],
    redFlagsEn: ["Unentered lottery win", "Demands ₹999 upfront fee", "Unknown personal WhatsApp number"],
  },
  {
    id: "fake-2",
    channel: "SMS",
    senderLabel: "VM-POWR99",
    messageTe:
      "ప్రియమైన కస్టమర్, మీ విద్యుత్ బిల్లు అప్‌డేట్ కాలేదు కాబట్టి ఈరోజు రాత్రి 9 గంటలకు కరెంటు కట్ చేయబడుతుంది. వెంటనే మా అధికారి 89102XXXXX కు కాల్ చేయండి.",
    messageEn:
      "Dear Consumer, your electricity power will be disconnected tonight at 9 PM because your previous month bill was not updated. Immediately call our officer on 89102XXXXX.",
    isGenuine: false,
    explanationTe:
      "ఇది నకిలీ విద్యుత్ బిల్లు మోసం. ప్రభుత్వ విద్యుత్ సంస్థలు వ్యక్తిగత మొబైల్ నంబర్‌కు కాల్ చేయమని SMS పంపవు మరియు AnyDesk ఇన్‌స్టాల్ చేయమనవు.",
    explanationEn:
      "This is a fake electricity disconnection scam. Utility boards never ask consumers to call random 10-digit personal mobile numbers.",
    redFlagsTe: ["రాత్రి 9 గంటలకు కట్ అవుతుందని భయపెట్టడం", "వ్యక్తిగత మొబైల్ నంబర్ ఇవ్వడం"],
    redFlagsEn: ["Urgent disconnection panic", "Lists a personal 10-digit mobile number"],
  },
  {
    id: "fake-3",
    channel: "Bank Alert",
    senderLabel: "AD-SBIBNK (Official Format Demo)",
    messageTe:
      "మీ ఖాతా XX4821 నుండి ₹1,200 UPI ద్వారా చెల్లించబడింది. ఇది మీరు చేయకపోతే మీ బ్యాంక్ అధికారిక యాప్ లేదా బ్రాంచ్‌లో వెంటనే రిపోర్ట్ చేయండి. (ఎలాంటి లింక్ లేదు)",
    messageEn:
      "INR 1,200.00 debited from A/c XX4821 via UPI. If not done by you, contact your nearest bank branch or call official helpline printed on your card.",
    isGenuine: true,
    explanationTe:
      "ఇది నిజమైన అలర్ట్ నమూనా! ఇందులో ఎలాంటి అనుమానాస్పద లింక్ లేదు, OTP అడగలేదు మరియు వ్యక్తిగత నంబర్‌కు కాల్ చేయమని చెప్పలేదు.",
    explanationEn:
      "This is a genuine-style bank alert. Notice it contains NO suspicious links, asks for NO OTP/PIN, and asks you to contact official bank channels.",
    redFlagsTe: ["ఎలాంటి అనుమానాస్పద లింక్ లేదు", "OTP లేదా డబ్బు అడగలేదు"],
    redFlagsEn: ["No clickable phishing link", "No request for OTP or personal info"],
  },
  {
    id: "fake-4",
    channel: "Job Offer",
    senderLabel: "HR_Priya_Tasks",
    messageTe:
      "ఇంటి వద్ద నుండే రోజుకు 30 నిమిషాలు యూట్యూబ్ వీడియోలు లైక్ చేసి ₹3,000 సంపాదించండి! వెంటనే టెలిగ్రామ్ లింక్‌లో చేరండి. మొదటి టాస్క్ కోసం ₹1,000 డిపాజిట్ చేయండి.",
    messageEn:
      "Work From Home: Earn ₹3,000 daily just by liking YouTube videos! Join our Telegram channel and deposit ₹1,000 for the starter VIP task.",
    isGenuine: false,
    explanationTe:
      "ఇది నకిలీ పార్ట్-టైమ్ ఉద్యోగ మోసం. కేవలం వీడియోలు లైక్ చేస్తే వేల రూపాయలు ఎవరూ ఇవ్వరు. ఉద్యోగం కోసం డబ్బు డిపాజిట్ చేయమనడం స్పష్టమైన మోసం.",
    explanationEn:
      "Fake WFH task scam. No real company pays thousands just to like videos, and legitimate jobs never require you to deposit money.",
    redFlagsTe: ["తక్కువ శ్రమతో అధిక ఆదాయం", "₹1,000 డిపాజిట్ చేయమనడం", "టెలిగ్రామ్ గ్రూప్ లింక్"],
    redFlagsEn: ["Unrealistic pay for liking videos", "Asks for ₹1,000 deposit", "Pushes to Telegram"],
  },
  {
    id: "fake-5",
    channel: "SMS",
    senderLabel: "VK-KYCUPD",
    messageTe:
      "మీ బ్యాంక్ PAN KYC గడువు ముగిసింది. 2 గంటల్లో మీ ఖాతా బ్లాక్ అవుతుంది. ఇప్పుడే లింక్ క్లిక్ చేసి వివరాలు ఇవ్వండి: http://kyc-update-fast.xyz",
    messageEn:
      "Your Bank PAN KYC has expired. Account will be blocked in 2 hours. Update immediately here: http://kyc-update-fast.xyz",
    isGenuine: false,
    explanationTe:
      "ఇది ఫిషింగ్ మోసం! వెబ్‌సైట్ పేరు '.xyz' తో ఉంది (బ్యాంక్ అధికారిక సైట్ కాదు). బ్యాంకులు ఎప్పుడూ ఇలాంటి లింక్‌ల ద్వారా KYC అప్‌డేట్ చేయించవు.",
    explanationEn:
      "This is a phishing scam. The URL ends in '.xyz' instead of an official bank domain, and banks never threaten a 2-hour block via SMS links.",
    redFlagsTe: ["నకిలీ '.xyz' వెబ్‌సైట్ లింక్", "2 గంటల్లో బ్లాక్ అని భయపెట్టడం"],
    redFlagsEn: ["Suspicious '.xyz' domain", "Threatens 2-hour account block"],
  },
  {
    id: "fake-6",
    channel: "WhatsApp",
    senderLabel: "OLX Buyer (+91-91234-XXXXX)",
    messageTe:
      "మీ పాత ఫోన్ కొంటున్నాను. అడ్వాన్స్ ₹2,000 పంపుతున్నాను. నేను పంపిన QR కోడ్ స్కాన్ చేసి మీ UPI PIN ఎంటర్ చేస్తే డబ్బు మీ ఖాతాలో జమ అవుతుంది.",
    messageEn:
      "I am buying your phone. Sending ₹2,000 advance. Scan the QR code I sent and enter your UPI PIN so the money enters your bank account.",
    isGenuine: false,
    explanationTe:
      "ఇది QR కోడ్ మోసం! డబ్బు పొందడానికి ఎప్పుడూ QR కోడ్ స్కాన్ చేయకూడదు, UPI PIN అసలు కొట్టకూడదు. PIN కొడితే మీ డబ్బే పోతుంది.",
    explanationEn:
      "QR code scam! You NEVER scan a QR code or enter your UPI PIN to receive money. Doing so sends money out of your account.",
    redFlagsTe: ["డబ్బు రావడానికి QR స్కాన్ చేయమనడం", "UPI PIN ఎంటర్ చేయమని అడగడం"],
    redFlagsEn: ["Asks to scan QR to receive money", "Asks for UPI PIN to receive funds"],
  },
  {
    id: "fake-7",
    channel: "Government",
    senderLabel: "AP-GOVT / Citizen Portal Demo",
    messageTe:
      "మీ గ్రామ సచివాలయం ద్వారా నమోదు చేసుకున్న సేవా అభ్యర్థన నంబర్ #GS4028 ఆమోదించబడింది. మరిన్ని వివరాలకు సమీప గ్రామ సచివాలయాన్ని సంప్రదించండి. (డబ్బు లేదా OTP అడగబడదు)",
    messageEn:
      "Your service request #GS4028 submitted at Grama Sachivalayam is approved. For status details, please visit your nearest Grama Sachivalayam office. (No fee/OTP requested)",
    isGenuine: true,
    explanationTe:
      "ఇది సురక్షితమైన అధికారిక సమాచార నమూనా. ఇందులో ఎలాంటి చెల్లింపు లింక్ లేదు, OTP అడగలేదు మరియు గ్రామ సచివాలయాన్ని సంప్రదించమని మాత్రమే సూచించింది.",
    explanationEn:
      "This is a safe, genuine-style public notice. It directs you to your physical Grama Sachivalayam office with zero links, zero fees, and zero OTP requests.",
    redFlagsTe: ["అనుమానాస్పద లింక్ లేదా రుసుము లేదు", "గ్రామ సచివాలయంలో సంప్రదించమని సూచన"],
    redFlagsEn: ["No external payment links", "Directs to official local office"],
  },
  {
    id: "fake-8",
    channel: "WhatsApp",
    senderLabel: "Unknown Video Call (Police DP)",
    messageTe:
      "నేను ముంబై సైబర్ క్రైమ్ పోలీసు అధికారిని. మీ ఆధార్‌పై అక్రమ పార్శిల్ దొరికింది. మీరు డిజిటల్ అరెస్ట్‌లో ఉన్నారు. కేసు మూసివేయాలంటే ₹50,000 RBI ఖాతాకు పంపండి.",
    messageEn:
      "I am a Mumbai Cyber Police officer. Illegal parcel found on your Aadhaar. You are under Digital Arrest. Transfer ₹50,000 to RBI verification account immediately.",
    isGenuine: false,
    explanationTe:
      "ఇది నకిలీ 'డిజిటల్ అరెస్ట్' మోసం! భారత చట్టంలో డిజిటల్ అరెస్ట్ అనేదే లేదు. నిజమైన పోలీసులు ఎప్పుడూ వీడియో కాల్‌లో డబ్బు పంపమని అడగరు.",
    explanationEn:
      "Fake Digital Arrest scam! There is no 'digital arrest' in Indian law, and real police never demand money via video calls.",
    redFlagsTe: ["'డిజిటల్ అరెస్ట్' బెదిరింపు", "కేసు కోసం డబ్బు పంపమనడం"],
    redFlagsEn: ["'Digital Arrest' threat", "Demands money transfer to clear case"],
  },
  {
    id: "fake-9",
    channel: "SMS",
    senderLabel: "FREE-5G-OFFER",
    messageTe:
      "ప్రభుత్వ ఉచిత విద్యార్థి రీఛార్జ్ పథకం! 3 నెలల ఉచిత 5G డేటా కోసం ఇప్పుడే ఈ లింక్ ఓపెన్ చేసి 10 మంది వాట్సాప్ గ్రూపులకు పంపండి: http://free-recharge-win.in",
    messageEn:
      "Free Student 5G Recharge Scheme! Click this link and share to 10 WhatsApp groups to activate 3 months free data: http://free-recharge-win.in",
    isGenuine: false,
    explanationTe:
      "ఇది నకిలీ ఉచిత రీఛార్జ్ మోసం! ఫ్రీ రీఛార్జ్ పేరుతో లింక్‌లు పంపి వ్యక్తిగత డేటా లేదా యాడ్స్ ద్వారా మోసం చేస్తారు.",
    explanationEn:
      "Fake free-recharge chain scam. Official telecom providers never give free recharges for forwarding WhatsApp spam links.",
    redFlagsTe: ["10 గ్రూపులకు షేర్ చేయమనడం", "అనధికారిక వెబ్‌సైట్ లింక్"],
    redFlagsEn: ["Forces forwarding to 10 groups", "Unofficial phishing URL"],
  },
  {
    id: "fake-10",
    channel: "Bank Alert",
    senderLabel: "NPCI / UPI Education Tip",
    messageTe:
      "భద్రతా సూచన: మీ బ్యాంకు ఖాతా నుండి డబ్బు పంపడానికి మాత్రమే UPI PIN అవసరం. డబ్బు స్వీకరించడానికి PIN ఎప్పుడూ ఎంటర్ చేయకండి.",
    messageEn:
      "Safety Advisory: Your UPI PIN is required ONLY to authorize outgoing payments. Never enter your UPI PIN to receive money.",
    isGenuine: true,
    explanationTe:
      "ఇది సరైన మరియు సురక్షితమైన అవగాహన సందేశం. ఇది ఎటువంటి లింక్‌పై క్లిక్ చేయమని లేదా వ్యక్తిగత వివరాలు ఇవ్వమని అడగడం లేదు.",
    explanationEn:
      "This is a genuine safety advisory message. It reinforces the core UPI rule without requesting any action, click, or credentials.",
    redFlagsTe: ["సరైన UPI భద్రతా నియమం", "ఎలాంటి వివరాలు అడగలేదు"],
    redFlagsEn: ["Accurate UPI safety rule", "No credentials or clicks requested"],
  },
  {
    id: "fake-11",
    channel: "WhatsApp",
    senderLabel: "InstantLoan-APK",
    messageTe:
      "ఆధార్ ఉంటే చాలు 5 నిమిషాల్లో ₹1,00,000 లోన్! Play Store లో లేదు కానీ ఈ APK ఫైల్ డౌన్‌లోడ్ చేసి Contacts పర్మిషన్ ఇవ్వండి.",
    messageEn:
      "₹1,00,000 Instant Loan in 5 mins with Aadhaar only! Download this APK file directly (not on Play Store) and allow Contacts access.",
    isGenuine: false,
    explanationTe:
      "ఇది ప్రమాదకరమైన నకిలీ లోన్ యాప్ మోసం! Play Store వెలుపల నుండి APK ఫైల్ ఇన్‌స్టాల్ చేస్తే మీ కాంటాక్ట్స్, ఫోటోలు దొంగిలించి బ్లాక్‌మెయిల్ చేస్తారు.",
    explanationEn:
      "Dangerous fake loan app scam! Installing APKs outside official stores and granting Contacts permission leads to extortion and data theft.",
    redFlagsTe: ["APK ఫైల్ డౌన్‌లోడ్ చేయమనడం", "Contacts పర్మిషన్ అడగడం"],
    redFlagsEn: ["Sideloaded APK file", "Demands Contacts access"],
  },
  {
    id: "fake-12",
    channel: "Job Offer",
    senderLabel: "Fake Airport / Railway Jobs",
    messageTe:
      "ఎలాంటి పరీక్ష లేకుండా విశాఖపట్నం రైల్వేలో ఉద్యోగం! జాయినింగ్ లెటర్ కోసం నేడే ₹4,500 యూనిఫాం & ఫైల్ ఛార్జీ UPI చేయండి.",
    messageEn:
      "Direct Railway Job in Visakhapatnam with NO exam! Pay ₹4,500 uniform & file verification charge today via UPI to get your joining letter.",
    isGenuine: false,
    explanationTe:
      "ఇది నకిలీ ప్రభుత్వ ఉద్యోగ మోసం. రైల్వే లేదా ప్రభుత్వ ఉద్యోగాలకు అధికారిక నోటిఫికేషన్ మరియు పరీక్ష ఉంటుంది; WhatsApp లో డబ్బు కడితే ఉద్యోగం రాదు.",
    explanationEn:
      "Fake government job scam. Official Railway/Government recruitments never issue joining letters in exchange for UPI transfers.",
    redFlagsTe: ["పరీక్ష లేకుండా ప్రభుత్వ ఉద్యోగం అని చెప్పడం", "UPI ద్వారా ₹4,500 అడగడం"],
    redFlagsEn: ["Promises govt job without exam", "Demands ₹4,500 via UPI"],
  },
];
