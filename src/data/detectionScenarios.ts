export interface SampleSmsItem {
  id: string;
  labelTe: string;
  labelEn: string;
  textTe: string;
  textEn: string;
}

export const SAMPLE_SMS_LIST: SampleSmsItem[] = [
  {
    id: "sms-kyc",
    labelTe: "నకిలీ బ్యాంక్ KYC అప్‌డేట్ SMS",
    labelEn: "Fake Bank KYC Update SMS",
    textTe:
      "గమనిక: మీ బ్యాంక్ PAN KYC గడువు ముగిసింది. 2 గంటల్లో ఖాతా బ్లాక్ అవుతుంది. ఇప్పుడే లింక్ క్లిక్ చేసి OTP ఇవ్వండి: http://sbi-kyc-verify.xyz",
    textEn:
      "ALERT: Your Bank PAN KYC has expired. Your account will be blocked in 2 hours. Click http://sbi-kyc-verify.xyz and enter OTP immediately.",
  },
  {
    id: "sms-lottery",
    labelTe: "₹25 లక్షల లాటరీ బహుమతి SMS",
    labelEn: "₹25 Lakh Lottery Winner SMS",
    textTe:
      "అభినందనలు! మీరు ₹25,00,000 బహుమతి గెలుచుకున్నారు. మీ బహుమతి పొందడానికి ₹999 ప్రాసెసింగ్ ఫీజు చెల్లించండి: http://bit.ly/prize-claim-99",
    textEn:
      "Congratulations! You won ₹25,00,000 jackpot prize. Pay ₹999 processing fee to claim your prize at http://bit.ly/prize-claim-99",
  },
  {
    id: "sms-power",
    labelTe: "నకిలీ విద్యుత్ బిల్లు కట్ హెచ్చరిక",
    labelEn: "Fake Electricity Disconnection SMS",
    textTe:
      "ప్రియమైన కస్టమర్, మీ విద్యుత్ బిల్లు అప్‌డేట్ కాలేదు. ఈరోజు రాత్రి 9 గంటలకు కరెంట్ కట్ అవుతుంది. వెంటనే 90000-00105 కు కాల్ చేయండి.",
    textEn:
      "Dear consumer, your electricity power will be disconnected tonight at 9 PM due to unpaid bill. Call officer immediately on +91-90000-00105.",
  },
  {
    id: "sms-parcel",
    labelTe: "నకిలీ పార్శిల్ డెలివరీ ఛార్జీ SMS",
    labelEn: "Fake Parcel Delivery Charge SMS",
    textTe:
      "మీ ఇండియా పోస్ట్ పార్శిల్ చిరునామా తప్పుగా ఉండటంతో నిలిపివేయబడింది. ₹25 డెలివరీ ఛార్జీ చెల్లించి అప్‌డేట్ చేయండి: http://198.51.100.42/post",
    textEn:
      "Your India Post parcel is pending due to incomplete address. Pay ₹25 delivery charge immediately to reschedule: http://198.51.100.42/post",
  },
  {
    id: "sms-apk",
    labelTe: "నకిలీ APK యాప్ ఇన్‌స్టాల్ మెసేజ్",
    labelEn: "Fake APK App Install SMS",
    textTe:
      "ప్రభుత్వ రైతు సబ్సిడీ ₹6,000 పొందడానికి వెంటనే ఈ యాప్ డౌన్‌లోడ్ చేయండి: PM-Kisan-Bonus.apk లేదా AnyDesk ఇన్‌స్టాల్ చేయండి.",
    textEn:
      "Download PM-Kisan-Bonus.apk or install AnyDesk remote support app now to receive ₹6,000 government subsidy.",
  },
  {
    id: "sms-neutral",
    labelTe: "సాధారణ గ్రామ సమావేశ సమాచారం (స్పష్టమైన మోస సంకేతాలు లేవు)",
    labelEn: "Normal Village Notice (No Obvious Red Flags)",
    textTe:
      "రేపు ఉదయం 10 గంటలకు జొన్నాడ గ్రామ పంచాయతీ కార్యాలయం వద్ద రైతు అవగాహన కార్యక్రమం నిర్వహించబడుతుంది.",
    textEn:
      "Reminder: Community digital safety awareness meeting tomorrow at 10 AM at Jonnada Panchayat Office.",
  },
];

export interface WhatsAppScenario {
  id: string;
  code: string;
  titleTe: string;
  titleEn: string;
  senderName: string;
  senderNumber: string;
  isForwarded: boolean;
  messageTe: string;
  messageEn: string;
  whySuspiciousTe: string;
  whySuspiciousEn: string;
  warningSignsTe: string[];
  warningSignsEn: string[];
  whatToDoTe: string;
  whatToDoEn: string;
  neverShareTe: string;
  neverShareEn: string;
}

