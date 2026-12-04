export interface SafetyTipGroup {
  id: "women" | "children" | "seniors";
  titleTe: string;
  titleEn: string;
  subtitleTe: string;
  subtitleEn: string;
  helplineNumber: string;
  helplineLabelTe: string;
  helplineLabelEn: string;
  cards: {
    headingTe: string;
    headingEn: string;
    pointsTe: string[];
    pointsEn: string[];
  }[];
}

export const PERSONAL_SAFETY_GROUPS: SafetyTipGroup[] = [
  {
    id: "women",
    titleTe: "మహిళల భద్రత",
    titleEn: "Women's Safety",
    subtitleTe: "అత్యవసర సహాయం, సురక్షిత ప్రయాణం మరియు ఆన్‌లైన్ వేధింపుల నివారణ.",
    subtitleEn: "Emergency assistance, safe travel practices, and protection against online harassment.",
    helplineNumber: "181",
    helplineLabelTe: "మహిళా హెల్ప్‌లైన్ 181 / అత్యవసరం 112",
    helplineLabelEn: "Women Helpline 181 / Emergency 112",
    cards: [
      {
        headingTe: "అత్యవసర సహాయం & SOS అలవాట్లు",
        headingEn: "Emergency Assistance & SOS Habits",
        pointsTe: [
          "మీ ఫోన్‌లో 112, 181 మరియు కుటుంబ సభ్యుల నంబర్లను స్పీడ్ డయల్‌లో సేవ్ చేయండి.",
          "ఆపద సమయంలో ఫోన్ పవర్ బటన్‌ను 3–5 సార్లు త్వరగా నొక్కితే SOS అత్యవసర కాల్ వెళ్తుంది.",
          "రాత్రిపూట లేదా కొత్త ప్రదేశానికి ప్రయాణించే ముందు విశ్వసనీయ కుటుంబ సభ్యులతో లైవ్ లొకేషన్ షేర్ చేయండి.",
        ],
        pointsEn: [
          "Save 112, 181, and trusted family contacts on speed dial.",
          "Enable phone SOS shortcut (pressing power button 3–5 times alerts emergency services).",
          "Share live location with trusted family members when travelling alone or late.",
        ],
      },
      {
        headingTe: "సురక్షిత ప్రయాణ నియమాలు",
        headingEn: "Safe Travel Practices",
        pointsTe: [
          "ఆటో లేదా బస్సులో ఎక్కేటప్పుడు వాహన నంబర్ ఫోటో తీసి కుటుంబ గ్రూప్‌కు పంపండి.",
          "నిర్మానుష్య లేదా వెలుతురు లేని దారుల కంటే ప్రధాన రహదారులు, జనసంచారం ఉన్న మార్గాలను ఎంచుకోండి.",
          "అనుమానాస్పద ప్రవర్తన కనిపిస్తే వెంటనే పబ్లిక్ ప్రదేశంలోకి వెళ్లి 112 లేదా 181కు కాల్ చేయండి.",
        ],
        pointsEn: [
          "Note or share vehicle/auto registration numbers with family before starting a trip.",
          "Prefer well-lit main roads and populated stops over isolated shortcuts.",
          "If someone follows or threatens you, move to a crowded place and dial 112 or 181.",
        ],
      },
      {
        headingTe: "ఆన్‌లైన్ వేధింపులు & బ్లాక్‌మెయిల్ నివారణ",
        headingEn: "Harassment Reporting & Online Privacy",
        pointsTe: [
          "మీ వ్యక్తిగత ఫోటోలను సోషల్ మీడియాలో Public కాకుండా Friends/Private సెట్టింగ్‌లో ఉంచండి.",
          "తెలియని వారి నుండి అసభ్యకర మెసేజ్‌లు, మార్ఫింగ్ బెదిరింపులు వస్తే భయపడకండి — స్క్రీన్‌షాట్ తీసుకోండి.",
          "వెంటనే cybercrime.gov.in (Women/Child section) మరియు 181 / 1930లో ఫిర్యాదు చేయండి.",
        ],
        pointsEn: [
          "Keep social media profiles private and avoid sharing personal photos publicly.",
          "Do not give in to blackmail or morphed photo threats; save screenshots as evidence.",
          "Report online stalking or harassment at cybercrime.gov.in and call 181 or 1930.",
        ],
      },
    ],
  },
  {
    id: "children",
    titleTe: "పిల్లల భద్రత",
    titleEn: "Children's Safety",
    subtitleTe: "సైబర్ బుల్లియింగ్, ఆన్‌లైన్ అపరిచితుల ప్రమాదాలు మరియు సోషల్ మీడియా ప్రైవసీ.",
    subtitleEn: "Cyberbullying awareness, online stranger safety, and child helpline support.",
    helplineNumber: "1098",
    helplineLabelTe: "చైల్డ్ హెల్ప్‌లైన్ 1098 (24×7)",
    helplineLabelEn: "Child Helpline 1098 (24×7)",
    cards: [
      {
        headingTe: "సైబర్ బుల్లియింగ్ (ఆన్‌లైన్ వేధింపులు) అవగాహన",
        headingEn: "Cyberbullying Awareness",
        pointsTe: [
          "ఆన్‌లైన్‌లో ఎవరైనా హేళన చేసినా, బెదిరించినా లేదా తప్పుడు మాటలు రాసినా తిరిగి వాదించకండి.",
          "ఆ మెసేజ్‌ల స్క్రీన్‌షాట్ తీసుకుని, ఖాతాను బ్లాక్ చేసి, వెంటనే తల్లిదండ్రులు లేదా ఉపాధ్యాయులకు చెప్పండి.",
          "పిల్లలు తప్పు చేసినట్లు భయపడకుండా పెద్దలతో మాట్లాడే వాతావరణం కుటుంబంలో ఉండాలి.",
        ],
        pointsEn: [
          "Never reply to hurtful, threatening, or bullying messages online.",
          "Take screenshots, block the sender, and immediately inform parents or teachers.",
          "Parents should encourage open conversation without blaming the child.",
        ],
      },
      {
        headingTe: "ఆన్‌లైన్ అపరిచితుల నుండి జాగ్రత్త",
        headingEn: "Online Stranger Safety",
        pointsTe: [
          "ఆన్‌లైన్ గేమ్స్, ఇన్‌స్టాగ్రామ్ లేదా వాట్సాప్‌లో పరిచయమైన అపరిచితులకు ఫోటోలు, స్కూల్ పేరు, ఇంటి చిరునామా చెప్పకండి.",
          "ఉచిత గేమ్ కాయిన్స్ లేదా బహుమతుల ఆశ చూపే లింక్‌లను క్లిక్ చేయకండి.",
          "ఆన్‌లైన్‌లో పరిచయమైన వ్యక్తులను తల్లిదండ్రుల అనుమతి లేకుండా ఎప్పుడూ కలవకండి.",
        ],
        pointsEn: [
          "Never share personal photos, school name, phone number, or home address in online games or chats.",
          "Avoid clicking links offering free game diamonds, coins, or skins.",
          "Never meet anyone met online without parents' knowledge and supervision.",
        ],
      },
      {
        headingTe: "సోషల్ మీడియా ప్రైవసీ & తల్లిదండ్రుల పర్యవేక్షణ",
        headingEn: "Social Media Privacy & Parental Guidance",
        pointsTe: [
          "పిల్లల ఫోన్‌లో పేరెంటల్ కంట్రోల్ (Google Family Link) మరియు సేఫ్ సెర్చ్ ఆన్ చేయండి.",
          "యాప్‌లలో 2-Step Verification ఆన్ చేసి, బలమైన పాస్‌వర్డ్‌లు వాడండి.",
          "ఏదైనా పిల్లల భద్రత సమస్య ఎదురైతే వెంటనే 1098 చైల్డ్ హెల్ప్‌లైన్‌కు కాల్ చేయండి.",
        ],
        pointsEn: [
          "Enable Parental Controls (e.g., Google Family Link) and SafeSearch on children's devices.",
          "Turn on Two-Factor Authentication and private account settings.",
          "Call 1098 (Childline) anytime a child faces exploitation, bullying, or danger.",
        ],
      },
    ],
  },
  {
    id: "seniors",
    titleTe: "సీనియర్ సిటిజన్ల (వృద్ధుల) భద్రత",
    titleEn: "Senior Citizens' Safety",
    subtitleTe: "పెన్షన్/బ్యాంక్ కాల్స్, డిజిటల్ చెల్లింపుల భద్రత మరియు కుటుంబ సహాయం.",
    subtitleEn: "Protection from fake bank/pension calls, impersonation scams, and family-assisted safety.",
    helplineNumber: "1930",
    helplineLabelTe: "సైబర్ మోసాలకు 1930 / అత్యవసరం 112",
    helplineLabelEn: "Cyber Fraud 1930 / Emergency 112",
    cards: [
      {
        headingTe: "నకిలీ బ్యాంక్ & పెన్షన్ కాల్స్ నుండి రక్షణ",
        headingEn: "Fake Bank & Pension Calls",
        pointsTe: [
          "మీ వృద్ధాప్య పెన్షన్ లేదా బ్యాంక్ KYC ఆగిపోతుందని ఫోన్‌లో OTP అడిగితే అది కచ్చితంగా మోసం.",
          "ప్రభుత్వ పథకాలు, పెన్షన్ లేదా ఆరోగ్య కార్డు పనులు నేరుగా గ్రామ సచివాలయం లేదా బ్యాంకులోనే చేయించండి.",
          "తెలియని నంబర్ల నుండి వచ్చే ఫోన్లలో బ్యాంక్ ఖాతా లేదా ఆధార్ నంబర్లు చెప్పకండి.",
        ],
        pointsEn: [
          "Any call demanding an OTP to keep your pension or bank account active is a scam.",
          "Handle pension, KYC, and government scheme updates directly at the bank or Grama Sachivalayam.",
          "Never read out Aadhaar, ATM, or bank account numbers to unknown callers.",
        ],
      },
      {
        headingTe: "సురక్షిత డిజిటల్ చెల్లింపులు & బెదిరింపు కాల్స్",
        headingEn: "Digital Payment & Impersonation Safety",
        pointsTe: [
          "మీ పిల్లల గొంతులా ఫోన్ చేసి 'యాక్సిడెంట్ అయింది డబ్బు పంపు' అంటే భయపడకండి — ముందు పిల్లల అసలు నంబర్‌కు కాల్ చేయండి.",
          "వీడియో కాల్‌లో పోలీసులు 'డిజిటల్ అరెస్ట్' చేశారని చెబితే నమ్మకండి, వెంటనే కాల్ కట్ చేయండి.",
          "పెద్ద మొత్తంలో డబ్బు పంపే ముందు రెండుసార్లు పేరు మరియు మొత్తం సరిచూసుకోండి.",
        ],
        pointsEn: [
          "If someone mimics your child's voice claiming an emergency, hang up and call your child's saved number.",
          "Never believe video-call 'Digital Arrest' threats; real police do not arrest over video calls.",
          "Always double-check recipient name and amount before entering your UPI PIN.",
        ],
      },
      {
        headingTe: "కుటుంబ సహాయంతో డిజిటల్ భద్రత",
        headingEn: "Family-Assisted Digital Safety",
        pointsTe: [
          "ఫోన్‌లో ఫాంట్ సైజు పెద్దగా (Large Text) పెట్టుకోండి, దీనివల్ల మెసేజ్‌లు స్పష్టంగా కనిపిస్తాయి.",
          "అనుమానాస్పద SMS లేదా లింక్ వస్తే వెంటనే కొడుకు, కూతురు లేదా మనవళ్లకు చూపించి నిర్ధారించుకోండి.",
          "నమ్మకమైన బ్యాంక్, పోలీసు (112), సైబర్ క్రైమ్ (1930) నంబర్లను పెద్ద అక్షరాలతో డైరీలో రాసి ఉంచుకోండి.",
        ],
        pointsEn: [
          "Set phone display font size to Large so alerts and amounts are easy to read.",
          "Show unfamiliar SMS links or payment requests to a trusted family member before acting.",
          "Keep emergency numbers (1930, 112, family contacts) written clearly near the phone.",
        ],
      },
    ],
  },
];

