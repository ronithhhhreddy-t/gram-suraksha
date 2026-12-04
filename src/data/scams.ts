import type { ScamModule } from "@/types";

export const SCAM_MODULES: ScamModule[] = [
  {
    id: "scam-1",
    slug: "fake-bank-kyc-calls",
    number: 1,
    category: "financial",
    riskLevel: "critical",
    iconName: "PhoneOff",
    title: {
      te: "నకిలీ బ్యాంక్ & KYC కాల్స్",
      en: "Fake Bank and KYC Calls",
    },
    shortDesc: {
      te: "మీ బ్యాంక్ ఖాతా బ్లాక్ అవుతుందని భయపెట్టి వివరాలను దొంగిలించే కాల్స్.",
      en: "Fraudsters pretending to be bank officials threatening account suspension over KYC.",
    },
    whatIsIt: {
      te: "మోసగాళ్లు బ్యాంక్ మేనేజర్ లేదా కస్టమర్ కేర్ అధికారులమని చెప్పుకుంటూ ఫోన్ చేస్తారు. మీ KYC అప్‌డేట్ కాకపోతే మీ బ్యాంక్ ఖాతా లేదా ATM కార్డు బ్లాక్ అవుతుందని భయపెట్టి కార్డు వివరాలు, CVV, OTP అడుగుతారు.",
      en: "Scammers call pretending to be bank representatives and warn that your bank account, SIM, or ATM card will be blocked immediately unless you update your KYC over the phone.",
    },
    howItWorks: [
      {
        te: "అపరిచిత నంబర్ నుండి 'మీ బ్యాంక్ ఖాతా బ్లాక్ అవుతుంది' అని కాల్ లేదా SMS వస్తుంది.",
        en: "You receive a call or SMS from an unknown number claiming your account will be frozen.",
      },
      {
        te: "KYC పూర్తి చేయడానికి ఆధార్, ATM కార్డు నంబర్, CVV లేదా OTP చెప్పమని అడుగుతారు.",
        en: "They ask for your debit card number, expiry date, CVV, PIN, or an OTP.",
      },
      {
        te: "కొన్నిసార్లు లింక్ పంపి నకిలీ బ్యాంక్ ఫామ్‌లో వివరాలు నమోదు చేయమంటారు.",
        en: "Sometimes they send a link to a fake banking page to steal your login details.",
      },
      {
        te: "మీరు OTP చెప్పగానే మీ ఖాతాలోని డబ్బు మొత్తం మాయమవుతుంది.",
        en: "As soon as you share the OTP or details, money is transferred out of your account.",
      },
    ],
    realisticExample: {
      sender: { te: "అపరిచిత కాలర్ (+91-98XXX-XXXXX)", en: "Unknown Caller (+91-98XXX-XXXXX)" },
      channel: { te: "ఫోన్ కాల్", en: "Phone Call" },
      message: {
        te: "\"నమస్తే అండి, మేము SBI ప్రధాన కార్యాలయం నుండి మాట్లాడుతున్నాము. మీ KYC గడువు ఈరోజే ముగుస్తుంది. ఖాతా బ్లాక్ కాకుండా ఉండాలంటే ఇప్పుడే మీ ఫోన్‌కు వచ్చిన 6 అంకెల OTP చెప్పండి.\"",
        en: "\"Hello, calling from SBI Head Office. Your KYC expires today. To prevent account freeze within 30 minutes, read out the 6-digit OTP sent to your mobile.\"",
      },
    },
    warningSigns: [
      { te: "వెంటనే ఖాతా బ్లాక్ అవుతుందని భయపెట్టడం, ఆత్రుత పెట్టడం.", en: "Creating panic and urgency ('account will close in 30 minutes')." },
      { te: "సాధారణ 10 అంకెల మొబైల్ నంబర్ నుండి బ్యాంక్ పేరుతో కాల్ రావడం.", en: "Calls from ordinary personal mobile numbers claiming to be bank headquarters." },
      { te: "ఫోన్‌లో OTP, ATM PIN లేదా CVV అడగడం.", en: "Asking for OTP, ATM PIN, CVV, or net banking password." },
    ],
    howToProtect: [
      { te: "బ్యాంక్ ఎప్పుడూ ఫోన్‌లో KYC పూర్తి చేయదు లేదా OTP అడగదు.", en: "Banks never complete KYC over phone calls or ask for OTP/PIN." },
      { te: "అనుమానం ఉంటే వెంటనే కాల్ కట్ చేసి మీ దగ్గరలోని బ్యాంక్ బ్రాంచ్‌కు వెళ్లండి.", en: "Hang up immediately and visit your local bank branch or call the number on your passbook." },
      { te: "SMS లో వచ్చిన వ్యక్తిగత లింక్‌ల ద్వారా KYC అప్‌డేట్ చేయకండి.", en: "Never update KYC through links sent in random text messages." },
    ],
    ifAffected: [
      { te: "వెంటనే 1930 సైబర్ క్రైమ్ నంబర్‌కు కాల్ చేయండి.", en: "Call 1930 National Cyber Crime Helpline immediately." },
      { te: "మీ బ్యాంక్ బ్రాంచ్ లేదా అధికారిక కస్టమర్ కేర్‌కు కాల్ చేసి ఖాతా/కార్డు బ్లాక్ చేయించండి.", en: "Contact your bank immediately to freeze your card or account." },
      { te: "cybercrime.gov.in పోర్టల్‌లో పూర్తి వివరాలతో ఫిర్యాదు నమోదు చేయండి.", en: "File a complaint on cybercrime.gov.in with call number and transaction details." },
    ],
  },
  {
    id: "scam-2",
    slug: "otp-fraud",
    number: 2,
    category: "financial",
    riskLevel: "critical",
    iconName: "KeyRound",
    title: {
      te: "OTP మోసాలు",
      en: "OTP Fraud",
    },
    shortDesc: {
      te: "బహుమతి, పెన్షన్ లేదా పొరపాటున వచ్చిన కోడ్ పేరుతో OTP అడిగే మోసం.",
      en: "Tricking victims into revealing One-Time Passwords under false pretexts.",
    },
    whatIsIt: {
      te: "OTP (One-Time Password) అనేది మీ బ్యాంక్ ఖాతా లేదా వాట్సాప్ తాళం చెవి లాంటిది. మోసగాళ్లు 'పొరపాటున మీ నంబర్‌కు నా కోడ్ వచ్చింది' అని లేదా 'ప్రభుత్వ పథకం డబ్బు వస్తుంది' అని చెప్పి మీ ఫోన్‌కు వచ్చిన OTP ని తెలుసుకుంటారు.",
      en: "An OTP is a secret key protecting your bank account and digital accounts. Fraudsters invent excuses like 'I sent my code to your number by mistake' or 'Verify OTP to get scheme money' to steal it.",
    },
    howItWorks: [
      { te: "మోసగాడు మీ ఫోన్ నంబర్ ఉపయోగించి బ్యాంక్ లాగిన్ లేదా కొనుగోలు ప్రారంభిస్తాడు.", en: "The scammer initiates a transaction or login using your phone number or account." },
      { te: "మీ మొబైల్‌కు SMS ద్వారా OTP వస్తుంది.", en: "Your bank sends a secret OTP to your phone." },
      { te: "వెంటనే కాల్ చేసి పొరపాటున వచ్చిందని లేదా సహాయం కోసం ఆ కోడ్ చెప్పమని అడుగుతాడు.", en: "The scammer calls and sweet-talks you into reading the code aloud." },
      { te: "మీరు OTP చెప్పగానే లావాదేవీ పూర్తయి డబ్బు కట్ అవుతుంది.", en: "Once you share the OTP, the payment or account takeover succeeds." },
    ],
    realisticExample: {
      sender: { te: "కొత్త నంబర్ (ఫోన్ కాల్)", en: "Unknown Caller" },
      channel: { te: "వాయిస్ కాల్", en: "Voice Call" },
      message: {
        te: "\"అన్నా, నా తమ్ముడికి రీఛార్జ్ చేస్తుంటే పొరపాటున నీ నంబర్ కొట్టాను. నీ ఫోన్‌కు ఒక 4 అంకెల నంబర్ వచ్చి ఉంటుంది, దయచేసి చెప్పవా?\"",
        en: "\"Brother, I typed your phone number by mistake while recharging. Can you please tell me the 4-digit code that just came to your SMS?\"",
      },
    },
    warningSigns: [
      { te: "తెలియని వ్యక్తి మీ ఫోన్‌కు వచ్చిన కోడ్ లేదా SMS చదవమని అడగడం.", en: "Anyone asking you to read back an SMS verification code." },
      { te: "SMS లో 'Do not share this OTP with anyone' అని రాసి ఉండటం.", en: "The SMS itself states 'Do not share this OTP with anyone'." },
      { te: "మీరు ఏ పని చేయకపోయినా మీ ఫోన్‌కు OTP రావడం.", en: "Receiving unexpected OTPs when you didn't request any service." },
    ],
    howToProtect: [
      { te: "OTP అనేది డబ్బు లాకర్ తాళం లాంటిది — కుటుంబం కాని వారికి, ఫోన్ చేసిన వారికి ఎవరికీ చెప్పకండి.", en: "Treat every OTP like your house key—never share it with callers or strangers." },
      { te: "వచ్చిన OTP మెసేజ్ ఏ బ్యాంక్ లేదా యాప్ నుండి వచ్చిందో పూర్తిగా చదవండి.", en: "Read the entire SMS to see what action the OTP is authorizing." },
    ],
    ifAffected: [
      { te: "వెంటనే 1930కు కాల్ చేసి మోసం గురించి తెలియజేయండి.", en: "Call 1930 immediately to report the unauthorized transaction." },
      { te: "బ్యాంక్ యాప్ లేదా SMS పిన్ మార్చుకోండి, బ్యాంక్‌కు సమాచారం ఇవ్వండి.", en: "Alert your bank right away and change your banking PIN/passwords." },
    ],
  },
  {
    id: "scam-3",
    slug: "upi-collect-request-scams",
    number: 3,
    category: "upi",
    riskLevel: "critical",
    iconName: "ArrowDownUp",
    title: {
      te: "UPI కలెక్ట్ రిక్వెస్ట్ మోసాలు",
      en: "UPI Collect Request Scams",
    },
    shortDesc: {
      te: "డబ్బు పంపుతున్నామని చెప్పి, మీకు డబ్బు 'Pay' చేసే రిక్వెస్ట్ పంపే మోసం.",
      en: "Sending a payment request disguised as incoming money so you enter your UPI PIN.",
    },
    whatIsIt: {
      te: "OLX లేదా ఫోన్‌లో వస్తువులు కొంటామనో, ప్రభుత్వ సబ్సిడీ ఇస్తామనో చెప్పి మోసగాడు మీ UPI యాప్‌కు 'Collect Request' పంపుతాడు. మీకు డబ్బు వస్తుందని నమ్మించి 'Pay' బటన్ నొక్కి UPI PIN ఎంటర్ చేయమంటాడు.",
      en: "Scammers pretend to send you money (for selling goods online, refunds, or benefits) but actually send a UPI 'Collect/Request Money' notification. If you tap Pay and enter your UPI PIN, money leaves your account.",
    },
    howItWorks: [
      { te: "మీకు ₹5,000 పంపుతున్నానని మోసగాడు చెప్తాడు.", en: "The fraudster claims they are sending you ₹5,000." },
      { te: "మీ PhonePe / GPay / Paytm లో 'Request from...' నోటిఫికేషన్ వస్తుంది.", en: "Your UPI app receives a 'Payment Request / Collect' notification." },
      { te: "డబ్బు రావాలంటే 'Accept / Pay' నొక్కి PIN కొట్టాలని మోసగాడు నమ్మిస్తాడు.", en: "They convince you to tap Pay and enter your UPI PIN to 'receive' the money." },
      { te: "PIN ఎంటర్ చేయగానే మీ ఖాతా నుండి డబ్బు కట్ అయి మోసగాడికి వెళ్తుంది.", en: "Entering your PIN actually debits ₹5,000 from your bank account." },
    ],
    realisticExample: {
      sender: { te: "ఆన్‌లైన్ కొనుగోలుదారు", en: "Fake Online Buyer" },
      channel: { te: "UPI యాప్ & ఫోన్ కాల్", en: "UPI App & Call" },
      message: {
        te: "\"మీ సైకిల్ కొనుక్కుంటాను సార్. ₹3,000 మీ GPay కి పంపుతున్నాను. స్క్రీన్ మీద వచ్చిన రిక్వెస్ట్‌ను Pay నొక్కి మీ PIN కొట్టండి, అప్పుడు మీకు డబ్బు జమ అవుతుంది.\"",
        en: "\"Sir, I want to buy your cycle. I sent ₹3,000 on GPay. Just tap Pay on the notification and enter your PIN so the amount enters your bank.\"",
      },
    },
    warningSigns: [
      { te: "డబ్బు రావడానికి PIN కొట్టమని చెప్పడం.", en: "Being told to enter your UPI PIN to receive money." },
      { te: "స్క్రీన్ మీద 'Pay' లేదా 'Requested Money' అని కనిపించడం.", en: "The screen shows 'Pay' or 'Request' instead of a credit SMS." },
    ],
    howToProtect: [
      { te: "గుర్తుంచుకోండి: డబ్బు పంపడానికి మాత్రమే UPI PIN అవసరం, డబ్బు రావడానికి కాదు!", en: "Remember: UPI PIN is ONLY needed to send money, NEVER to receive money!" },
      { te: "తెలియని వారి నుండి వచ్చిన ప్రతి UPI కలెక్ట్ రిక్వెస్ట్‌ను 'Decline' చేయండి.", en: "Always tap 'Decline' on unexpected UPI payment requests." },
    ],
    ifAffected: [
      { te: "వెంటనే 1930కి కాల్ చేసి UPI ట్రాన్సాక్షన్ ID (UTR నంబర్) చెప్పండి.", en: "Call 1930 immediately with the UPI Transaction / UTR number." },
      { te: "మీ బ్యాంక్ మరియు cybercrime.gov.in లో ఫిర్యాదు చేయండి.", en: "Report to your bank and on cybercrime.gov.in right away." },
    ],
  },
  {
    id: "scam-4",
    slug: "qr-code-scams",
    number: 4,
    category: "upi",
    riskLevel: "critical",
    iconName: "QrCode",
    title: {
      te: "QR కోడ్ మోసాలు",
      en: "QR Code Scams",
    },
    shortDesc: {
      te: "డబ్బు పొందడానికి QR కోడ్ స్కాన్ చేయమని చెప్పి డబ్బు దోచుకునే విధానం.",
      en: "Tricking people into scanning a QR code under the false promise of receiving money.",
    },
    whatIsIt: {
      te: "QR కోడ్ అనేది షాపుల్లో లేదా వ్యక్తులకు మనం డబ్బు చెల్లించడానికి మాత్రమే ఉపయోగపడుతుంది. కానీ మోసగాళ్లు వాట్సాప్‌లో ఒక QR కోడ్ పంపి 'దీన్ని స్కాన్ చేస్తే మీకు క్యాష్‌బ్యాక్ లేదా అడ్వాన్స్ డబ్బు వస్తుంది' అని మోసం చేస్తారు.",
      en: "Scanning a QR code is strictly for making payments. Scammers send QR images on WhatsApp claiming 'Scan this code and enter PIN to receive your prize, refund, or advance payment.'",
    },
    howItWorks: [
      { te: "మోసగాడు WhatsApp లో ఒక QR కోడ్ చిత్రాన్ని పంపుతాడు.", en: "Scammer sends a QR code image via WhatsApp." },
      { te: "మీరు స్కాన్ చేయగానే మీ యాప్‌లో ₹2,000 లేదా ₹5,000 పేమెంట్ స్క్రీన్ ఓపెన్ అవుతుంది.", en: "Scanning opens the payment screen pre-filled with an amount." },
      { te: "డబ్బు వస్తుందని నమ్మి మీరు PIN కొడితే మీ ఖాతా నుండి డబ్బు పోతుంది.", en: "If you enter your UPI PIN thinking you'll receive it, your money is paid out." },
    ],
    realisticExample: {
      sender: { te: "వాట్సాప్ అపరిచితుడు", en: "WhatsApp Stranger" },
      channel: { te: "WhatsApp + UPI స్కానర్", en: "WhatsApp + UPI Scanner" },
      message: {
        te: "\"మీకు ₹2,500 బోనస్ వచ్చింది. ఈ QR కోడ్ స్కాన్ చేసి మీ UPI PIN నమోదు చేస్తే డబ్బు మీ అకౌంట్‌లోకి వస్తుంది.\"",
        en: "\"You got a ₹2,500 merchant bonus. Scan this QR code and enter your UPI PIN to credit it to your bank.\"",
      },
    },
    warningSigns: [
      { te: "డబ్బు రావడానికి QR కోడ్ స్కాన్ చేయమనడం.", en: "Anyone telling you to scan a QR code to get paid." },
      { te: "QR స్కాన్ చేశాక 'Proceed to Pay' మరియు మొత్తం డబ్బు స్క్రీన్‌పై కనిపించడం.", en: "The app displays 'Pay' after scanning the QR code." },
    ],
    howToProtect: [
      { te: "డబ్బు తీసుకోవడానికి ఎప్పుడూ QR కోడ్ స్కాన్ చేయాల్సిన అవసరం లేదు.", en: "You never need to scan a QR code to receive money." },
      { te: "మీరు డబ్బు ఇవ్వాల్సినప్పుడే QR స్కాన్ చేయండి.", en: "Only scan QR codes when you intend to pay a shop or person." },
    ],
    ifAffected: [
      { te: "తక్షణమే 1930కి కాల్ చేసి లావాదేవీ వివరాలు అందించండి.", en: "Call 1930 immediately and share the UPI transaction ID." },
      { te: "cybercrime.gov.in లో స్క్రీన్‌షాట్‌లతో ఫిర్యాదు నమోదు చేయండి.", en: "Submit screenshots of the WhatsApp QR and payment at cybercrime.gov.in." },
    ],
  },
  {
    id: "scam-5",
    slug: "phishing-links-fake-websites",
    number: 5,
    category: "cyber",
    riskLevel: "high",
    iconName: "Link2Off",
    title: {
      te: "ఫిషింగ్ లింక్స్ & నకిలీ వెబ్‌సైట్లు",
      en: "Phishing Links and Fake Websites",
    },
    shortDesc: {
      te: "ప్రభుత్వ పథకాలు, కరెంటు బిల్లు లేదా ఫ్రీ ఆఫర్ల పేరుతో వచ్చే నకిలీ లింక్‌లు.",
      en: "Deceptive links mimicking banks, electricity boards, or government schemes to steal data.",
    },
    whatIsIt: {
      te: "అసలైన వెబ్‌సైట్‌లా కనిపించే నకిలీ లింక్‌లను SMS లేదా WhatsApp ద్వారా పంపడం దీని ఉద్దేశం. ఉదాహరణకు 'ఉచిత పంట సబ్సిడీ', 'మీ విద్యుత్ బిల్లు కట్టకపోతే కనెక్షన్ కట్ అవుతుంది', 'ఉచిత రీఛార్జ్' వంటి లింక్‌లు పంపి మీ వ్యక్తిగత & బ్యాంక్ వివరాలు దొంగిలిస్తారు.",
      en: "Phishing uses lookalike websites sent via SMS or WhatsApp—such as fake power bill warnings, free mobile recharges, or fake government subsidy forms—to steal passwords, Aadhaar, or card info, or install malware (.apk).",
    },
    howItWorks: [
      { te: "మీ ఫోన్‌కు ఆకర్షణీయమైన లేదా భయపెట్టే మెసేజ్ + ఒక చిన్న లింక్ (bit.ly వంటివి) వస్తుంది.", en: "You get a tempting or scary SMS containing a shortened or misspelled URL." },
      { te: "లింక్ ఓపెన్ చేస్తే అసలు బ్యాంక్ లేదా ప్రభుత్వ సైట్ లాంటి నకిలీ పేజీ వస్తుంది.", en: "Clicking opens a fake page mimicking a trusted bank or portal." },
      { te: "అందులో మీ వివరాలు లేదా .apk ఫైల్ ఇన్‌స్టాల్ చేస్తే మీ ఫోన్ హ్యాక్ అవుతుంది.", en: "Entering data or installing an unknown .apk file gives scammers access." },
    ],
    realisticExample: {
      sender: { te: "నకిలీ SMS ఐడీ (VM-EBILL)", en: "Fake SMS (VM-EBILL)" },
      channel: { te: "SMS", en: "SMS" },
      message: {
        te: "\"ప్రియమైన వినియోగదారు, గత నెల కరెంటు బిల్లు అప్‌డేట్ కాలేదు. ఈరోజు రాత్రి 9 గంటలకు కరెంట్ కట్ అవుతుంది. వెంటనే ఇక్కడ చెల్లించండి: http://ap-power-pay.xyz\"",
        en: "\"Dear Consumer, your electricity bill is unpaid. Power will be disconnected tonight at 9 PM. Update immediately at http://ap-power-pay.xyz\"",
      },
    },
    warningSigns: [
      { te: "అధికారిక .gov.in లేదా బ్యాంక్ డొమైన్ కాకుండా వింత వెబ్‌సైట్ పేర్లు (.xyz, .top, bit.ly).", en: "Strange website URLs instead of official .gov.in or verified bank domains." },
      { te: "SMS ద్వారా APK ఫైల్ (ఉదా: PM-Kisan.apk, RTO-Challan.apk) డౌన్‌లోడ్ చేయమనడం.", en: "Asking you to download an .apk app file directly via WhatsApp or SMS." },
    ],
    howToProtect: [
      { te: "తెలియని లింక్‌లు అస్సలు క్లిక్ చేయకండి; వాట్సాప్‌లో వచ్చిన ఫ్రీ ఆఫర్ లింక్‌లను ఫార్వర్డ్ చేయకండి.", en: "Never click unknown links or forward 'free gift/recharge' links on WhatsApp." },
      { te: "బిల్లులు లేదా ప్రభుత్వ సేవలకు అధికారిక యాప్స్ లేదా సచివాలయం ద్వారా మాత్రమే చెల్లించండి.", en: "Use official apps, Play Store, or Grama Sachivalayam for official services." },
    ],
    ifAffected: [
      { te: "పొరపాటున APK ఇన్‌స్టాల్ చేస్తే వెంటనే ఇంటర్నెట్ ఆపి ఆ యాప్‌ను అన్‌ఇన్‌స్టాల్ చేయండి.", en: "Turn off mobile data immediately and uninstall any suspicious .apk app." },
      { te: "బ్యాంక్ పాస్‌వర్డ్‌లు మార్చండి, ఆర్థిక నష్టం జరిగితే 1930కు కాల్ చేయండి.", en: "Change passwords and call 1930 if any money was debited." },
    ],
  },
  {
    id: "scam-6",
    slug: "fake-job-wfh-offers",
    number: 6,
    category: "financial",
    riskLevel: "high",
    iconName: "Briefcase",
    title: {
      te: "నకిలీ ఉద్యోగాలు & వర్క్ ఫ్రమ్ హోమ్ మోసాలు",
      en: "Fake Job and Work-from-Home Offers",
    },
    shortDesc: {
      te: "ఇంట్లో నుండే రోజుకు ₹3,000 సంపాదించండి లేదా రిజిస్ట్రేషన్ ఫీజు కట్టమనే ఉద్యోగ మోసాలు.",
      en: "Scams promising easy daily income for liking videos or demanding job registration fees.",
    },
    whatIsIt: {
      te: "యువత మరియు గృహిణులను లక్ష్యంగా చేసుకుని 'యూట్యూబ్ వీడియోలు లైక్ చేస్తే డబ్బులు వస్తాయి' లేదా 'పెద్ద కంపెనీలో ఉద్యోగం వచ్చింది, ముందుగా రిజిస్ట్రేషన్ ఫీజు కట్టండి' అని నమ్మించి డబ్బు వసూలు చేసే మోసాలు.",
      en: "Targeting youth and homemakers with promises of high pay for simple tasks (liking videos, product reviews) or fake company offer letters that demand refundable security/registration fees.",
    },
    howItWorks: [
      { te: "వాట్సాప్ లేదా టెలిగ్రామ్‌లో సులభమైన పార్ట్‌టైమ్ ఉద్యోగ మెసేజ్ వస్తుంది.", en: "You receive a WhatsApp/Telegram message offering ₹1,000–₹5,000 daily part-time pay." },
      { te: "నమ్మకం కలగడానికి మొదట చిన్న టాస్క్‌లకు ₹150–₹300 మీకు పంపుతారు.", en: "Initially, they send small payouts (₹150–₹300) to earn your trust." },
      { te: "తర్వాత 'పెద్ద టాస్క్‌లు, ఎక్కువ లాభం' కోసం మిమ్మల్ని ముందుగా ₹5,000 నుండి ₹50,000 డిపాజిట్ చేయమంటారు.", en: "Then they ask you to deposit money into 'prepaid tasks' to unlock bigger commissions." },
      { te: "మీరు డబ్బు పంపిన తర్వాత వెబ్‌సైట్ బ్లాక్ చేసి మాయమవుతారు.", en: "Once large amounts are deposited, they block your account and vanish." },
    ],
    realisticExample: {
      sender: { te: "HR రిక్రూటర్ (టెలిగ్రామ్/వాట్సాప్)", en: "Fake HR Recruiter (WhatsApp)" },
      channel: { te: "WhatsApp మెసేజ్", en: "WhatsApp Message" },
      message: {
        te: "\"అభినందనలు! ఇంటి వద్ద నుండే రోజుకు 1 గంట ఫోన్‌లో పనిచేసి ₹2,500 సంపాదించండి. టెలిగ్రామ్ లింక్‌లో చేరండి. మొదటి టాస్క్‌లో ₹1,000 డిపాజిట్ చేస్తే ₹1,400 తిరిగి వస్తుంది.\"",
        en: "\"Part-time WFH Job! Earn ₹2,500/day by rating hotels from home. Join our Telegram group and deposit ₹1,000 for VIP task to withdraw ₹1,400.\"",
      },
    },
    warningSigns: [
      { te: "ఇంటర్వ్యూ లేకుండా, ఎలాంటి నైపుణ్యం లేకుండా ఎక్కువ జీతం ఇస్తామనడం.", en: "High salaries promised with zero interview or skills." },
      { te: "ఉద్యోగం కోసం లేదా టాస్క్ కోసం మిమ్మల్ని డబ్బు కట్టమని అడగడం.", en: "Any job asking you to pay/deposit money upfront." },
    ],
    howToProtect: [
      { te: "నిజమైన కంపెనీలు ఉద్యోగం ఇవ్వడానికి ఎప్పుడూ డబ్బు అడగవు.", en: "Genuine employers never ask candidates to pay fees or invest in tasks." },
      { te: "టెలిగ్రామ్ ప్రీపెయిడ్ టాస్క్ గ్రూపుల్లో డబ్బు పెట్టకండి.", en: "Never join Telegram 'task/investment' groups promising instant returns." },
    ],
    ifAffected: [
      { te: "ఇక ఒక్క రూపాయి కూడా పంపకండి (డబ్బు తిరిగి రావాలంటే ఇంకా కట్టమని అడుగుతారు).", en: "Stop paying immediately—never pay 'withdrawal fees' to recover lost money." },
      { te: "1930కు కాల్ చేసి చాట్ స్క్రీన్‌షాట్‌లు, బ్యాంక్ వివరాలతో cybercrime.gov.in లో ఫిర్యాదు చేయండి.", en: "Call 1930 and file a complaint at cybercrime.gov.in with chat & payment proofs." },
    ],
  },
  {
    id: "scam-7",
    slug: "fake-loan-apps",
    number: 7,
    category: "financial",
    riskLevel: "critical",
    iconName: "Landmark",
    title: {
      te: "నకిలీ లోన్ యాప్స్ మోసాలు",
      en: "Fake Loan Applications",
    },
    shortDesc: {
      te: "5 నిమిషాల్లో లోన్ ఇస్తామని చెప్పి ఫోన్ కాంటాక్ట్స్, ఫోటోలు దొంగిలించి వేధించే యాప్స్.",
      en: "Unregulated instant loan apps that steal contacts/photos and blackmail borrowers.",
    },
    whatIsIt: {
      te: "ఎలాంటి డాక్యుమెంట్లు లేకుండా తక్షణమే లోన్ ఇస్తామని ఆశపెట్టే నకిలీ యాప్స్. ఇవి ఇన్‌స్టాల్ చేసుకున్నప్పుడు మీ ఫోన్‌లోని కాంటాక్ట్స్, గ్యాలరీ ఫోటోలు అన్నీ తీసుకుంటాయి. తర్వాత అధిక వడ్డీ వసూలు చేసి, కట్టకపోతే ఫోటోలను మార్ఫింగ్ చేసి కుటుంబ సభ్యులకు పంపుతామని బెదిరిస్తాయి.",
      en: "Illegal instant loan apps promise fast cash without documents, harvest your phone's contacts and photo gallery permissions, charge predatory interest, and harass or blackmail you by threatening to send morphed photos to your contacts.",
    },
    howItWorks: [
      { te: "సోషల్ మీడియా ప్రకటన లేదా SMS లింక్ ద్వారా లోన్ యాప్ డౌన్‌లోడ్ చేయిస్తారు.", en: "Ads or SMS links lure users into installing an unknown loan app." },
      { te: "యాప్ ఇన్‌స్టాల్ చేసినప్పుడు Contacts, Camera, Storage అనుమతులు అడుగుతుంది.", en: "The app demands access to your contacts, gallery, and call logs." },
      { te: "తక్కువ డబ్బు ఇచ్చి, వారం లోపు రెట్టింపు కట్టాలని వేధింపులు మొదలుపెడతారు.", en: "They disburse a small sum, then demand huge repayments within 7 days using threats." },
    ],
    realisticExample: {
      sender: { te: "QuickCash Instant Loan యాప్", en: "QuickCash Instant Loan App" },
      channel: { te: "సోషల్ మీడియా ప్రకటన / APK", en: "Social Media Ad / APK" },
      message: {
        te: "\"కేవలం ఆధార్‌తో 5 నిమిషాల్లో ₹50,000 లోన్! సిబిల్ స్కోర్ అవసరం లేదు. ఇప్పుడే డౌన్‌లోడ్ చేయండి.\"",
        en: "\"Get ₹50,000 loan in 5 minutes with only Aadhaar! No CIBIL check. Download APK now.\"",
      },
    },
    warningSigns: [
      { te: "RBI గుర్తింపు లేని యాప్స్ మరియు Play Store లో లేని APK ఫైల్స్.", en: "Apps not listed on RBI-registered NBFC lists or shared via APK links." },
      { te: "లోన్ యాప్‌కు మీ ఫోన్ గ్యాలరీ మరియు కాంటాక్ట్స్ అనుమతి అడగడం.", en: "App demanding full access to your personal photo gallery and contact list." },
    ],
    howToProtect: [
      { te: "అత్యవసర డబ్బు అవసరమైతే బ్యాంకు లేదా RBI గుర్తింపు పొందిన సంస్థల నుండే లోన్ తీసుకోండి.", en: "Borrow only from recognized banks or RBI-approved lenders." },
      { te: "యాప్‌లకు అనవసరమైన Contacts మరియు Gallery పర్మిషన్లు ఇవ్వకండి.", en: "Never grant Contacts or Gallery permissions to unknown financial apps." },
    ],
    ifAffected: [
      { te: "బెదిరింపులకు భయపడి డబ్బు కట్టకండి; కుటుంబ సభ్యులకు నిజం చెప్పి ధైర్యంగా ఉండండి.", en: "Do not panic or keep paying extortion; inform your family immediately." },
      { te: "1930కు కాల్ చేయండి, cybercrime.gov.in మరియు sancharsaathi.gov.in లో రిపోర్ట్ చేయండి.", en: "Call 1930 and report harassment numbers on cybercrime.gov.in." },
    ],
  },
  {
    id: "scam-8",
    slug: "lottery-prize-scams",
    number: 8,
    category: "financial",
    riskLevel: "high",
    iconName: "Gift",
    title: {
      te: "లాటరీ & బహుమతి మోసాలు",
      en: "Lottery and Prize Scams",
    },
    shortDesc: {
      te: "మీరు లక్షల రూపాయల లాటరీ గెలిచారని చెప్పి ప్రాసెసింగ్ ఫీజు వసూలు చేసే మోసం.",
      en: "Fake prize messages asking for tax or processing fees to claim winnings.",
    },
    whatIsIt: {
      te: "మీరు ఎప్పుడూ లాటరీ టికెట్ కొనకపోయినా, 'మీకు ₹25 లక్షల KBC లేదా కంపెనీ లాటరీ తగిలింది' అని WhatsApp లేదా SMS వస్తుంది. ఆ డబ్బు పొందాలంటే ముందుగా GST, ట్యాక్స్ లేదా ప్రాసెసింగ్ ఫీజు కట్టాలని నమ్మించి మోసం చేస్తారు.",
      en: "Even though you never entered a contest, scammers send messages claiming you won ₹25 Lakhs, a car, or a phone. To claim it, they demand 'processing fees, GST, or delivery charges' upfront.",
    },
    howItWorks: [
      { te: "పెద్ద మొత్తంలో బహుమతి గెలిచారని ఫోటోలు, నకిలీ చెక్ చిత్రాలతో మెసేజ్ పంపుతారు.", en: "They send flashy graphics or fake cheques claiming you won a mega prize." },
      { te: "బహుమతి డబ్బు విడుదల చేయడానికి ₹999 లేదా ₹5,000 ఫీజు కట్టమంటారు.", en: "They ask for a small 'processing fee' like ₹999 or ₹5,000 first." },
      { te: "ఆ తర్వాత రకరకాల ట్యాక్స్‌ల పేరుతో ఇంకా డబ్బు అడుగుతూనే ఉంటారు.", en: "Once you pay, they keep inventing taxes and customs fees until you realize it's fake." },
    ],
    realisticExample: {
      sender: { te: "KBC / ఆఫర్ డెస్క్ (WhatsApp)", en: "Fake Prize Desk (WhatsApp)" },
      channel: { te: "WhatsApp / SMS", en: "WhatsApp / SMS" },
      message: {
        te: "\"అభినందనలు! మీరు ₹25,00,000 బహుమతి గెలుచుకున్నారు. మీ బహుమతి పొందడానికి ₹999 ప్రాసెసింగ్ ఫీజు చెల్లించండి.\"",
        en: "\"Congratulations! You won ₹25,00,000. Pay ₹999 processing fee to receive your prize.\"",
      },
    },
    warningSigns: [
      { te: "మీరు పాల్గొనని పోటీలో లాటరీ తగిలిందని చెప్పడం.", en: "Winning a lottery or contest you never participated in." },
      { te: "బహుమతి తీసుకోవడానికి ముందుగా డబ్బు చెల్లించమనడం.", en: "Asking you to pay money to receive 'free' prize money." },
    ],
    howToProtect: [
      { te: "మీరు టికెట్ కొనకుండా ఏ లాటరీ తగలదు. అలాంటి మెసేజ్‌లను వెంటనే బ్లాక్ చేయండి.", en: "You cannot win a lottery you never entered. Block and delete such numbers immediately." },
      { te: "బహుమతి కోసం ఎప్పుడూ ఒక్క రూపాయి కూడా ముందస్తు ఫీజు కట్టకండి.", en: "Never pay processing or tax fees upfront for promised prizes." },
    ],
    ifAffected: [
      { te: "వెంటనే చెల్లింపులు ఆపివేసి 1930కు కాల్ చేయండి.", en: "Stop all payments immediately and call 1930." },
      { te: "నకిలీ WhatsApp నంబర్‌ను బ్లాక్ చేసి cybercrime.gov.in లో ఫిర్యాదు చేయండి.", en: "Block the sender and file a report on cybercrime.gov.in." },
    ],
  },
  {
    id: "scam-9",
    slug: "digital-arrest-scams",
    number: 9,
    category: "impersonation",
    riskLevel: "critical",
    iconName: "ShieldAlert",
    title: {
      te: "డిజిటల్ అరెస్ట్ మోసాలు",
      en: "Digital Arrest Scams",
    },
    shortDesc: {
      te: "నకిలీ పోలీసు యూనిఫాం వేసుకుని వీడియో కాల్‌లో భయపెట్టి డబ్బు వసూలు చేసే మోసం.",
      en: "Scammers posing as police/CBI on video call claiming you are under 'digital arrest'.",
    },
    whatIsIt: {
      te: "మోసగాళ్లు CBI, పోలీసు, కస్టమ్స్ లేదా టెలికాం అధికారుల వేషంలో వీడియో కాల్ చేస్తారు. 'మీ పేరుతో డ్రగ్స్ పార్శిల్ వచ్చింది' లేదా 'మీ ఆధార్‌తో అక్రమ ఖాతా ఉంది' అని భయపెట్టి, మిమ్మల్ని 'డిజిటల్ అరెస్ట్' చేశామని చెప్తారు. కేసు నుండి తప్పించుకోవాలంటే డబ్బు పంపమంటారు.",
      en: "Fraudsters impersonate Police, CBI, Customs, or RBI officials over WhatsApp/Skype video calls. They fabricate fake arrest warrants or illegal parcel claims, forbid you from disconnecting, and coerce you into transferring savings to 'verify' or clear your name.",
    },
    howItWorks: [
      { te: "కొరియర్ కంపెనీ లేదా టెలికాం పేరుతో కాల్ వచ్చి మీ ఆధార్‌పై కేసు ఉందని చెప్తారు.", en: "A call claims an illegal parcel or SIM is linked to your Aadhaar." },
      { te: "నకిలీ పోలీస్ స్టేషన్ సెటప్‌తో వీడియో కాల్‌కు కనెక్ట్ చేసి మిమ్మల్ని గదిలో ఉండమంటారు.", en: "They connect a video call showing someone in police uniform and warn you not to tell anyone." },
      { te: "బ్యాంక్ వెరిఫికేషన్ పేరుతో మీ ఖాతాలోని డబ్బు మొత్తం 'సురక్షిత ప్రభుత్వ ఖాతా'కు పంపమంటారు.", en: "They demand transferring your bank balance to a 'RBI verification account' promising a refund." },
    ],
    realisticExample: {
      sender: { te: "నకిలీ ముంబై క్రైమ్ బ్రాంచ్ (వీడియో కాల్)", en: "Fake Crime Branch Video Call" },
      channel: { te: "WhatsApp వీడియో కాల్", en: "WhatsApp Video Call" },
      message: {
        te: "\"మీ ఆధార్ కార్డుతో ఉన్న పార్శిల్‌లో అక్రమ వస్తువులు దొరికాయి. మీరు ఇప్పుడు డిజిటల్ అరెస్ట్‌లో ఉన్నారు. ఈ కాల్ కట్ చేయవద్దు, విచారణ కోసం మీ ఖాతాలోని ₹2 లక్షలు వెంటనే ట్రాన్స్‌ఫర్ చేయండి.\"",
        en: "\"Illegal items were found in a parcel under your Aadhaar. You are under Digital Arrest. Do not hang up or tell your family; transfer ₹2 Lakhs for RBI verification.\"",
      },
    },
    warningSigns: [
      { te: "'డిజిటల్ అరెస్ట్' అనే మాట ఉపయోగించడం — భారత చట్టంలో అలాంటి అరెస్ట్ లేదు!", en: "Using the term 'Digital Arrest'—Indian law has NO digital arrest!" },
      { te: "వీడియో కాల్‌లో ఉంచి కుటుంబ సభ్యులకు చెప్పవద్దని బెదిరించడం.", en: "Forbidding you from hanging up or speaking to family or local police." },
      { te: "బెయిల్ లేదా వెరిఫికేషన్ కోసం డబ్బు ట్రాన్స్‌ఫర్ చేయమనడం.", en: "Demanding bank transfers to prove innocence." },
    ],
    howToProtect: [
      { te: "భారతదేశంలో పోలీసు, CBI లేదా కోర్టులు ఎప్పుడూ వీడియో కాల్ ద్వారా అరెస్ట్ చేయవు!", en: "Real Police, CBI, or Courts NEVER arrest anyone on a video call or demand money." },
      { te: "భయపడకుండా వెంటనే కాల్ కట్ చేసి మీ కుటుంబ సభ్యులతో లేదా దగ్గరలోని పోలీస్ స్టేషన్‌తో మాట్లాడండి.", en: "Hang up immediately, talk to your family, and verify with your nearest police station." },
    ],
    ifAffected: [
      { te: "వెంటనే కాల్ డిస్‌కనెక్ట్ చేసి 1930 మరియు 112కు కాల్ చేయండి.", en: "Disconnect the call immediately and dial 1930 or 112." },
      { te: "దగ్గరలోని పోలీస్ స్టేషన్‌లో మరియు cybercrime.gov.in లో ఫిర్యాదు చేయండి.", en: "Report at your local police station and cybercrime.gov.in." },
    ],
  },
  {
    id: "scam-10",
    slug: "screen-sharing-remote-access-scams",
    number: 10,
    category: "cyber",
    riskLevel: "critical",
    iconName: "MonitorSmartphone",
    title: {
      te: "స్క్రీన్ షేరింగ్ & రిమోట్ యాక్సెస్ యాప్ మోసాలు",
      en: "Screen-Sharing and Remote-Access App Scams",
    },
    shortDesc: {
      te: "AnyDesk, TeamViewer వంటి యాప్స్ ద్వారా మీ ఫోన్‌ను దూరం నుండి నియంత్రించే మోసం.",
      en: "Scammers convincing victims to install AnyDesk/TeamViewer to watch and control their phone.",
    },
    whatIsIt: {
      te: "కస్టమర్ కేర్ లేదా రిఫండ్ సహాయం పేరుతో మోసగాళ్లు మీ ఫోన్‌లో AnyDesk, TeamViewer QuickSupport, లేదా RustDesk వంటి యాప్స్ ఇన్‌స్టాల్ చేయిస్తారు. తర్వాత మీరు మీ UPI యాప్ ఓపెన్ చేసినప్పుడు మీ స్క్రీన్ అంతా వారికి కనిపిస్తుంది, లేదా వాళ్లే మీ ఫోన్‌ను ఆపరేట్ చేసి డబ్బు పంపుకుంటారు.",
      en: "Posing as customer support for delivery, telecom, or banking, scammers guide you to install screen-sharing apps (AnyDesk, TeamViewer). Once connected, they can view your screen, capture OTPs, or directly operate your UPI/banking apps.",
    },
    howItWorks: [
      { te: "గూగుల్‌లో దొరికిన నకిలీ కస్టమర్ కేర్ నంబర్‌కు లేదా వచ్చిన కాల్‌కు మీరు మాట్లాడతారు.", en: "You speak to a fake support agent (often from fake helpline numbers online)." },
      { te: "'మీ సమస్య సరిచేస్తాం' అని Play Store నుండి AnyDesk ఇన్‌స్టాల్ చేయించి 9 అంకెల కోడ్ అడుగుతారు.", en: "They ask you to install AnyDesk/QuickSupport and share the 9-digit access code." },
      { te: "వారు మీ ఫోన్ స్క్రీన్ చూస్తూ మీ బ్యాంక్/UPI నుండి డబ్బు ట్రాన్స్‌ఫర్ చేస్తారు.", en: "Watching your screen, they steal OTPs or trick you into sending money." },
    ],
    realisticExample: {
      sender: { te: "నకిలీ కొరియర్ / గ్యాస్ కస్టమర్ కేర్", en: "Fake Delivery / Support Agent" },
      channel: { te: "ఫోన్ కాల్ + AnyDesk", en: "Phone Call + AnyDesk" },
      message: {
        te: "\"సార్, మీ ₹500 రీఫండ్ ప్రాసెస్ చేయడానికి Play Store నుండి QuickSupport యాప్ డౌన్‌లోడ్ చేసి స్క్రీన్ మీద ఉన్న కోడ్ చెప్పండి.\"",
        en: "\"Sir, to help process your ₹500 refund, install QuickSupport from Play Store and tell me the 9-digit session code.\"",
      },
    },
    warningSigns: [
      { te: "బ్యాంక్, కొరియర్ లేదా కస్టమర్ కేర్ పేరుతో రిమోట్ యాక్సెస్ యాప్ డౌన్‌లోడ్ చేయమనడం.", en: "Any support caller asking you to install AnyDesk, TeamViewer, or RustDesk." },
      { te: "స్క్రీన్ షేర్ చేసినప్పుడు మీ UPI PIN లేదా OTP పేజీ ఓపెన్ చేయమనడం.", en: "Asking you to open PhonePe/GPay or SMS while screen sharing is active." },
    ],
    howToProtect: [
      { te: "అపరిచితుల సూచనలతో ఎప్పుడూ స్క్రీన్ షేరింగ్ యాప్స్ ఇన్‌స్టాల్ చేయకండి.", en: "Never install remote-access/screen-sharing apps on any stranger's instruction." },
      { te: "గూగుల్‌లో కనిపించే కస్టమర్ కేర్ నంబర్లను గుడ్డిగా నమ్మకండి; అధికారిక యాప్ లోని హెల్ప్ మాత్రమే వాడండి.", en: "Never trust customer care numbers from random search results; use the official app's help section." },
    ],
    ifAffected: [
      { te: "వెంటనే ఫోన్ వైఫై / మొబైల్ డేటా ఆఫ్ చేసి ఆ యాప్‌ను అన్‌ఇన్‌స్టాల్ చేయండి.", en: "Immediately disconnect internet/Wi-Fi and uninstall the remote-access app." },
      { te: "1930కు కాల్ చేసి బ్యాంక్ ఖాతాను తాత్కాలికంగా బ్లాక్ చేయించండి.", en: "Call 1930 and alert your bank immediately." },
    ],
  },
  {
    id: "scam-11",
    slug: "ai-voice-impersonation-scams",
    number: 11,
    category: "impersonation",
    riskLevel: "critical",
    iconName: "AudioLines",
    title: {
      te: "AI వాయిస్ క్లోనింగ్ (నకిలీ గొంతు) మోసాలు",
      en: "AI Voice Impersonation Scams",
    },
    shortDesc: {
      te: "మీ కొడుకు, కూతురు లేదా బంధువుల గొంతులా AI తో మాట్లాడి అత్యవసర డబ్బు అడిగే మోసం.",
      en: "Using AI voice cloning to mimic a family member in an urgent crisis and ask for money.",
    },
    whatIsIt: {
      te: "సోషల్ మీడియా లేదా చిన్న వీడియోల నుండి మీ కుటుంబ సభ్యుల గొంతును తీసుకుని, కృత్రిమ మేధస్సు (AI) సహాయంతో అచ్చం వారి గొంతు లాగే మాట్లాడుతారు. 'నాకు యాక్సిడెంట్ అయింది' లేదా 'పోలీసు స్టేషన్‌లో ఉన్నాను, వెంటనే డబ్బు పంపు' అని కొత్త నంబర్ నుండి కాల్ చేసి భయపెడతారు.",
      en: "Scammers extract a few seconds of a relative's voice from social media or phone calls and use AI voice cloning to mimic them. They call from a new number claiming an emergency (accident, hospital, police trouble) and beg for an instant UPI transfer.",
    },
    howItWorks: [
      { te: "ఇన్‌స్టాగ్రామ్, ఫేస్‌బుక్ లేదా యూట్యూబ్ వీడియోల నుండి బంధువు గొంతును AI తో నకలు చేస్తారు.", en: "Fraudsters clone a relative's voice using short clips from public social media." },
      { te: "కొత్త నంబర్ నుండి కాల్ చేసి భయం లేదా ఏడుపు గొంతుతో ఆపదలో ఉన్నట్లు నటిస్తారు.", en: "They call from an unfamiliar number sounding panicked in the relative's voice." },
      { te: "'ఫోన్ పాడైంది, పక్కన ఉన్న వారి UPI కి వెంటనే ₹20,000 పంపు' అంటారు.", en: "They urge you to immediately send money to a 'hospital helper' or 'friend's UPI'." },
    ],
    realisticExample: {
      sender: { te: "కొత్త నంబర్ (కొడుకు గొంతును పోలిన AI వాయిస్)", en: "New Number (AI-cloned voice of son)" },
      channel: { te: "ఫోన్ కాల్", en: "Phone Call" },
      message: {
        te: "\"అమ్మా, నాకు చిన్న బైక్ యాక్సిడెంట్ అయింది, నా ఫోన్ పగిలిపోయింది. పక్కన అంకుల్ ఫోన్ నుండి చేస్తున్నాను. ఆసుపత్రిలో కట్టడానికి వెంటనే ఈ నంబర్‌కు ₹15,000 GPay చెయ్, నాన్నకు చెప్పకు ప్లీజ్!\"",
        en: "\"Mom, I had a small bike accident and my phone broke! Calling from someone's phone. Please send ₹15,000 immediately to this UPI for hospital fees!\"",
      },
    },
    warningSigns: [
      { te: "కొత్త నంబర్ నుండి ఫోన్ చేసి బంధువు గొంతుతో వెంటనే డబ్బు పంపమనడం.", en: "Calling from an unknown number in a relative's voice demanding urgent money." },
      { te: "ఇతర కుటుంబ సభ్యులకు చెప్పవద్దని లేదా వెంటనే వేరే వారి UPI కి పంపమనడం.", en: "Telling you not to call the relative's normal number and pushing a stranger's UPI ID." },
    ],
    howToProtect: [
      { te: "అలాంటి కాల్ వచ్చినప్పుడు ముందు ఆ కాల్ కట్ చేసి, మీ బంధువు పాత అసలు నంబర్‌కు కాల్ చేసి నిర్ధారించుకోండి.", en: "Always hang up and call your family member directly on their saved number first." },
      { te: "కుటుంబంలో ఒక రహస్య 'ఫ్యామిలీ సేఫ్టీ కోడ్ వర్డ్' పెట్టుకోండి — అత్యవసర సమయాల్లో అది అడగండి.", en: "Create a family safety code word to verify identity during genuine emergencies." },
    ],
    ifAffected: [
      { te: "డబ్బు పంపి ఉంటే వెంటనే 1930కు కాల్ చేసి లావాదేవీని రిపోర్ట్ చేయండి.", en: "If you transferred money, dial 1930 immediately to freeze the payment." },
      { te: "దగ్గరలోని పోలీసులకు మరియు cybercrime.gov.in లో ఆ ఫోన్ నంబర్ & UPI ID ను ఫిర్యాదు చేయండి.", en: "Report the scam phone number and UPI ID at cybercrime.gov.in." },
    ],
  },
];