export const WHATSAPP_SCENARIOS: WhatsAppScenario[] = [
  {
    id: "wa-a",
    code: "A",
    titleTe: "నకిలీ లాటరీ విజేత సందేశం",
    titleEn: "Fake Lottery Winner Message",
    senderName: "Lucky Draw Desk (Fictional)",
    senderNumber: "+91-90000-00111",
    isForwarded: true,
    messageTe: "అభినందనలు! మీ వాట్సాప్ నంబర్‌కు ₹25,00,000 లాటరీ తగిలింది. డబ్బు పొందడానికి ₹999 ప్రాసెసింగ్ ఫీజు మరియు బ్యాంక్ వివరాలు పంపండి.",
    messageEn: "Congratulations! Your WhatsApp number won ₹25,00,000 in our lucky draw. Pay ₹999 processing fee and share bank details to receive.",
    whySuspiciousTe: "మీరు పాల్గొనని పోటీలో ఎప్పుడూ బహుమతి రాదు. నిజమైన బహుమతి కోసం ముందస్తు ఫీజు వసూలు చేయరు.",
    whySuspiciousEn: "You cannot win a lottery you never entered, and real prizes never ask for processing fees.",
    warningSignsTe: ["ముందస్తు ₹999 ఫీజు అడగడం", "ఫార్వర్డ్ చేయబడిన మెసేజ్", "బ్యాంక్ వివరాలు అడగడం"],
    warningSignsEn: ["Demands ₹999 upfront fee", "Forwarded message", "Requests bank details"],
    whatToDoTe: "వెంటనే మెసేజ్ డిలీట్ చేసి నంబర్‌ను బ్లాక్ & రిపోర్ట్ చేయండి.",
    whatToDoEn: "Delete the message immediately, block and report the sender on WhatsApp.",
    neverShareTe: "డబ్బు, ఆధార్ ఫోటో, బ్యాంక్ ఖాతా లేదా OTP.",
    neverShareEn: "Money, Aadhaar photo, bank details, or OTP.",
  },
  {
    id: "wa-b",
    code: "B",
    titleTe: "నకిలీ వర్క్-ఫ్రమ్-హోమ్ ఉద్యోగ ఆఫర్",
    titleEn: "Fake Work-from-Home Opportunity",
    senderName: "Ananya HR (Fictional)",
    senderNumber: "+91-90000-00112",
    isForwarded: false,
    messageTe: "ఇంటి వద్ద నుండే రోజుకు ₹3,000 సంపాదించండి! యూట్యూబ్ వీడియోలు లైక్ చేస్తే చాలు. VIP టాస్క్ కోసం ₹1,000 డిపాజిట్ చేయండి.",
    messageEn: "Earn ₹3,000/day from home just by liking YouTube videos! Join our Telegram task group and deposit ₹1,000 for VIP tasks.",
    whySuspiciousTe: "చిన్న లైకుల కోసం భారీ జీతం ఇవ్వడం మరియు ఉద్యోగానికి ముందు డబ్బు డిపాజిట్ చేయమనడం ప్రీపెయిడ్ టాస్క్ మోసం.",
    whySuspiciousEn: "Unrealistically high daily pay for liking videos plus demanding a deposit is a prepaid task scam.",
    warningSignsTe: ["సులభ పనికి అధిక జీతం", "₹1,000 డిపాజిట్ షరతు", "టెలిగ్రామ్ లింక్"],
    warningSignsEn: ["Unrealistic pay for simple clicks", "Asks for ₹1,000 deposit", "Pushes to Telegram"],
    whatToDoTe: "ఎలాంటి డబ్బు కట్టకండి మరియు గ్రూప్ నుండి వెంటనే బయటకు రండి.",
    whatToDoEn: "Never deposit money into job tasks; exit and block the group.",
    neverShareTe: "డిపాజిట్ డబ్బు, UPI PIN, పాన్ లేదా బ్యాంక్ వివరాలు.",
    neverShareEn: "Any deposit money, UPI PIN, PAN, or bank details.",
  },
  {
    id: "wa-c",
    code: "C",
    titleTe: "నకిలీ పెట్టుబడి గ్రూప్ ఆహ్వానం",
    titleEn: "Fake Investment Group Invitation",
    senderName: "VIP Trading Club (Fictional)",
    senderNumber: "+91-90000-00113",
    isForwarded: true,
    messageTe: "స్టాక్ మార్కెట్ VIP గ్రూప్‌లో చేరండి! 7 రోజుల్లో డబ్బు రెట్టింపు గ్యారంటీ లాభం. ఇప్పుడే ₹5,000 పెట్టుబడి పెట్టండి.",
    messageEn: "Join our VIP Trading Group! 100% guaranteed double returns in 7 days. Invest ₹5,000 today via our advisor link.",
    whySuspiciousTe: "స్టాక్ మార్కెట్ లేదా క్రిప్టోలో గ్యారంటీ రెట్టింపు లాభం ఎవరూ ఇవ్వలేరు; ఇవి నకిలీ ట్రేడింగ్ యాప్ మోసాలు.",
    whySuspiciousEn: "No legitimate market investment guarantees double returns in 7 days.",
    warningSignsTe: ["100% గ్యారంటీ లాభం హామీ", "అపరిచిత గ్రూప్‌లో కలపడం", "వ్యక్తిగత ఖాతాకు డబ్బు పంపమనడం"],
    warningSignsEn: ["Guaranteed double returns", "Unsolicited VIP group invite", "Transfers to personal accounts"],
    whatToDoTe: "గ్రూప్ నుండి బయటకు వచ్చి రిపోర్ట్ చేయండి. SEBI నమోదిత సంస్థలను మాత్రమే నమ్మండి.",
    whatToDoEn: "Exit and report the group. Verify financial advisors only on official SEBI portals.",
    neverShareTe: "మీ పొదుపు డబ్బు, డీమ్యాట్ పాస్‌వర్డ్ లేదా బ్యాంక్ వివరాలు.",
    neverShareEn: "Savings, demat login credentials, or OTPs.",
  },
  {
    id: "wa-d",
    code: "D",
    titleTe: "నకిలీ ప్రభుత్వ సబ్సిడీ సందేశం",
    titleEn: "Fake Government Subsidy Message",
    senderName: "Scheme Update (Fictional)",
    senderNumber: "+91-90000-00114",
    isForwarded: true,
    messageTe: "ప్రభుత్వ ఉచిత రీఛార్జ్ & ₹5,000 రైతు బోనస్! ఈ లింక్ క్లిక్ చేసి 10 మందికి ఫార్వర్డ్ చేయండి: http://free-govt-bonus.xyz",
    messageEn: "Free Government 5G Recharge & ₹5,000 Farmer Bonus! Click http://free-govt-bonus.xyz and forward to 10 WhatsApp groups.",
    whySuspiciousTe: "ప్రభుత్వ పథకాలు ఎప్పుడూ .xyz లింకుల్లో లేదా 10 మందికి ఫార్వర్డ్ చేస్తే రావు.",
    whySuspiciousEn: "Official schemes never run on '.xyz' domains or require forwarding messages to 10 groups.",
    warningSignsTe: [".xyz నకిలీ వెబ్‌సైట్", "10 గ్రూపులకు ఫార్వర్డ్ షరతు", "ఫార్వర్డ్ మార్క్"],
    warningSignsEn: ["Unofficial .xyz link", "Forces forwarding to 10 groups", "Forwarded spam chain"],
    whatToDoTe: "లింక్ క్లిక్ చేయకండి, ఇతరులకు ఫార్వర్డ్ చేయకండి. గ్రామ సచివాలయంలో మాత్రమే తెలుసుకోండి.",
    whatToDoEn: "Do not click or forward. Verify welfare schemes at your Grama Sachivalayam.",
    neverShareTe: "ఆధార్ నంబర్, బ్యాంక్ ఖాతా లేదా OTP.",
    neverShareEn: "Aadhaar details, bank account info, or OTP.",
  },
  {
    id: "wa-e",
    code: "E",
    titleTe: "నకిలీ బ్యాంక్ వెరిఫికేషన్ సందేశం",
    titleEn: "Fake Bank Verification Message",
    senderName: "Bank Support Desk (Fictional)",
    senderNumber: "+91-90000-00115",
    isForwarded: false,
    messageTe: "మీ బ్యాంక్ ఖాతా సస్పెండ్ అవుతోంది! వెంటనే వెరిఫై చేయడానికి మీ ATM కార్డు ఫోటో మరియు వచ్చిన OTP పంపండి.",
    messageEn: "Urgent: Your bank account is being suspended today. Reply with your ATM card photo and the 6-digit verification OTP now.",
    whySuspiciousTe: "నిజమైన బ్యాంకులు వాట్సాప్‌లో ATM కార్డు ఫోటో లేదా OTP అస్సలు అడగవు.",
    whySuspiciousEn: "Real banks never ask for debit card photos or OTPs over WhatsApp.",
    warningSignsTe: ["ఖాతా సస్పెండ్ భయం", "ATM ఫోటో మరియు OTP అడగడం", "సాధారణ మొబైల్ నంబర్"],
    warningSignsEn: ["Account suspension threat", "Requests ATM card photo & OTP", "Personal mobile number"],
    whatToDoTe: "సమాధానం ఇవ్వకండి; మీ బ్యాంక్ బ్రాంచ్‌కు వెళ్లి లేదా పాస్‌బుక్ నంబర్‌లో అడగండి.",
    whatToDoEn: "Do not reply. Visit your bank branch or call the official helpline on your passbook.",
    neverShareTe: "ATM కార్డు నంబర్, CVV, PIN లేదా OTP.",
    neverShareEn: "ATM card number, CVV, PIN, or OTP.",
  },
  {
    id: "wa-f",
    code: "F",
    titleTe: "నకిలీ కస్టమర్ కేర్ ప్రతినిధి",
    titleEn: "Fake Customer-Care Representative",
    senderName: "Refund Helpdesk (Fictional)",
    senderNumber: "+91-90000-00116",
    isForwarded: false,
    messageTe: "మీ ₹1,200 రీఫండ్ పెండింగ్‌లో ఉంది. సహాయం కోసం Play Store నుండి AnyDesk యాప్ ఇన్‌స్టాల్ చేసి 9 అంకెల కోడ్ పంపండి.",
    messageEn: "Your ₹1,200 refund is pending. Install AnyDesk QuickSupport from Play Store and send the 9-digit code so we can credit it.",
    whySuspiciousTe: "రీఫండ్ కోసం స్క్రీన్ షేరింగ్ యాప్ (AnyDesk) ఇన్‌స్టాల్ చేయిస్తే వారు మీ ఫోన్ స్క్రీన్ చూసి డబ్బు దోచుకుంటారు.",
    whySuspiciousEn: "Remote-access tools allow scammers to view your screen, capture OTPs, and drain UPI accounts.",
    warningSignsTe: ["AnyDesk ఇన్‌స్టాల్ చేయమనడం", "9 అంకెల కోడ్ అడగడం", "రీఫండ్ ఆశ చూపడం"],
    warningSignsEn: ["Asks to install AnyDesk", "Asks for 9-digit remote code", "Fake refund bait"],
    whatToDoTe: "యాప్ ఇన్‌స్టాల్ చేయకండి. యాప్ లోపల ఉన్న అధికారిక Help ద్వారా మాత్రమే సంప్రదించండి.",
    whatToDoEn: "Never install screen-sharing apps. Use only the official in-app help section.",
    neverShareTe: "స్క్రీన్ షేరింగ్ కోడ్, UPI PIN లేదా బ్యాంక్ స్క్రీన్.",
    neverShareEn: "Remote access code, UPI PIN, or banking screen.",
  },
  {
    id: "wa-g",
    code: "G",
    titleTe: "అత్యవసర డబ్బు అడుగుతున్న బంధువు/స్నేహితుడు",
    titleEn: "Relative or Friend Asking for Urgent Money",
    senderName: "Ravi Uncle New No (Fictional)",
    senderNumber: "+91-90000-00117",
    isForwarded: false,
    messageTe: "నా ఫోన్ పాడైంది, కొత్త నంబర్ నుండి మెసేజ్ చేస్తున్నా. ఆసుపత్రిలో ఉన్నాను, వెంటనే ₹15,000 ఈ నంబర్‌కు GPay చెయ్, తర్వాత కాల్ చేస్తా.",
    messageEn: "My phone broke, texting from a new number. Urgent hospital emergency! Send ₹15,000 to this UPI right now, I can't talk on call.",
    whySuspiciousTe: "బంధువుల పేరు & DP పెట్టి కొత్త నంబర్ నుండి కాల్ చేయకుండా వెంటనే డబ్బు అడగడం ఆన్‌లైన్ ఇంపర్సనేషన్ మోసం.",
    whySuspiciousEn: "Scammers copy a relative's profile photo on a new number and refuse voice verification to rush an urgent transfer.",
    warningSignsTe: ["కొత్త నంబర్ నుండి మెసేజ్", "కాల్ మాట్లాడలేనని సాకు", "వెంటనే డబ్బు పంపమని తొందర"],
    warningSignsEn: ["Unknown new number", "Avoids direct voice call", "Extreme urgency for money"],
    whatToDoTe: "మీ బంధువు పాత సేవ్ చేసిన నంబర్‌కు కాల్ చేసి స్వయంగా మాట్లాడి నిర్ధారించుకోండి.",
    whatToDoEn: "Call your relative directly on their previously saved phone number before sending a single rupee.",
    neverShareTe: "ధృవీకరించకుండా డబ్బు లేదా OTP.",
    neverShareEn: "Money or verification codes without calling their original number.",
  },
  {
    id: "wa-h",
    code: "H",
    titleTe: "నకిలీ పార్శిల్ డెలివరీ చెల్లింపు అభ్యర్థన",
    titleEn: "Fake Parcel Delivery Payment Request",
    senderName: "Express Courier (Fictional)",
    senderNumber: "+91-90000-00118",
    isForwarded: false,
    messageTe: "మీ పేరుతో విదేశీ గిఫ్ట్ పార్శిల్ వచ్చింది. కస్టమ్స్ క్లియరెన్స్ కోసం ₹2,500 చెల్లించకపోతే తిరిగి వెళ్తుంది.",
    messageEn: "Your gift parcel is held at Customs. Pay ₹2,500 clearance fee via this link immediately or legal action will be taken.",
    whySuspiciousTe: "మీరు ఆర్డర్ చేయని బహుమతి పార్శిల్ పేరుతో కస్టమ్స్ ఫీజు వసూలు చేయడం సాధారణ మోసం.",
    whySuspiciousEn: "Customs never collects clearance fees over WhatsApp messages for unexpected gifts.",
    warningSignsTe: ["మీరు ఆర్డర్ చేయని పార్శిల్", "చట్టపరమైన చర్య బెదిరింపు", "అనధికార లింక్"],
    warningSignsEn: ["Unsolicited gift parcel", "Legal threat", "Unofficial payment link"],
    whatToDoTe: "ఎలాంటి ఫీజు కట్టకండి మరియు మెసేజ్‌ను విస్మరించండి.",
    whatToDoEn: "Ignore and block. Never pay fees for unexpected courier claims.",
    neverShareTe: "డబ్బు, కార్డు వివరాలు లేదా చిరునామా.",
    neverShareEn: "Payment details, card info, or personal documents.",
  },
  {
    id: "wa-i",
    code: "I",
    titleTe: "నకిలీ కరెంట్ బిల్లు కట్ మెసేజ్",
    titleEn: "Fake Electricity Bill Disconnection Message",
    senderName: "Power Dept Alert (Fictional)",
    senderNumber: "+91-90000-00119",
    isForwarded: false,
    messageTe: "మీ ఇంటి కరెంట్ బిల్లు అప్‌డేట్ కాలేదు. రాత్రి 9:30 కి మీటర్ కట్ చేస్తాము. వెంటనే ఈ నంబర్‌కు కాల్ చేసి ₹10 చెల్లించండి.",
    messageEn: "Your home electricity meter will be disconnected at 9:30 PM tonight. Call this number and pay ₹10 update fee immediately.",
    whySuspiciousTe: "విద్యుత్ సంస్థలు రాత్రి 9:30 కు కట్ చేస్తామని వ్యక్తిగత వాట్సాప్ నంబర్ నుండి బెదిరించవు.",
    whySuspiciousEn: "Electricity boards never send personal WhatsApp disconnection threats asking to call random mobile numbers.",
    warningSignsTe: ["రాత్రి వేళ కరెంట్ కట్ భయం", "₹10 అప్‌డేట్ పేరుతో కార్డు వివరాలు దోచుకోవడం", "వ్యక్తిగత నంబర్"],
    warningSignsEn: ["Night disconnection panic", "Small ₹10 fee trap to steal card/UPI info", "Personal WhatsApp number"],
    whatToDoTe: "మీ బిల్లు స్థితిని మీ అధికారిక విద్యుత్ యాప్ లేదా స్థానిక సబ్-స్టేషన్‌లో చెక్ చేయండి.",
    whatToDoEn: "Check your bill only on the official electricity app or local electricity office.",
    neverShareTe: "డెబిట్ కార్డు వివరాలు, OTP లేదా రిమోట్ యాప్ కోడ్.",
    neverShareEn: "Debit card info, OTP, or screen-sharing access.",
  },
  {
    id: "wa-j",
    code: "J",
    titleTe: "నకిలీ పోలీసు లేదా డిజిటల్ అరెస్ట్ బెదిరింపు",
    titleEn: "Fake Police or Digital Arrest Threat",
    senderName: "Cyber Crime Inspector (Fictional)",
    senderNumber: "+91-90000-00120",
    isForwarded: false,
    messageTe: "మీ ఆధార్‌తో అక్రమ పార్శిల్ దొరికింది. మీరు 'డిజిటల్ అరెస్ట్'లో ఉన్నారు. వీడియో కాల్ ఆన్ చేసి ఎవరికీ చెప్పకుండా డబ్బు పంపండి.",
    messageEn: "An illegal parcel was found linked to your Aadhaar. You are under 'Digital Arrest'. Stay on video call, tell nobody, and transfer ₹50,000 for verification.",
    whySuspiciousTe: "భారత చట్టంలో 'డిజిటల్ అరెస్ట్' అనేదే లేదు! నిజమైన పోలీసులు ఎప్పుడూ వాట్సాప్ వీడియో కాల్‌లో డబ్బు అడగరు.",
    whySuspiciousEn: "'Digital Arrest' does not exist in Indian law. Real police never isolate victims on video call or demand money.",
    warningSignsTe: ["'డిజిటల్ అరెస్ట్' పదం", "కుటుంబానికి చెప్పవద్దని బెదిరింపు", "డబ్బు ట్రాన్స్‌ఫర్ ఒత్తిడి"],
    warningSignsEn: ["Uses 'Digital Arrest'", "Forbids telling family", "Demands verification transfer"],
    whatToDoTe: "భయపడకుండా వెంటనే కాల్ కట్ చేసి 1930 లేదా 112కు సమాచారం ఇవ్వండి.",
    whatToDoEn: "Hang up immediately, tell your family, and report to 1930 or 112.",
    neverShareTe: "డబ్బు, బ్యాంక్ స్టేట్‌మెంట్ లేదా ఆధార్ కాపీ.",
    neverShareEn: "Money, bank statements, or Aadhaar copies.",
  },
];