// Clearly marked DEMO / SAMPLE metrics for the Village Awareness Dashboard
export const DEMO_DASHBOARD_DATA = {
  coveredTopics: [
    { topicTe: "UPI & QR కోడ్ భద్రత", topicEn: "UPI & QR Code Safety", focusLevel: 95, tag: "Core Demo" },
    { topicTe: "నకిలీ బ్యాంక్ & OTP కాల్స్", topicEn: "Fake Bank & OTP Calls", focusLevel: 92, tag: "Core Demo" },
    { topicTe: "డిజిటల్ అరెస్ట్ & AI వాయిస్", topicEn: "Digital Arrest & AI Voice", focusLevel: 88, tag: "Critical Alert" },
    { topicTe: "మహిళలు & పిల్లల ఆన్‌లైన్ భద్రత", topicEn: "Women & Child Online Safety", focusLevel: 85, tag: "Community" },
    { topicTe: "నకిలీ లోన్ యాప్స్ & ఉద్యోగాలు", topicEn: "Fake Loan Apps & Jobs", focusLevel: 80, tag: "Youth & Rural" },
  ],
  commonlyMisunderstoodScams: [
    {
      nameTe: "UPI కలెక్ట్ రిక్వెస్ట్ (డబ్బు వస్తుందని PIN కొట్టడం)",
      nameEn: "UPI Collect Request (Entering PIN to 'receive' money)",
      difficultyTe: "అత్యధిక గందరగోళం",
      difficultyEn: "Highest Confusion Area",
      noteTe: "డబ్బు పొందడానికి PIN అవసరం లేదని ఎక్కువ మందికి స్పష్టత అవసరం.",
      noteEn: "Requires repeated hands-on demonstration that PIN is only for paying.",
    },
    {
      nameTe: "QR కోడ్ స్కాన్ ద్వారా రిఫండ్/బహుమతి",
      nameEn: "QR Code Scan for Refunds or Prizes",
      difficultyTe: "అధిక గందరగోళం",
      difficultyEn: "High Confusion Area",
      noteTe: "QR స్కాన్ చేయడం ఎప్పుడూ చెల్లింపు మాత్రమేనని సిమ్యులేటర్ ద్వారా చూపించాలి.",
      noteEn: "Phone simulation clarifies scanning QR always initiates a debit.",
    },
    {
      nameTe: "కరెంటు బిల్లు / KYC లింక్ SMS లు",
      nameEn: "Electricity Bill / KYC Phishing SMS",
      difficultyTe: "మధ్యస్థ గందరగోళం",
      difficultyEn: "Moderate Confusion Area",
      noteTe: "అధికారిక .gov.in డొమైన్ మరియు నకిలీ లింకుల మధ్య తేడా గుర్తింపు.",
      noteEn: "Distinguishing .gov.in official domains from .xyz/.top links.",
    },
    {
      nameTe: "వీడియో కాల్ 'డిజిటల్ అరెస్ట్' బెదిరింపులు",
      nameEn: "Video Call 'Digital Arrest' Threats",
      difficultyTe: "భయంతో కూడిన మోసం",
      difficultyEn: "Fear-Driven Scam",
      noteTe: "యూనిఫాం చూసి భయపడకుండా కాల్ కట్ చేసి 1930/112కు కాల్ చేయడం.",
      noteEn: "Encouraging residents to hang up calmly and verify with local police.",
    },
  ],
  sampleVillageSessions: [
    {
      village: "Jonnada (జొన్నాడ)",
      mandal: "Denkada Mandal",
      sessionTypeTe: "నమూనా డెమో: గ్రామ సచివాలయం & రైతు బృందాలు",
      sessionTypeEn: "Sample Demo: Grama Sachivalayam & Farmers Group",
      topicsCoveredTe: "OTP రక్షణ, PM-కిసాన్ నకిలీ APKలు, 1930 హెల్ప్‌లైన్",
      topicsCoveredEn: "OTP protection, fake PM-KISAN APKs, 1930 helpline",
    },
    {
      village: "D. Tallavalasa (డి. తల్లవలస)",
      mandal: "Denkada Mandal",
      sessionTypeTe: "నమూనా డెమో: మహిళా స్వయం సహాయక సంఘాలు & వృద్ధులు",
      sessionTypeEn: "Sample Demo: Women SHGs & Senior Citizens",
      topicsCoveredTe: "UPI PIN నియమం, 181 మహిళా హెల్ప్‌లైన్, నకిలీ లోన్ యాప్స్",
      topicsCoveredEn: "UPI PIN rule, 181 Women Helpline, fake loan apps",
    },
  ],
};