export interface FakeCallScenario {
  id: string;
  number: number;
  callerLabelTe: string;
  callerLabelEn: string;
  fictionalNumber: string;
  roleTe: string;
  roleEn: string;
  dialogueTe: string;
  dialogueEn: string;
  dangerousStatementTe: string;
  dangerousStatementEn: string;
  options: {
    id: "A" | "B" | "C";
    textTe: string;
    textEn: string;
  }[];
  correctOption: "A" | "B" | "C";
  explanationTe: string;
  explanationEn: string;
  safestActionTe: string;
  safestActionEn: string;
}

export const FAKE_CALL_SCENARIOS: FakeCallScenario[] = [
  {
    id: "call-1",
    number: 1,
    callerLabelTe: "నకిలీ బ్యాంక్ అధికారి (డెమో)",
    callerLabelEn: "Fake Bank Officer (Demo)",
    fictionalNumber: "+91-90000-00101",
    roleTe: "OTP అడిగే నకిలీ బ్యాంక్ కాలర్",
    roleEn: "Fake Bank Officer Asking for OTP",
    dialogueTe:
      "\"నమస్తే సార్, నేను మీ బ్యాంక్ ప్రధాన కార్యాలయం నుండి మాట్లాడుతున్నాను. మీ ఖాతా వెరిఫికేషన్ పెండింగ్‌లో ఉంది. ఇప్పుడే మీ ఫోన్‌కు వచ్చిన OTP చెప్పండి.\"",
    dialogueEn:
      "\"Hello sir, I am calling from your bank. Your account verification is pending. Please tell me the OTP you just received.\"",
    dangerousStatementTe: "\"ఇప్పుడే మీ ఫోన్‌కు వచ్చిన OTP చెప్పండి.\"",
    dangerousStatementEn: "\"Please tell me the OTP you just received.\"",
    options: [
      { id: "A", textTe: "OTP వెంటనే చెప్పడం", textEn: "Share the OTP." },
      { id: "B", textTe: "మాట్లాడుతూ కార్డు నంబర్ చెప్పడం", textEn: "Continue the conversation and share card details." },
      {
        id: "C",
        textTe: "కాల్ కట్ చేసి, బ్యాంక్ అధికారిక నంబర్ లేదా బ్రాంచ్ ద్వారా విచారించడం",
        textEn: "Disconnect and independently contact the bank using its official contact details.",
      },
    ],
    correctOption: "C",
    explanationTe: "బ్యాంక్ అధికారులు ఎప్పుడూ ఫోన్‌లో OTP అడగరు. OTP చెబితే ఖాతా నుండి డబ్బు పోతుంది.",
    explanationEn: "Genuine bank officers never ask for OTPs over phone calls. Sharing an OTP authorizes fraud.",
    safestActionTe: "వెంటనే కాల్ కట్ చేయండి. మీ పాస్‌బుక్ మీద ఉన్న బ్యాంక్ నంబర్ లేదా బ్రాంచ్‌ను మాత్రమే సంప్రదించండి.",
    safestActionEn: "Disconnect immediately and check directly with your bank branch or official passbook helpline.",
  },
  {
    id: "call-2",
    number: 2,
    callerLabelTe: "నకిలీ KYC ఏజెంట్ (డెమో)",
    callerLabelEn: "Fake KYC Agent (Demo)",
    fictionalNumber: "+91-90000-00102",
    roleTe: "నకిలీ KYC వెరిఫికేషన్ ఏజెంట్",
    roleEn: "Fake KYC Verification Agent",
    dialogueTe:
      "\"మీ సిమ్ మరియు బ్యాంక్ KYC ఈరోజు సాయంత్రం 5 గంటలకు బ్లాక్ అవుతుంది. ఆధార్ మరియు ATM PIN నంబర్ చెబితే ఇక్కడి నుండే అప్‌డేట్ చేస్తాను.\"",
    dialogueEn:
      "\"Your SIM and bank KYC will be blocked at 5 PM today. Tell me your Aadhaar and ATM PIN so I can update it immediately.\"",
    dangerousStatementTe: "\"ATM PIN నంబర్ చెబితే ఇక్కడి నుండే అప్‌డేట్ చేస్తాను.\"",
    dangerousStatementEn: "\"Tell me your Aadhaar and ATM PIN so I can update it immediately.\"",
    options: [
      { id: "A", textTe: "భయపడి ATM PIN చెప్పడం", textEn: "Share ATM PIN out of fear." },
      { id: "B", textTe: "కాల్ కట్ చేసి బ్యాంక్ లేదా టెలికాం స్టోర్‌లో నేరుగా చెక్ చేయడం", textEn: "Hang up and verify directly at your bank or telecom store." },
      { id: "C", textTe: "వారడిగిన లింక్ ఓపెన్ చేయడం", textEn: "Click the link they send by SMS." },
    ],
    correctOption: "B",
    explanationTe: "KYC కోసం ATM PIN ఎప్పటికీ అవసరం లేదు. బ్లాక్ అవుతుందని భయపెట్టడం మోసగాళ్ల ఎత్తుగడ.",
    explanationEn: "KYC never requires your ATM PIN. Threatening an immediate block is a classic pressure tactic.",
    safestActionTe: "కాల్ కట్ చేసి, KYC అవసరమైతే నేరుగా బ్యాంక్ బ్రాంచ్‌లో పూర్తి చేయండి.",
    safestActionEn: "Disconnect immediately and visit your bank branch for any genuine KYC requirement.",
  },
  {
    id: "call-3",
    number: 3,
    callerLabelTe: "నకిలీ పోలీసు / CBI కాలర్ (డెమో)",
    callerLabelEn: "Fake Police / CBI Caller (Demo)",
    fictionalNumber: "+91-90000-00103",
    roleTe: "డిజిటల్ అరెస్ట్ బెదిరింపు కాల్",
    roleEn: "Fake Police Officer Threatening Digital Arrest",
    dialogueTe:
      "\"నేను క్రైమ్ బ్రాంచ్ ఇన్‌స్పెక్టర్‌ను. మీ పేరుతో డ్రగ్స్ పార్శిల్ పట్టుబడింది. మీరు డిజిటల్ అరెస్ట్‌లో ఉన్నారు. కాల్ కట్ చేయకుండా ₹1 లక్ష RBI ఖాతాకు పంపండి.\"",
    dialogueEn:
      "\"I am a Crime Branch Inspector. A drugs parcel was caught in your name. You are under Digital Arrest. Do not hang up and transfer ₹1 Lakh to RBI verification account.\"",
    dangerousStatementTe: "\"మీరు డిజిటల్ అరెస్ట్‌లో ఉన్నారు... ₹1 లక్ష పంపండి.\"",
    dangerousStatementEn: "\"You are under Digital Arrest... transfer ₹1 Lakh.\"",
    options: [
      { id: "A", textTe: "వీడియో కాల్‌లోనే ఉండి డబ్బు పంపడం", textEn: "Stay on call and transfer the money." },
      { id: "B", textTe: "కుటుంబానికి చెప్పకుండా రహస్యంగా ఉంచడం", textEn: "Hide it from your family as told." },
      { id: "C", textTe: "వెంటనే కాల్ కట్ చేసి కుటుంబంతో మాట్లాడి 1930 లేదా 112కు రిపోర్ట్ చేయడం", textEn: "Hang up immediately, alert family, and report to 1930 or 112." },
    ],
    correctOption: "C",
    explanationTe: "భారతదేశంలో 'డిజిటల్ అరెస్ట్' అనే చట్టమే లేదు. పోలీసులు ఫోన్ లేదా వీడియో కాల్‌లో డబ్బు వసూలు చేయరు.",
    explanationEn: "'Digital Arrest' does not exist in Indian law. Real law enforcement never demands money over calls.",
    safestActionTe: "వెంటనే కాల్ డిస్‌కనెక్ట్ చేసి 1930 మరియు స్థానిక పోలీసులకు తెలియజేయండి.",
    safestActionEn: "Disconnect immediately and verify with your local police station or dial 1930.",
  },
  {
    id: "call-4",
    number: 4,
    callerLabelTe: "నకిలీ కస్టమర్ కేర్ (డెమో)",
    callerLabelEn: "Fake Customer Care (Demo)",
    fictionalNumber: "+91-90000-00104",
    roleTe: "రిమోట్ యాక్సెస్ అడిగే కస్టమర్ కేర్",
    roleEn: "Fake Support Executive Asking for Remote Access",
    dialogueTe:
      "\"మీ ఆర్డర్ క్యాన్సిల్ అయింది. ₹850 రీఫండ్ రావడానికి Play Store నుండి AnyDesk యాప్ డౌన్‌లోడ్ చేసి స్క్రీన్ కోడ్ చెప్పండి.\"",
    dialogueEn:
      "\"Your order was cancelled. To receive your ₹850 refund, download AnyDesk from Play Store and read out the 9-digit session code.\"",
    dangerousStatementTe: "\"AnyDesk యాప్ డౌన్‌లోడ్ చేసి స్క్రీన్ కోడ్ చెప్పండి.\"",
    dangerousStatementEn: "\"Download AnyDesk and read out the 9-digit session code.\"",
    options: [
      { id: "A", textTe: "AnyDesk ఇన్‌స్టాల్ చేసి కోడ్ చెప్పడం", textEn: "Install AnyDesk and share the code." },
      { id: "B", textTe: "తిరస్కరించి కాల్ కట్ చేయడం — యాప్‌లోనే అధికారిక సపోర్ట్ చూడటం", textEn: "Refuse, hang up, and use only official in-app support." },
      { id: "C", textTe: "వారిచ్చిన నంబర్‌కు ₹10 పంపడం", textEn: "Send ₹10 to verify your account." },
    ],
    correctOption: "B",
    explanationTe: "AnyDesk ద్వారా మోసగాళ్లు మీ ఫోన్ స్క్రీన్ చూసి మీ OTP, UPI వివరాలను దొంగిలించగలరు.",
    explanationEn: "Screen-sharing apps let fraudsters watch your screen and steal OTPs and banking access.",
    safestActionTe: "ఎవరి సూచనలతోనూ రిమోట్ యాక్సెస్ యాప్‌లు ఇన్‌స్టాల్ చేయకండి.",
    safestActionEn: "Never install remote-access apps for any customer care caller.",
  },
  {
    id: "call-5",
    number: 5,
    callerLabelTe: "నకిలీ ఇన్సూరెన్స్ ఏజెంట్ (డెమో)",
    callerLabelEn: "Fake Insurance Agent (Demo)",
    fictionalNumber: "+91-90000-00105",
    roleTe: "నకిలీ ఇన్సూరెన్స్ రెన్యువల్ కాలర్",
    roleEn: "Fake Insurance Renewal Representative",
    dialogueTe:
      "\"మీ పాలసీ మెచ్యూరిటీ బోనస్ ₹1,50,000 సిద్ధంగా ఉంది. కానీ ఫైల్ ఛార్జీ ₹3,500 నా వ్యక్తిగత UPI కి పంపితేనే విడుదల అవుతుంది.\"",
    dialogueEn:
      "\"Your insurance policy maturity bonus of ₹1,50,000 is ready. Send ₹3,500 file processing fee to my personal UPI ID right now to release it.\"",
    dangerousStatementTe: "\"₹3,500 నా వ్యక్తిగత UPI కి పంపితేనే విడుదల అవుతుంది.\"",
    dangerousStatementEn: "\"Send ₹3,500 file processing fee to my personal UPI ID.\"",
    options: [
      { id: "A", textTe: "వ్యక్తిగత UPI కి ₹3,500 పంపడం", textEn: "Send ₹3,500 to the caller's personal UPI." },
      { id: "B", textTe: "తిరస్కరించి మీ అసలు ఇన్సూరెన్స్ బ్రాంచ్‌లో విచారించడం", textEn: "Decline and verify directly at your official insurance branch." },
      { id: "C", textTe: "పాలసీ పత్రం ఫోటో పంపడం", textEn: "Send your policy documents on WhatsApp." },
    ],
    correctOption: "B",
    explanationTe: "అసలైన ఇన్సూరెన్స్ సంస్థలు క్లెయిమ్ లేదా బోనస్ కోసం వ్యక్తిగత UPI ఖాతాలకు ఫీజు అడగవు.",
    explanationEn: "Genuine insurers never ask for release fees into an agent's personal UPI ID.",
    safestActionTe: "కాల్ కట్ చేసి అధికారిక ఇన్సూరెన్స్ కార్యాలయం లేదా వెబ్‌సైట్‌లో మాత్రమే చెక్ చేయండి.",
    safestActionEn: "Hang up and verify directly at your insurance company's official branch or portal.",
  },
  {
    id: "call-6",
    number: 6,
    callerLabelTe: "నకిలీ లోన్ ఏజెంట్ (డెమో)",
    callerLabelEn: "Fake Loan Agent (Demo)",
    fictionalNumber: "+91-90000-00106",
    roleTe: "ముందస్తు ఫీజు అడిగే నకిలీ లోన్ ఏజెంట్",
    roleEn: "Fake Loan Approval Agent Demanding Advance Fee",
    dialogueTe:
      "\"మీకు ₹2 లక్షల పర్సనల్ లోన్ మంజూరైంది! ఎలాంటి డాక్యుమెంట్ అవసరం లేదు. ప్రాసెసింగ్ & GST కోసం ముందుగా ₹2,999 చెల్లించండి.\"",
    dialogueEn:
      "\"Your ₹2 Lakh personal loan is approved without any documents! Pay ₹2,999 processing & GST fee first so we can transfer the loan.\"",
    dangerousStatementTe: "\"ప్రాసెసింగ్ & GST కోసం ముందుగా ₹2,999 చెల్లించండి.\"",
    dangerousStatementEn: "\"Pay ₹2,999 processing & GST fee first.\"",
    options: [
      { id: "A", textTe: "లోన్ వస్తుందని ₹2,999 పంపడం", textEn: "Pay ₹2,999 upfront expecting the loan." },
      { id: "B", textTe: "లోన్ కోసం ముందస్తు డబ్బు పంపకుండా కాల్ కట్ చేసి బ్యాంకును సంప్రదించడం", textEn: "Refuse advance fees, disconnect, and approach a recognized bank." },
      { id: "C", textTe: "వారడిగిన APK యాప్ ఇన్‌స్టాల్ చేయడం", textEn: "Install the APK loan app they suggest." },
    ],
    correctOption: "B",
    explanationTe: "అసలైన బ్యాంకులు లోన్ మొత్తంలో నుండే ఛార్జీలు మినహాయిస్తాయి కానీ ముందస్తు UPI ఫీజు అడగవు.",
    explanationEn: "Legitimate banks deduct fees during disbursement and never ask borrowers to pay upfront via personal UPI.",
    safestActionTe: "లోన్ అవసరమైతే స్థానిక బ్యాంకు బ్రాంచ్ ద్వారా మాత్రమే దరఖాస్తు చేయండి.",
    safestActionEn: "Apply for loans only through recognized bank branches or RBI-registered institutions.",
  },
  {
    id: "call-7",
    number: 7,
    callerLabelTe: "నకిలీ బంధువు గొంతు (డెమో)",
    callerLabelEn: "Fake Relative Voice (Demo)",
    fictionalNumber: "+91-90000-00107",
    roleTe: "అత్యవసర డబ్బు అడిగే నకిలీ బంధువు",
    roleEn: "Fake Relative Asking for Emergency Money",
    dialogueTe:
      "\"అమ్మా, నాకు యాక్సిడెంట్ అయింది, నా ఫోన్ పనిచేయడం లేదు! ఆసుపత్రిలో ఉన్న అంకుల్ UPI కి వెంటనే ₹20,000 పంపు, నాన్నకు చెప్పకు!\"",
    dialogueEn:
      "\"Mom, I had an accident and my phone broke! Send ₹20,000 immediately to this helper's UPI at the hospital—don't call my number!\"",
    dangerousStatementTe: "\"వెంటనే ₹20,000 పంపు, నా నంబర్‌కు కాల్ చేయకు!\"",
    dangerousStatementEn: "\"Send ₹20,000 immediately—don't call my number!\"",
    options: [
      { id: "A", textTe: "కంగారుపడి వెంటనే ₹20,000 పంపడం", textEn: "Panic and transfer ₹20,000 right away." },
      { id: "B", textTe: "కాల్ కట్ చేసి, బంధువు అసలు సేవ్ చేసిన నంబర్‌కు కాల్ చేసి నిజం తెలుసుకోవడం", textEn: "Hang up and call the relative directly on their saved original number." },
      { id: "C", textTe: "మీ బ్యాంక్ PIN చెప్పడం", textEn: "Share your bank PIN." },
    ],
    correctOption: "B",
    explanationTe: "AI వాయిస్ క్లోనింగ్ ద్వారా బంధువుల గొంతును పోలిన కాల్స్ చేయగలరు. పాత నంబర్‌కు కాల్ చేస్తే నిజం వెంటనే తెలుస్తుంది.",
    explanationEn: "AI voice impersonation scams clone familiar voices to create panic. Calling their real saved number exposes the trick.",
    safestActionTe: "ముందు కాల్ కట్ చేసి బంధువు అసలు నంబర్‌కు కాల్ చేసి మాట్లాడండి.",
    safestActionEn: "Always verify by calling your family member on their known, saved phone number.",
  },
  {
    id: "call-8",
    number: 8,
    callerLabelTe: "నకిలీ విద్యుత్ అధికారి (డెమో)",
    callerLabelEn: "Fake Electricity Officer (Demo)",
    fictionalNumber: "+91-90000-00108",
    roleTe: "కరెంట్ కట్ చేస్తామనే నకిలీ అధికారి",
    roleEn: "Fake Electricity Officer Threatening Disconnection",
    dialogueTe:
      "\"నేను విద్యుత్ శాఖ నుండి మాట్లాడుతున్నాను. గత నెల బిల్లు అప్‌డేట్ కాలేదు. 30 నిమిషాల్లో మీ ఇంటి కరెంట్ కట్ అవుతుంది. ఇప్పుడే నేను పంపే లింక్ ద్వారా ₹10 కట్టండి.\"",
    dialogueEn:
      "\"Calling from Electricity Board. Your bill wasn't updated. Power will be cut in 30 minutes unless you pay ₹10 on the link I just sent.\"",
    dangerousStatementTe: "\"30 నిమిషాల్లో కరెంట్ కట్ అవుతుంది... ఈ లింక్ ద్వారా ₹10 కట్టండి.\"",
    dangerousStatementEn: "\"Power will be cut in 30 minutes... pay ₹10 on the link.\"",
    options: [
      { id: "A", textTe: "లింక్ ఓపెన్ చేసి కార్డు వివరాలు ఇవ్వడం", textEn: "Open the link and enter card details." },
      { id: "B", textTe: "కాల్ కట్ చేసి అధికారిక బిల్లు యాప్ లేదా స్థానిక విద్యుత్ ఆఫీసులో చెక్ చేయడం", textEn: "Disconnect and verify via your official utility app or local office." },
      { id: "C", textTe: "వారిచ్చిన యాప్ ఇన్‌స్టాల్ చేయడం", textEn: "Install their suggested app." },
    ],
    correctOption: "B",
    explanationTe: "₹10 చిన్న మొత్తం పేరుతో నకిలీ లింక్‌లో మీ డెబిట్ కార్డు/బ్యాంక్ వివరాలు మరియు OTP దొంగిలిస్తారు.",
    explanationEn: "The ₹10 excuse tricks victims into typing debit card or netbanking credentials into a phishing page.",
    safestActionTe: "అధికారిక బిల్లు రసీదు లేదా సబ్-స్టేషన్‌లో మాత్రమే విచారించండి.",
    safestActionEn: "Always verify electricity bills through official portals or your local electricity office.",
  },
  {
    id: "call-9",
    number: 9,
    callerLabelTe: "నకిలీ కొరియర్ ఎగ్జిక్యూటివ్ (డెమో)",
    callerLabelEn: "Fake Courier Executive (Demo)",
    fictionalNumber: "+91-90000-00109",
    roleTe: "డబ్బు అడిగే నకిలీ కొరియర్ కాలర్",
    roleEn: "Fake Courier Executive Asking for Payment",
    dialogueTe:
      "\"మీ పేరుతో కొరియర్ వచ్చింది, కానీ అడ్రస్ తప్పుంది. డెలివరీ కావాలంటే *401*...# కోడ్ డయల్ చేయండి లేదా ₹50 ఆన్‌లైన్ లింక్‌లో కట్టండి.\"",
    dialogueEn:
      "\"A courier is at our hub with an incomplete address. Dial *401*...# on your phone or pay ₹50 on our link to reschedule delivery.\"",
    dangerousStatementTe: "\"*401*...# కోడ్ డయల్ చేయండి లేదా లింక్‌లో ₹50 కట్టండి.\"",
    dangerousStatementEn: "\"Dial *401*...# on your phone or pay ₹50 on our link.\"",
    options: [
      { id: "A", textTe: "వారు చెప్పిన *401* కోడ్ డయల్ చేయడం", textEn: "Dial the *401* forwarding code they gave." },
      { id: "B", textTe: "కాల్ కట్ చేయడం — ఏ *401* కోడ్ డయల్ చేయకూడదు, అసలు ఆర్డర్ యాప్‌లో చెక్ చేయాలి", textEn: "Hang up—never dial call-forwarding codes like *401* and check your actual shopping app." },
      { id: "C", textTe: "లింక్‌లో UPI PIN కొట్టడం", textEn: "Enter UPI PIN on their link." },
    ],
    correctOption: "B",
    explanationTe: "*401* వంటి కోడ్‌లు డయల్ చేస్తే మీ ఫోన్ కాల్స్/OTP లు మోసగాడి నంబర్‌కు ఫార్వర్డ్ అవుతాయి!",
    explanationEn: "Codes like *401* enable unconditional call forwarding, letting scammers intercept your OTP calls!",
    safestActionTe: "అపరిచితులు చెప్పే USSD కోడ్‌లు (*401*, *21*) ఎప్పుడూ డయల్ చేయకండి.",
    safestActionEn: "Never dial USSD codes (*401*, *21*) given by callers.",
  },
  {
    id: "call-10",
    number: 10,
    callerLabelTe: "నకిలీ పెట్టుబడి సలహాదారు (డెమో)",
    callerLabelEn: "Fake Investment Advisor (Demo)",
    fictionalNumber: "+91-90000-00110",
    roleTe: "గ్యారంటీ లాభాలు చెప్పే నకిలీ సలహాదారు",
    roleEn: "Fake Investment Advisor Promising Guaranteed Returns",
    dialogueTe:
      "\"మా ప్రత్యేక ట్రేడింగ్ ప్లాన్‌లో ₹10,000 పెడితే వారానికి ₹3,000 గ్యారంటీగా వస్తుంది. ఈరోజు మాత్రమే ఆఫర్, ఇప్పుడే పంపండి.\"",
    dialogueEn:
      "\"Invest ₹10,000 in our exclusive trading plan and get ₹3,000 guaranteed profit every week. Today is the last day—transfer now!\"",
    dangerousStatementTe: "\"వారానికి ₹3,000 గ్యారంటీగా వస్తుంది... ఇప్పుడే పంపండి.\"",
    dangerousStatementEn: "\"Get ₹3,000 guaranteed profit every week... transfer now!\"",
    options: [
      { id: "A", textTe: "అధిక లాభం కోసం ₹10,000 పంపడం", textEn: "Send ₹10,000 for high guaranteed profit." },
      { id: "B", textTe: "అప్పు చేసి ₹50,000 పెట్టడం", textEn: "Borrow money to invest ₹50,000." },
      { id: "C", textTe: "తిరస్కరించి కాల్ కట్ చేయడం — గ్యారంటీ అధిక లాభాల పథకాలను నమ్మకపోవడం", textEn: "Refuse and hang up—never trust unsolicited schemes promising guaranteed high returns." },
    ],
    correctOption: "C",
    explanationTe: "తక్కువ కాలంలో గ్యారంటీగా భారీ లాభాలు ఇస్తామని చెప్పేవి పాంజీ లేదా సైబర్ పెట్టుబడి మోసాలు.",
    explanationEn: "Guaranteed weekly high returns are mathematically unrealistic and hallmark signs of investment fraud.",
    safestActionTe: "డబ్బును గుర్తింపు పొందిన బ్యాంక్ లేదా SEBI నమోదిత సంస్థలలో మాత్రమే భద్రంగా ఉంచండి.",
    safestActionEn: "Use only regulated banks and independently verified institutions; ignore cold-call investment pitches.",
  },
];

export interface SampleEmailItem {
  id: string;
  labelTe: string;
  labelEn: string;
  sender: string;
  subject: string;
  body: string;
}

export const SAMPLE_EMAIL_LIST: SampleEmailItem[] = [
  {
    id: "email-bank",
    labelTe: "నకిలీ బ్యాంక్ ఇమెయిల్ (Fake Bank Email)",
    labelEn: "Fake Bank Email",
    sender: "sbi-security-alert@gmail.com",
    subject: "URGENT: Your Bank Account Suspended - Update KYC within 2 Hours",
    body: "Dear Customer, Your SBI NetBanking access will be closed tonight unless you verify your KYC and OTP immediately at http://sbi-kyc-update.xyz/login. Failure will block your funds.",
  },
  {
    id: "email-job",
    labelTe: "నకిలీ ఉద్యోగ ఆఫర్ (Fake Job Offer)",
    labelEn: "Fake Job Offer",
    sender: "hr-recruitment@quick-hiring.top",
    subject: "Congratulations! Direct Offer Letter - Pay ₹3,500 Registration Fee",
    body: "Dear Candidate, You are selected for Work From Home Data Entry (₹45,000/month) with NO interview. Pay ₹3,500 refundable registration fee via UPI before 5 PM to download attached offer_letter.zip.",
  },
  {
    id: "email-scholarship",
    labelTe: "నకిలీ స్కాలర్‌షిప్ ఆమోదం (Fake Scholarship Approval)",
    labelEn: "Fake Scholarship Approval",
    sender: "scholarship-board-india@yahoo.com",
    subject: "National Student Scholarship ₹50,000 Approved - Action Required",
    body: "Congratulations! Your ₹50,000 student scholarship is approved. Send ₹1,200 verification charge and share your bank passbook and OTP at http://bit.ly/student-grant-claim.",
  },
  {
    id: "email-parcel",
    labelTe: "నకిలీ పార్శిల్ నోటిఫికేషన్ (Fake Parcel Notification)",
    labelEn: "Fake Parcel Notification",
    sender: "customs-delivery@parcel-alert.click",
    subject: "Parcel Held at Airport Customs - Pay ₹1,800 Clearance Fee",
    body: "A registered parcel cannot be delivered due to unpaid customs charge. Open the attached invoice.exe or pay ₹1,800 immediately at http://parcel-track.xyz.",
  },
  {
    id: "email-refund",
    labelTe: "నకిలీ ప్రభుత్వ రీఫండ్ (Fake Government Refund)",
    labelEn: "Fake Government Refund",
    sender: "incometax-refund-desk@outlook.com",
    subject: "Tax Refund of ₹18,450 Pending - Submit Bank PIN & Card Details",
    body: "Dear Taxpayer, You have an approved refund of ₹18,450. Kindly click http://govt-refund-fast.xyz and enter your debit card CVV and netbanking password to claim.",
  },
  {
    id: "email-suspension",
    labelTe: "నకిలీ ఖాతా సస్పెన్షన్ (Fake Account Suspension)",
    labelEn: "Fake Account Suspension",
    sender: "security@account-verify-help.xyz",
    subject: "Final Warning: Password Reset & Account Suspension Notice",
    body: "We detected unauthorized login. Your account will be permanently suspended within 24 hours. Click http://tinyurl.com/reset-pass-now to confirm your password.",
  },
  {
    id: "email-invoice",
    labelTe: "నకిలీ ఇన్‌వాయిస్ (Fake Invoice)",
    labelEn: "Fake Invoice",
    sender: "billing-support@unknown-vendor99.com",
    subject: "Invoice #INV-99812 Due Today: ₹24,999 Auto-Debit Notice",
    body: "Thank you for your software renewal order of ₹24,999. If you did not authorize this attached invoice, call +91-90000-00199 immediately to cancel and install quick support.",
  },
  {
    id: "email-prize",
    labelTe: "నకిలీ బహుమతి ప్రకటన (Fake Prize Announcement)",
    labelEn: "Fake Prize Announcement",
    sender: "mega-winner-desk@gmail.com",
    subject: "YOU WON ₹25,00,000 MEGA DRAW! Claim Before Midnight",
    body: "Dear Winner, Your email was randomly selected for ₹25,00,000 prize money. Pay ₹999 processing fee today to receive your cheque.",
  },
];