export const PROJECT_INFO = {
  name: "GRAM SURAKSHA",
  nameTe: "గ్రామ సురక్ష",
  locationTe: "జొన్నాడ మరియు డి. తల్లవలస గ్రామాలు, డెంకాడ మండలం, విజయనగరం జిల్లా, ఆంధ్రప్రదేశ్",
  locationEn: "Jonnada and D. Tallavalasa, Denkada Mandal, Vizianagaram District, Andhra Pradesh",
  objectives: [
    {
      te: "గ్రామీణ ప్రజలకు సులభమైన తెలుగులో ఆన్‌లైన్ ఆర్థిక మోసాలు మరియు UPI భద్రతపై అవగాహన కల్పించడం.",
      en: "Educate rural citizens in simple Telugu about online financial fraud and safe UPI practices.",
    },
    {
      te: "మొబైల్ మొదటిసారి వాడేవారికి మరియు వృద్ధులకు నకిలీ సందేశాలు, నకిలీ కాల్స్ గుర్తించే శిక్షణ ఇవ్వడం.",
      en: "Train first-time smartphone users and elderly residents to spot fake SMS, WhatsApp messages, and scam calls.",
    },
    {
      te: "మహిళలు, పిల్లలు మరియు వృద్ధుల వ్యక్తిగత భద్రత కోసం 1930, 112, 181, 1098 హెల్ప్‌లైన్లపై అవగాహన పెంచడం.",
      en: "Promote immediate use of official helplines (1930, 112, 181, 1098) and cybercrime.gov.in.",
    },
    {
      te: "తెలుగు వాయిస్ గైడెన్స్ మరియు ప్రాక్టికల్ ఫోన్ సిమ్యులేటర్ల ద్వారా భయం లేకుండా నేర్చుకునే వేదిక అందించడం.",
      en: "Provide fear-free hands-on learning through Telugu voice guidance and safe interactive phone simulators.",
    },
  ],
  activities: [
    {
      titleTe: "గ్రామస్థాయి ప్రత్యక్ష అవగాహన కార్యక్రమాలు",
      titleEn: "Village-Level Interactive Awareness Sessions",
      descTe: "జొన్నాడ మరియు డి. తల్లవలస గ్రామాలలో సచివాలయాలు, మహిళా సంఘాలు మరియు ఇంటింటికి వెళ్లి మొబైల్ భద్రత ప్రదర్శనలు.",
      descEn: "Conducted mobile safety demonstrations at Grama Sachivalayams, SHG meetings, and community hubs in Jonnada and D. Tallavalasa.",
    },
    {
      titleTe: "సురక్షిత UPI & QR కోడ్ ప్రాక్టీస్",
      titleEn: "Hands-on UPI & QR Safety Walkthroughs",
      descTe: "డబ్బు పంపడానికి మాత్రమే PIN అవసరమని, QR కోడ్ ద్వారా డబ్బు రాదని ప్రత్యక్షంగా చూపించడం.",
      descEn: "Demonstrated why UPI PIN is strictly for sending money and why scanning QR codes never credits money.",
    },
    {
      titleTe: "తెలుగు కరపత్రాలు & అత్యవసర నంబర్ల ప్రచారం",
      titleEn: "Telugu Pamphlets & Emergency Helpline Outreach",
      descTe: "1930 సైబర్ క్రైమ్, 181 మహిళా, 1098 చైల్డ్ మరియు 112 అత్యవసర నంబర్లను సులభంగా గుర్తుంచుకునేలా ప్రచారం.",
      descEn: "Distributed easy-to-read Telugu safety checklists highlighting 1930, 112, 181, and 1098 helplines.",
    },
  ],
  recommendations: [
    {
      te: "ప్రతి గ్రామ సచివాలయంలో 1930 మరియు cybercrime.gov.in పోస్టర్లు స్పష్టంగా ప్రదర్శించాలి.",
      en: "Display 1930 and cybercrime.gov.in awareness posters visibly at every Grama Sachivalayam.",
    },
    {
      te: "కుటుంబంలోని యువత తమ తల్లిదండ్రులు, తాతయ్య-నానమ్మలకు నెలకు ఒకసారి ఫోన్ సెట్టింగ్స్ మరియు అనుమానాస్పద మెసేజ్‌లను చెక్ చేయాలి.",
      en: "Youth in every household should periodically review elders' phone app permissions and suspicious SMS messages.",
    },
    {
      te: "కొత్త పథకాలు, లోన్లు లేదా బ్యాంక్ KYC కోసం వాట్సాప్ లింక్‌ల కంటే నేరుగా బ్యాంక్ లేదా సచివాలయాన్ని సంప్రదించాలి.",
      en: "Rely on physical bank branches or Grama Sachivalayam staff rather than unverified WhatsApp links for welfare or KYC updates.",
    },
  ],
};