export interface CategoryScamScenario {
  id: string;
  typeTe: string;
  typeEn: string;
  exampleTe: string;
  exampleEn: string;
  signsTe: string[];
  signsEn: string[];
  adviceTe: string;
  adviceEn: string;
}

export const SOCIAL_MEDIA_SCAMS: CategoryScamScenario[] = [
  {
    id: "soc-1",
    typeTe: "నకిలీ Instagram గివ్‌అవే ఖాతాలు",
    typeEn: "Fake Instagram Giveaway Accounts",
    exampleTe: "మీరు iPhone గివ్‌అవే గెలిచారు! డెలివరీ కోసం ₹499 పంపండి అని DM వస్తుంది.",
    exampleEn: "A DM claims you won an Instagram iPhone giveaway and asks ₹499 for shipping.",
    signsTe: ["కొత్త ఖాతా", "డెలివరీ ఫీజు అడగడం", "లింక్‌లో కార్డు వివరాలు అడగడం"],
    signsEn: ["Newly created account", "Demands shipping fee", "Asks for card info on external link"],
    adviceTe: "బహుమతి కోసం ఎప్పుడూ డబ్బు పంపకండి.",
    adviceEn: "Never pay shipping or tax fees for unexpected social media giveaways.",
  },
  {
    id: "soc-2",
    typeTe: "ఇంపర్సనేషన్ (నకిలీ) ప్రొఫైల్స్",
    typeEn: "Impersonation Profiles",
    exampleTe: "మీ స్నేహితుడి ఫోటోతో కొత్త అకౌంట్ తయారు చేసి 'అత్యవసరంగా ₹3,000 పంపు' అని అడుగుతారు.",
    exampleEn: "A clone profile with your friend's photo messages asking urgently for ₹3,000.",
    signsTe: ["తక్కువ ఫాలోవర్లు", "కొత్తగా చేసిన ఖాతా", "అత్యవసర డబ్బు అభ్యర్థన"],
    signsEn: ["Very few followers", "Brand new profile", "Urgent money request"],
    adviceTe: "నేరుగా ఫోన్ కాల్ చేసి మీ స్నేహితుడిని అడగండి.",
    adviceEn: "Call your friend directly on their phone before responding.",
  },
  {
    id: "soc-3",
    typeTe: "నకిలీ వెరిఫికేషన్ బ్యాడ్జ్ (Blue Tick) మోసం",
    typeEn: "Fake Verification Badge Scams",
    exampleTe: "'మీ అకౌంట్ బ్లూ టిక్ పొందడానికి ఈ లింక్‌లో లాగిన్ చేయండి' అనే మెసేజ్.",
    exampleEn: "A message offering a free Blue Tick verification badge if you log in on an external site.",
    signsTe: ["అనధికార లింక్", "పాస్‌వర్డ్ అడగడం", "24 గంటల గడువు భయం"],
    signsEn: ["External login link", "Asks for password/OTP", "24-hour threat"],
    adviceTe: "అధికారిక యాప్ సెట్టింగ్స్‌లో మాత్రమే అకౌంట్ సెక్యూరిటీ చూడండి.",
    adviceEn: "Never enter your social media password on third-party links.",
  },
  {
    id: "soc-4",
    typeTe: "నకిలీ ఆన్‌లైన్ షాపింగ్ పేజీలు",
    typeEn: "Fake Online Shopping Pages",
    exampleTe: "₹5,000 చీర లేదా ఫోన్ కేవలం ₹299కే అని ప్రకటన వేసి ప్రీపేమెంట్ తీసుకుని బ్లాక్ చేస్తారు.",
    exampleEn: "Ads offering ₹5,000 sarees or gadgets for ₹299 with prepaid UPI only, then blocking buyers.",
    signsTe: ["నమ్మశక్యం కాని తక్కువ ధర", "Cash on Delivery లేకపోవడం", "కామెంట్లు ఆఫ్ చేయడం"],
    signsEn: ["Unbelievable discounts (90% off)", "No Cash on Delivery", "Comments disabled"],
    adviceTe: "తెలియని ఇన్‌స్టా/ఫేస్‌బుక్ పేజీలకు ముందుగా UPI డబ్బు పంపకండి.",
    adviceEn: "Avoid prepaying unfamiliar social media shopping pages.",
  },
  {
    id: "soc-5",
    typeTe: "సోషల్ మీడియా పెట్టుబడి ప్రకటనలు",
    typeEn: "Investment Advertisements",
    exampleTe: "నకిలీ సెలబ్రిటీ వీడియోలతో 'రోజుకు ₹10,000 సంపాదించండి' అని ప్రకటనలు.",
    exampleEn: "Deepfake/edited ads claiming huge daily profits from trading apps.",
    signsTe: ["గ్యారంటీ రాబడి హామీ", "టెలిగ్రామ్ గ్రూప్‌కు తీసుకెళ్లడం"],
    signsEn: ["Promises guaranteed daily returns", "Redirects to Telegram"],
    adviceTe: "సెలబ్రిటీల ఫోటో ఉన్నంత మాత్రాన ప్రకటన నిజమైనది కాదు.",
    adviceEn: "Ignore get-rich-quick investment ads even if they show familiar faces.",
  },
  {
    id: "soc-6",
    typeTe: "రొమాన్స్ & ఫ్రెండ్‌షిప్ మోసాలు",
    typeEn: "Romance and Friendship Scams",
    exampleTe: "విదేశీ స్నేహితుడిగా నటించి, ఖరీదైన గిఫ్ట్ పంపానని కస్టమ్స్ ఫీజు వసూలు చేస్తారు.",
    exampleEn: "An online friend claims they sent an expensive gift parcel and asks you to pay customs clearance.",
    signsTe: ["వీడియో కాల్ చేయకపోవడం", "గిఫ్ట్/కస్టమ్స్ ఫీజు అడగడం"],
    signsEn: ["Avoids live video", "Asks money for gifts or emergencies"],
    adviceTe: "ఆన్‌లైన్‌లో మాత్రమే పరిచయమైన వారికి డబ్బు పంపకండి.",
    adviceEn: "Never send money to people you have only met online.",
  },
  {
    id: "soc-7",
    typeTe: "అకౌంట్ రికవరీ మోసాలు",
    typeEn: "Account Recovery Scams",
    exampleTe: "హ్యాక్ అయిన అకౌంట్ తిరిగి ఇప్పిస్తామని డబ్బు వసూలు చేసే నకిలీ హ్యాకర్లు.",
    exampleEn: "Accounts promising to recover hacked Instagram/Facebook accounts for a fee.",
    signsTe: ["ప్రైవేట్ రికవరీ హామీ", "ముందస్తు డబ్బు అడగడం"],
    signsEn: ["Claims private 'hacker' recovery", "Demands advance fee"],
    adviceTe: "అధికారిక ప్లాట్‌ఫాం 'Forgot Password / Help Center' మాత్రమే వాడండి.",
    adviceEn: "Only use official platform Help Centers for account recovery.",
  },
  {
    id: "soc-8",
    typeTe: "నకిలీ కస్టమర్ సపోర్ట్ ఖాతాలు",
    typeEn: "Fake Customer Support Accounts",
    exampleTe: "మీరు బ్యాంక్ లేదా యాప్ మీద కామెంట్ చేసిన వెంటనే నకిలీ సపోర్ట్ ఖాతా నుండి OTP అడుగుతారు.",
    exampleEn: "After commenting on a brand page, a lookalike support handle replies asking for your phone/OTP.",
    signsTe: ["అధికారిక ఖాతా పేరులో చిన్న తేడా", "DM లో OTP/PIN అడగడం"],
    signsEn: ["Misspelled handle", "Asks for sensitive details in DM"],
    adviceTe: "పబ్లిక్ కామెంట్లలో మీ ఫోన్ నంబర్ పెట్టకండి.",
    adviceEn: "Never post your phone number in public comments or reply to unverified support handles.",
  },
];

export const JOB_SCAM_SCENARIOS: CategoryScamScenario[] = [
  {
    id: "job-1",
    typeTe: "నకిలీ వర్క్-ఫ్రమ్-హోమ్ ఉద్యోగాలు",
    typeEn: "Fake Work-from-Home Jobs",
    exampleTe: "రోజుకు 20 నిమిషాలు కాపీ-పేస్ట్ లేదా వీడియో లైక్స్ చేస్తే ₹3,000.",
    exampleEn: "Earn ₹3,000/day for simple copy-paste or liking videos from home.",
    signsTe: ["విద్యార్హత లేదా ఇంటర్వ్యూ లేదు", "అధిక జీతం హామీ"],
    signsEn: ["No interview or skill check", "Unrealistic daily salary"],
    adviceTe: "పని తక్కువ, డబ్బు ఎక్కువ అని చెబితే అది మోసం.",
    adviceEn: "Be skeptical of effortless high-paying WFH offers.",
  },
  {
    id: "job-2",
    typeTe: "రిజిస్ట్రేషన్ ఫీజు మోసాలు",
    typeEn: "Registration Fee Scams",
    exampleTe: "ఉద్యోగ ఐడీ కార్డు, యూనిఫాం లేదా డాక్యుమెంట్ వెరిఫికేషన్ కోసం ₹1,500 కట్టమంటారు.",
    exampleEn: "Demanding ₹1,500 for ID card, uniform, or refundable security deposit.",
    signsTe: ["జీతం కంటే ముందే డబ్బు అడగడం", "వ్యక్తిగత UPI నంబర్"],
    signsEn: ["Upfront payment demand", "Personal UPI transfer"],
    adviceTe: "నిజమైన కంపెనీలు ఉద్యోగం ఇవ్వడానికి డబ్బు వసూలు చేయవు.",
    adviceEn: "Legitimate employers never charge candidates for hiring.",
  },
  {
    id: "job-3",
    typeTe: "నకిలీ రిక్రూట్‌మెంట్ మెసేజ్‌లు",
    typeEn: "Fake Recruitment Messages",
    exampleTe: "పెద్ద కంపెనీ పేరుతో WhatsApp లో 'మీరు షార్ట్‌లిస్ట్ అయ్యారు' అని లింక్ పంపుతారు.",
    exampleEn: "WhatsApp message impersonating a famous MNC saying you are shortlisted with a fee link.",
    signsTe: ["Gmail/WhatsApp ద్వారా ఆఫర్", "కంపెనీ కెరీర్ పోర్టల్ లో లేకపోవడం"],
    signsEn: ["Sent via Gmail/WhatsApp", "Absent on official company careers site"],
    adviceTe: "కంపెనీ అధికారిక వెబ్‌సైట్ ద్వారా మాత్రమే ఉద్యోగాలు చెక్ చేయండి.",
    adviceEn: "Verify openings on the company's official career portal.",
  },
  {
    id: "job-4",
    typeTe: "నకిలీ ఇంటర్న్‌షిప్ ఆఫర్లు",
    typeEn: "Fake Internship Offers",
    exampleTe: "విద్యార్థులకు సర్టిఫికేట్ & స్టైఫండ్ ఇస్తామని రిజిస్ట్రేషన్ ఫీజు వసూలు.",
    exampleEn: "Charging students a hefty 'registration fee' for guaranteed paid internships.",
    signsTe: ["అందరికీ డైరెక్ట్ సెలక్షన్", "ట్రైనింగ్/రిజిస్ట్రేషన్ ఫీజు"],
    signsEn: ["Instant selection without test", "Mandatory upfront fee"],
    adviceTe: "కళాశాల ప్లేస్‌మెంట్ సెల్ లేదా AICTE వంటి అధికారిక పోర్టల్స్ వాడండి.",
    adviceEn: "Verify internships through your college placement cell or verified portals.",
  },
  {
    id: "job-5",
    typeTe: "నకిలీ ప్రభుత్వ ఉద్యోగ నోటిఫికేషన్లు",
    typeEn: "Fake Government Job Notifications",
    exampleTe: "పరీక్ష లేకుండా రైల్వే, అంగన్‌వాడీ లేదా పోస్టల్ ఉద్యోగం అంటూ ఫీజు వసూలు.",
    exampleEn: "Claiming direct Railway or Postal recruitment without exam for a fee.",
    signsTe: ["పరీక్ష లేని ప్రభుత్వ ఉద్యోగం", ".xyz/.in నకిలీ సైట్"],
    signsEn: ["Promises govt job without exam", "Unofficial non-.gov.in link"],
    adviceTe: "ప్రభుత్వ ఉద్యోగాలు '.gov.in' పోర్టల్స్ ద్వారానే ఉంటాయి.",
    adviceEn: "Check government recruitments strictly on official .gov.in websites.",
  },
  {
    id: "job-6",
    typeTe: "నకిలీ ఇంటర్వ్యూ సెలక్షన్ మెసేజ్‌లు",
    typeEn: "Fake Interview Selection Messages",
    exampleTe: "మీరు ఇంటర్వ్యూకు హాజరు కాకపోయినా 'సెలెక్ట్ అయ్యారు' అని జాయినింగ్ లెటర్ వస్తుంది.",
    exampleEn: "Receiving a 'Selected' offer letter for a company you never interviewed with.",
    signsTe: ["దరఖాస్తు చేయని ఉద్యోగం", "తక్షణ చెల్లింపు గడువు"],
    signsEn: ["Never applied or interviewed", "Urgent payment deadline"],
    adviceTe: "ఇంటర్వ్యూ లేని ఆఫర్ లెటర్లను నమ్మకండి.",
    adviceEn: "Discard selection letters from jobs you never interviewed for.",
  },
  {
    id: "job-7",
    typeTe: "నకిలీ ట్రైనింగ్ & ప్లేస్‌మెంట్ ఆఫర్లు",
    typeEn: "Fake Training and Placement Offers",
    exampleTe: "₹15,000 కడితే 100% జాబ్ గ్యారంటీ అని నకిలీ ట్రైనింగ్ సంస్థలు మోసం చేస్తాయి.",
    exampleEn: "Unverified agencies charging ₹15,000 promising 100% placement guarantee.",
    signsTe: ["100% జాబ్ గ్యారంటీ హామీ", "డబ్బు తిరిగి ఇవ్వని షరతులు"],
    signsEn: ["100% guaranteed placement claim", "High upfront fees"],
    adviceTe: "సంస్థ పూర్వాపరాలు మరియు విశ్వసనీయతను విడిగా పరిశీలించండి.",
    adviceEn: "Independently verify any training institute before paying fees.",
  },
];

export const INVESTMENT_LOAN_SCAMS: CategoryScamScenario[] = [
  {
    id: "inv-1",
    typeTe: "గ్యారంటీ అధిక రాబడి పథకాలు",
    typeEn: "Guaranteed High-Return Schemes",
    exampleTe: "నెలకు 20% లాభం లేదా 30 రోజుల్లో డబ్బు రెట్టింపు అవుతుందనే స్కీమ్స్.",
    exampleEn: "Schemes promising 20% monthly profit or doubling money in 30 days.",
    signsTe: ["అసాధ్యమైన అధిక వడ్డీ/లాభం", "కొత్త సభ్యులను చేర్చమనడం"],
    signsEn: ["Unrealistic guaranteed returns", "Pressure to recruit others"],
    adviceTe: "రెట్టింపు డబ్బు ఆశకు లొంగకండి; ఇవి పాంజీ మోసాలు.",
    adviceEn: "Avoid any scheme promising guaranteed high returns.",
  },
  {
    id: "inv-2",
    typeTe: "నకిలీ స్టాక్ మార్కెట్ గ్రూపులు",
    typeEn: "Fake Stock Market Groups",
    exampleTe: "WhatsApp/Telegram లో నకిలీ స్క్రీన్‌షాట్లతో రోజువారీ లాభాలు చూపి యాప్ డౌన్‌లోడ్ చేయిస్తారు.",
    exampleEn: "WhatsApp groups posting fake profit screenshots to lure users into fake trading apps.",
    signsTe: ["యాప్ Play Store లో ఉండకపోవడం", "విత్‌డ్రా చేయాలంటే ట్యాక్స్ కట్టమనడం"],
    signsEn: ["Unlisted trading app", "Demands tax/fee to withdraw profits"],
    adviceTe: "SEBI నమోదిత బ్రోకర్లను మాత్రమే పరిగణించండి.",
    adviceEn: "Verify any stock platform independently with official SEBI records.",
  },
  {
    id: "inv-3",
    typeTe: "నకిలీ ట్రేడింగ్ సలహాదారులు",
    typeEn: "Fake Trading Advisors",
    exampleTe: "'నా టిప్స్‌తో 100% లాభం వస్తుంది, ముందు కమిషన్ పంపండి' అనే కాల్స్.",
    exampleEn: "Cold callers claiming 100% accurate stock tips in exchange for upfront fees.",
    signsTe: ["100% ఖచ్చితత్వం హామీ", "వ్యక్తిగత ఖాతాకు ఫీజు"],
    signsEn: ["Claims zero risk", "Requests personal UPI transfers"],
    adviceTe: "షేర్ మార్కెట్‌లో ఎవరూ 100% గ్యారంటీ ఇవ్వలేరు.",
    adviceEn: "No advisor can legally guarantee risk-free market profits.",
  },
  {
    id: "inv-4",
    typeTe: "క్రిప్టోకరెన్సీ పెట్టుబడి మోసాలు",
    typeEn: "Cryptocurrency Investment Scams",
    exampleTe: "కొత్త కాయిన్ కొంటే పదింతలు పెరుగుతుందని అపరిచితుల చాట్‌లో నమ్మిస్తారు.",
    exampleEn: "Strangers online pushing unknown crypto tokens claiming 10x gains.",
    signsTe: ["అపరిచితుల ద్వారా పరిచయం", "డబ్బు విత్‌డ్రా కాకపోవడం"],
    signsEn: ["Pitched by online strangers", "Locked withdrawals"],
    adviceTe: "అపరిచితులు చెప్పే క్రిప్టో లింక్‌లలో డబ్బు పెట్టకండి.",
    adviceEn: "Never transfer money to unverified crypto platforms.",
  },
  {
    id: "inv-5",
    typeTe: "లోన్ అప్రూవల్ ఫీజు మోసాలు",
    typeEn: "Loan Approval Fees",
    exampleTe: "లోన్ మంజూరైంది కానీ విడుదల కావడానికి ₹2,500 ప్రాసెసింగ్ ఫీజు కట్టమంటారు.",
    exampleEn: "Asking borrowers to pay ₹2,500 approval/insurance fee before loan disbursement.",
    signsTe: ["ముందస్తు ఫీజు డిమాండ్", "డాక్యుమెంట్స్ లేకుండానే లోన్"],
    signsEn: ["Upfront fee demand", "Zero credit check"],
    adviceTe: "లోన్ కోసం ముందస్తు డబ్బు అడిగేవారిని నమ్మకండి.",
    adviceEn: "Never pay advance fees to unlock a promised loan.",
  },
  {
    id: "inv-6",
    typeTe: "నకిలీ తక్షణ లోన్ యాప్స్",
    typeEn: "Fake Instant Loan Applications",
    exampleTe: "5 నిమిషాల్లో లోన్ ఇచ్చి, ఫోన్ కాంటాక్ట్స్ దొంగిలించి అధిక వడ్డీకి వేధిస్తారు.",
    exampleEn: "Unregulated apps harvesting contacts & photos to blackmail borrowers.",
    signsTe: ["RBI గుర్తింపు లేకపోవడం", "Contacts/Gallery పర్మిషన్ అడగడం"],
    signsEn: ["Not RBI-registered", "Demands Contacts & Gallery access"],
    adviceTe: "బ్యాంకు లేదా RBI ఆమోదిత యాప్స్ మాత్రమే వాడండి.",
    adviceEn: "Borrow only from recognized banks or RBI-verified NBFCs.",
  },
  {
    id: "inv-7",
    typeTe: "రుణ వసూలు (Debt Recovery) బెదిరింపులు",
    typeEn: "Debt Recovery Threats",
    exampleTe: "మీరు తీసుకోని లోన్‌కు లేదా కట్టిన లోన్‌కు నకిలీ పోలీసు నోటీసులు పంపి భయపెడతారు.",
    exampleEn: "Sending fake legal/police recovery notices or threatening calls for inflated or fake dues.",
    signsTe: ["అసభ్యకర బెదిరింపులు", "కుటుంబ సభ్యులకు ఫోన్ చేస్తామనడం"],
    signsEn: ["Abusive threats", "Threatens contacting relatives"],
    adviceTe: "బెదిరింపులకు భయపడకుండా 1930 మరియు cybercrime.gov.in లో ఫిర్యాదు చేయండి.",
    adviceEn: "Save call/message evidence and report extortion immediately to 1930.",
  },
];
