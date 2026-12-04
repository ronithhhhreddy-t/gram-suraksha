export type DetectionChannel =
  | "unified"
  | "sms"
  | "whatsapp"
  | "email"
  | "url"
  | "social"
  | "job"
  | "investment";

export type RiskLevel = "low" | "caution" | "high" | "very_high" | "undetermined";

export type VerdictCode =
  | "likely_suspicious"
  | "potentially_suspicious"
  | "no_obvious_signs"
  | "unable_to_determine";

export interface DetectedIndicator {
  id: string;
  weight: number;
  titleTe: string;
  titleEn: string;
  explanationTe: string;
  explanationEn: string;
  matchedSnippet?: string;
}

export interface UrlStructureInfo {
  raw: string;
  protocol: string;
  hostname: string;
  subdomain: string;
  rootDomain: string;
  path: string;
  usesHttps: boolean;
  isIpBased: boolean;
  isShortener: boolean;
}

export interface DetectionAnalysisResult {
  detectedType: Exclude<DetectionChannel, "unified">;
  verdict: VerdictCode;
  riskScore: number; // 0-100 educational heuristic
  riskLevel: RiskLevel;
  riskCategoryTe: string;
  riskCategoryEn: string;
  indicators: DetectedIndicator[];
  urlsFound: UrlStructureInfo[];
  recommendedActionTe: string;
  recommendedActionEn: string;
  educationalNoteTe: string;
  educationalNoteEn: string;
}

const SHORTENER_DOMAINS = [
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "cutt.ly",
  "rb.gy",
  "is.gd",
  "ow.ly",
  "goo.gl",
  "shorturl.at",
  "tiny.cc",
];

const SUSPICIOUS_TLDS = [".xyz", ".top", ".buzz", ".click", ".tk", ".ml", ".ga", ".cf", ".work", ".loan"];

const KNOWN_BRAND_LOOKALIKES = [
  { brand: "SBI", pattern: /(sbi[-_.]?(kyc|verify|update|online|bank)|yono[-_.]?(kyc|login))/i },
  { brand: "HDFC", pattern: /(hdfc[-_.]?(kyc|verify|update|netbank))/i },
  { brand: "ICICI", pattern: /(icici[-_.]?(kyc|verify|update)|icic1)/i },
  { brand: "Paytm / UPI", pattern: /(paytm[-_.]?(kyc|cashback|gift|prize)|phonepe[-_.]?(prize|reward)|gpay[-_.]?(reward|offer))/i },
  { brand: "Amazon / Flipkart", pattern: /(arnazon|amaz0n|amazon[-_.]?(prize|gift|spin)|flipkart[-_.]?(offer|prize|lucky))/i },
  { brand: "Government / PM Scheme", pattern: /(pm[-_.]?kisan[-_.]?(free|gift|apk)|govt[-_.]?(subsidy|bonus|refund)\.(xyz|top|in|com))/i },
];

/**
 * Sanitize user-provided plain text safely (strips HTML-like angle brackets and control chars).
 * Submitted text is NEVER executed as HTML/JS and NEVER persisted to LocalStorage.
 */
export function sanitizeUserText(input: string): string {
  return input.replace(/[<>]/g, "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
}

export function extractUrlsFromText(text: string): string[] {
  const regex = /\b((?:https?:\/\/|www\.)[^\s<>"']+|(?:[a-z0-9-]+\.)+(?:com|in|org|net|xyz|top|ly|co|cc|click|tk|gov\.in)(?:\/[^\s<>"']*)?)/gi;
  const matches = text.match(regex) || [];
  return Array.from(new Set(matches.map((m) => m.replace(/[.,;!?)]+$/, ""))));
}

export function parseUrlSafely(rawUrl: string): UrlStructureInfo | null {
  const cleaned = sanitizeUserText(rawUrl);
  if (!cleaned) return null;
  const normalized = /^https?:\/\//i.test(cleaned) ? cleaned : `http://${cleaned}`;
  try {
    const parsed = new URL(normalized);
    const hostname = parsed.hostname.toLowerCase();
    const parts = hostname.split(".").filter(Boolean);
    const isIpBased = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname);
    let rootDomain = hostname;
    let subdomain = "";
    if (!isIpBased && parts.length >= 2) {
      const lastTwo = parts.slice(-2).join(".");
      const isSecondLevel = ["co.in", "gov.in", "org.in", "ac.in", "nic.in"].includes(lastTwo) && parts.length >= 3;
      const rootCount = isSecondLevel ? 3 : 2;
      rootDomain = parts.slice(-rootCount).join(".");
      subdomain = parts.slice(0, parts.length - rootCount).join(".");
    }
    const isShortener = SHORTENER_DOMAINS.some(
      (d) => hostname === d || hostname.endsWith(`.${d}`)
    );

    return {
      raw: cleaned,
      protocol: parsed.protocol.replace(":", "").toUpperCase(),
      hostname,
      subdomain,
      rootDomain,
      path: parsed.pathname + parsed.search,
      usesHttps: parsed.protocol === "https:",
      isIpBased,
      isShortener,
    };
  } catch {
    return null;
  }
}

export function inferChannelFromText(text: string, hasEmailFields?: boolean): Exclude<DetectionChannel, "unified"> {
  if (hasEmailFields) return "email";
  const trimmed = text.trim();
  if (/^https?:\/\/\S+$/i.test(trimmed) || /^www\.\S+$/i.test(trimmed)) return "url";
  if (/\b(subject:|from:|dear applicant|attached invoice|scholarship committee)\b/i.test(trimmed)) return "email";
  if (/\b(work from home|part[- ]?time job|registration fee|joining letter|like videos|telegram task)\b/i.test(trimmed)) return "job";
  if (/\b(guaranteed return|double your money|crypto|trading group|loan approval fee|instant loan|sebi)\b/i.test(trimmed)) return "investment";
  if (/\b(instagram|blue tick|giveaway|dm me|facebook page|followers|romance)\b/i.test(trimmed)) return "social";
  if (/\b(forwarded|whatsapp|group invite|kbc)\b/i.test(trimmed)) return "whatsapp";
  return "sms";
}

interface RuleDef {
  id: string;
  weight: number;
  pattern: RegExp;
  titleTe: string;
  titleEn: string;
  explanationTe: string;
  explanationEn: string;
}

const MESSAGE_RULES: RuleDef[] = [
  {
    id: "otp_request",
    weight: 30,
    pattern: /\b(otp|one[- ]?time password|verification code|4[- ]?digit code|6[- ]?digit code)\b|ఓటీపీ|కోడ్ చెప్ప/i,
    titleTe: "OTP లేదా వెరిఫికేషన్ కోడ్ అభ్యర్థన",
    titleEn: "OTP / Verification Code Request",
    explanationTe: "అధికారిక బ్యాంకులు లేదా ప్రభుత్వ సంస్థలు ఎప్పుడూ మీ OTP ని ఫోన్ లేదా మెసేజ్‌లో అడగవు.",
    explanationEn: "Legitimate banks and agencies never ask you to share an OTP or verification code.",
  },
  {
    id: "pin_password",
    weight: 35,
    pattern: /\b(upi pin|atm pin|cvv|net ?banking password|mpin|card pin|enter pin to receive)\b|పిన్ నంబర్|పిన్ ఎంటర్/i,
    titleTe: "UPI PIN, ATM PIN లేదా పాస్‌వర్డ్ అభ్యర్థన",
    titleEn: "Request for UPI PIN, CVV, or Banking Password",
    explanationTe: "డబ్బు పంపడానికి మాత్రమే UPI PIN అవసరం; డబ్బు పొందడానికి ఎప్పుడూ PIN లేదా పాస్‌వర్డ్ అడగరు.",
    explanationEn: "UPI PIN is only required to authorize outgoing payments—never to receive money or verify an account.",
  },
  {
    id: "urgent_kyc_block",
    weight: 28,
    pattern: /\b(kyc|pan update|account (will be |is )?(blocked|suspended|frozen|closed|deactivated)|within \d+ (hours?|mins?|minutes?)|today night|tonight)\b|ఖాతా బ్లాక్|కేవైసీ/i,
    titleTe: "తక్షణ KYC లేదా ఖాతా బ్లాక్ అవుతుందని భయపెట్టడం",
    titleEn: "Urgent KYC / Account Suspension Threat",
    explanationTe: "మీరు ఆలోచించకుండా తొందరపడేలా చేయడానికి 'ఖాతా బ్లాక్ అవుతుంది' అని భయపెట్టడం మోసగాళ్ల ప్రధాన వ్యూహం.",
    explanationEn: "Scammers create artificial panic ('account blocked in 2 hours') so you act without verifying.",
  },
  {
    id: "prize_lottery",
    weight: 30,
    pattern: /\b(won|winner|lottery|lucky draw|congratulations|jackpot|kbc|crore|25,?00,?000|processing fee|claim (your )?prize)\b|లాటరీ|బహుమతి|గెలుచుకున్నారు/i,
    titleTe: "అనూహ్య లాటరీ లేదా బహుమతి క్లెయిమ్",
    titleEn: "Unexpected Prize or Lottery Claim",
    explanationTe: "మీరు పాల్గొనని పోటీలో బహుమతి రాదు; బహుమతి కోసం ప్రాసెసింగ్ ఫీజు కట్టమనడం మోసం.",
    explanationEn: "You cannot win a lottery you never entered, and real prizes never ask for upfront fees.",
  },
  {
    id: "unusual_payment_advance_fee",
    weight: 26,
    pattern: /\b(registration fee|processing fee|verification charge|advance fee|deposit ₹?\d+|pay ₹?\d+ to (receive|unlock|claim)|refund offer)\b|ప్రాసెసింగ్ ఫీజు|రిజిస్ట్రేషన్ ఫీజు/i,
    titleTe: "ముందస్తు ఫీజు లేదా అనుమానాస్పద చెల్లింపు అభ్యర్థన",
    titleEn: "Upfront Fee or Unusual Payment Request",
    explanationTe: "డబ్బు, ఉద్యోగం లేదా లోన్ పొందడానికి ముందుగా ఫీజు కట్టమని అడగడం స్పష్టమైన ఆర్థిక మోసం సంకేతం.",
    explanationEn: "Asking you to pay a fee upfront to receive a prize, job, loan, or refund is a major scam red flag.",
  },
  {
    id: "remote_access_apk",
    weight: 35,
    pattern: /\b(anydesk|teamviewer|quicksupport|rustdesk|\.apk\b|download (this )?app|screen share|install app)\b|యాప్ డౌన్‌లోడ్|ఏపీకే/i,
    titleTe: "స్క్రీన్ షేరింగ్ యాప్ లేదా తెలియని APK ఇన్‌స్టాల్ అభ్యర్థన",
    titleEn: "Request to Install Unknown App / Screen-Sharing Tool",
    explanationTe: "AnyDesk వంటి యాప్స్ లేదా WhatsApp లో వచ్చే .apk ఫైల్స్ ఇన్‌స్టాల్ చేస్తే మోసగాళ్లు మీ ఫోన్ మరియు OTP లను చూడగలరు.",
    explanationEn: "Installing remote-access apps or unknown .apk files allows scammers to spy on your phone and steal OTPs.",
  },
  {
    id: "fake_delivery_utility",
    weight: 24,
    pattern: /\b(electricity|power (will be )?disconnected|ebill|parcel|customs|delivery charge|courier pending|india post)\b|కరెంట్|విద్యుత్ బిల్లు|పార్శిల్/i,
    titleTe: "నకిలీ విద్యుత్ బిల్లు లేదా కొరియర్ ఛార్జీ బెదిరింపు",
    titleEn: "Fake Utility Disconnection or Parcel Charge",
    explanationTe: "రాత్రి కరెంట్ కట్ అవుతుందని లేదా పార్శిల్ కోసం చిన్న ఫీజు కట్టమని వచ్చే లింక్‌లు సాధారణంగా మోసాలు.",
    explanationEn: "Messages threatening sudden power cut-off or demanding small parcel redelivery fees are common phishing traps.",
  },
  {
    id: "digital_arrest_impersonation",
    weight: 35,
    pattern: /\b(digital arrest|cbi|crime branch|narcotics|police warrant|arrest warrant|drugs parcel|aadhaar misuse|money laundering)\b|డిజిటల్ అరెస్ట్|పోలీసు కేసు/i,
    titleTe: "నకిలీ పోలీసు / CBI / 'డిజిటల్ అరెస్ట్' బెదిరింపు",
    titleEn: "Law Enforcement Impersonation / 'Digital Arrest' Threat",
    explanationTe: "భారత చట్టంలో 'డిజిటల్ అరెస్ట్' అనేదే లేదు. నిజమైన పోలీసులు వీడియో కాల్ లేదా మెసేజ్‌లో డబ్బు డిమాండ్ చేయరు.",
    explanationEn: "There is no 'digital arrest' under Indian law. Genuine police never demand transfers to clear cases.",
  },
  {
    id: "job_wfh_lure",
    weight: 26,
    pattern: /\b(work from home|earn ₹?\d+.*(daily|per day)|like youtube|rate hotels|telegram (group|task)|no exam|direct govt job)\b|రోజుకు ₹|పార్ట్ టైమ్/i,
    titleTe: "అవాస్తవ ఆదాయం / నకిలీ వర్క్-ఫ్రమ్-హోమ్ ఆఫర్",
    titleEn: "Unrealistic Job / Work-from-Home Lure",
    explanationTe: "వీడియోలు లైక్ చేస్తే వేల రూపాయలు వస్తాయనడం లేదా పరీక్ష లేకుండా ప్రభుత్వ ఉద్యోగం ఇస్తామనడం మోసం.",
    explanationEn: "Promising thousands daily for simple likes or guaranteed jobs without interviews/exams indicates employment fraud.",
  },
  {
    id: "investment_loan_lure",
    weight: 26,
    pattern: /\b(guaranteed returns?|double your money|100% profit|vip trading|crypto signal|instant loan|no cibil|loan approved|sanction fee)\b|రెట్టింపు లాభం|తక్షణ లోన్/i,
    titleTe: "అధిక లాభాల పెట్టుబడి లేదా తక్షణ లోన్ ఆశ",
    titleEn: "Guaranteed Investment Return or Instant Loan Trap",
    explanationTe: "ఖచ్చితమైన అధిక లాభాలు లేదా డాక్యుమెంట్లు లేకుండా లోన్ ఇస్తామని చెప్పే అపరిచిత గ్రూపులను నమ్మకండి.",
    explanationEn: "No genuine investment guarantees huge returns, and unregulated instant loan apps often extort borrowers.",
  },
  {
    id: "personal_emergency_money",
    weight: 22,
    pattern: /\b(accident|hospital|phone broke|stuck|send money immediately|don'?t tell (mom|dad|family)|urgent help)\b|యాక్సిడెంట్|ఆసుపత్రి|వెంటనే డబ్బు పంపు/i,
    titleTe: "తెలిసిన వారి పేరుతో అత్యవసర డబ్బు అభ్యర్థన",
    titleEn: "Urgent Emergency Money Request",
    explanationTe: "బంధువు పేరుతో లేదా AI గొంతుతో కొత్త నంబర్ నుండి డబ్బు అడిగితే, ముందు వారి పాత అసలు నంబర్‌కు కాల్ చేసి ధృవీకరించండి.",
    explanationEn: "Always verify emergency money requests by calling your relative directly on their previously saved number.",
  },
  {
    id: "suspicious_wording",
    weight: 10,
    pattern: /\b(kindly do the needful|dear winner|urgently click|forward to \d+ groups|100% free 5g|act fast)\b/i,
    titleTe: "అనుమానాస్పద పదజాలం లేదా ఫార్వర్డ్ ఒత్తిడి",
    titleEn: "Suspicious Wording / Chain-Forward Pressure",
    explanationTe: "తప్పుడు వ్యాకరణం, అధిక అత్యవసర ఒత్తిడి మరియు '10 గ్రూపులకు షేర్ చేయండి' వంటి షరతులు మోసాలకు సంకేతాలు.",
    explanationEn: "Unusual phrasing, forced forwarding to groups, and high-pressure wording often signal spam or phishing.",
  },
];

export function analyzeUrlPatterns(urlInfo: UrlStructureInfo): DetectedIndicator[] {
  const indicators: DetectedIndicator[] = [];

  if (urlInfo.isIpBased) {
    indicators.push({
      id: "url_ip",
      weight: 35,
      titleTe: "వెబ్‌సైట్ పేరు బదులు IP అడ్రస్ ఉంది",
      titleEn: "IP Address-Based URL",
      explanationTe: "అసలైన బ్యాంకులు లేదా ప్రభుత్వ సంస్థలు ఎప్పుడూ సంఖ్యలతో కూడిన IP లింక్‌లను పంపవు.",
      explanationEn: "Legitimate banks and government agencies use official domain names, not raw IP addresses.",
      matchedSnippet: urlInfo.hostname,
    });
  }

  if (urlInfo.isShortener) {
    indicators.push({
      id: "url_shortener",
      weight: 25,
      titleTe: "కుదించిన లింక్ (URL Shortener)",
      titleEn: "Shortened URL Hiding Destination",
      explanationTe: "bit.ly వంటి షార్ట్ లింక్‌లు అసలు వెబ్‌సైట్ పేరును దాచిపెడతాయి; ఇది నకిలీ సైట్‌కు తీసుకెళ్లవచ్చు.",
      explanationEn: "URL shorteners mask the real destination domain, making it easy to hide phishing websites.",
      matchedSnippet: urlInfo.hostname,
    });
  }

  if (SUSPICIOUS_TLDS.some((tld) => urlInfo.hostname.endsWith(tld))) {
    indicators.push({
      id: "url_suspicious_tld",
      weight: 28,
      titleTe: "అనుమానాస్పద డొమైన్ ఎక్స్‌టెన్షన్ (.xyz / .top / .click)",
      titleEn: "High-Risk / Uncommon Domain Extension",
      explanationTe: "భారత ప్రభుత్వ సైట్లు '.gov.in' మరియు బ్యాంకులు అధికారిక '.co.in' / '.com' వాడతాయి; '.xyz' లేదా '.top' లింక్‌లు అనుమానాస్పదం.",
      explanationEn: "Scammers frequently use cheap domains like .xyz, .top, or .click to impersonate banks or schemes.",
      matchedSnippet: urlInfo.rootDomain,
    });
  }

  for (const lookalike of KNOWN_BRAND_LOOKALIKES) {
    if (lookalike.pattern.test(urlInfo.hostname) || lookalike.pattern.test(urlInfo.path)) {
      indicators.push({
        id: `url_lookalike_${lookalike.brand}`,
        weight: 32,
        titleTe: `${lookalike.brand} పేరును పోలిన నకిలీ లింక్ నమూనా`,
        titleEn: `Lookalike or Misleading Brand Pattern (${lookalike.brand})`,
        explanationTe: `ఈ URL లో '${lookalike.brand}' పేరును తప్పుగా లేదా అదనపు పదాలతో (ఉదా: -kyc, -prize) వాడినట్లు కనిపిస్తోంది.`,
        explanationEn: `This URL appears to mimic '${lookalike.brand}' with extra words or character substitutions.`,
        matchedSnippet: urlInfo.hostname + urlInfo.path,
      });
    }
  }

  const subParts = urlInfo.subdomain ? urlInfo.subdomain.split(".") : [];
  if (subParts.length >= 2) {
    indicators.push({
      id: "url_subdomains",
      weight: 18,
      titleTe: "అసాధారణ సబ్‌డొమైన్ల నిర్మాణం",
      titleEn: "Unusual Multiple Subdomains",
      explanationTe: "అనేక సబ్‌డొమైన్లు (ఉదా: sbi.login.verify.example.com) అసలు డొమైన్ పేరును కప్పిపుచ్చడానికి వాడతారు.",
      explanationEn: "Chained subdomains can trick users into trusting the prefix while the actual root domain belongs to an attacker.",
      matchedSnippet: urlInfo.subdomain,
    });
  }

  if (!urlInfo.usesHttps) {
    indicators.push({
      id: "url_no_https",
      weight: 15,
      titleTe: "HTTPS భద్రత లేదు (HTTP మాత్రమే)",
      titleEn: "Missing HTTPS Encryption",
      explanationTe: "HTTP సైట్‌లో పంపే సమాచారం సురక్షితం కాదు. (గమనిక: HTTPS ఉన్నంత మాత్రాన ఒక సైట్ నిజమైనది అని అర్థం కాదు!)",
      explanationEn: "Data sent over plain HTTP is unencrypted. (Important: Having HTTPS alone never guarantees a website is genuine!)",
      matchedSnippet: urlInfo.protocol,
    });
  }

  return indicators;
}

export function analyzeMessageContent(params: {
  text: string;
  channel: DetectionChannel;
  sender?: string;
  subject?: string;
  isForwarded?: boolean;
}): DetectionAnalysisResult {
  const cleanText = sanitizeUserText(params.text);
  const cleanSender = sanitizeUserText(params.sender || "");
  const cleanSubject = sanitizeUserText(params.subject || "");

  const combined = [cleanSender, cleanSubject, cleanText].filter(Boolean).join(" \n ");
  const detectedType =
    params.channel === "unified"
      ? inferChannelFromText(combined, Boolean(cleanSender || cleanSubject))
      : params.channel;

  if (cleanText.length < 6 && !cleanSubject) {
    return {
      detectedType,
      verdict: "unable_to_determine",
      riskScore: 0,
      riskLevel: "undetermined",
      riskCategoryTe: "నిర్ధారించలేము (తగినంత సమాచారం లేదు)",
      riskCategoryEn: "Unable to Determine (Insufficient Input)",
      indicators: [],
      urlsFound: [],
      recommendedActionTe:
        "దయచేసి విశ్లేషించడానికి కనీసం ఒక పూర్తి సందేశం లేదా URL ను నమోదు చేయండి.",
      recommendedActionEn:
        "Please enter a complete message, email snippet, or URL to run local pattern analysis.",
      educationalNoteTe:
        "చిన్న పదాలతో మోసాన్ని అంచనా వేయలేము. ఎప్పుడైనా అనుమానాస్పద సందేశాన్ని పూర్తిగా పరిశీలించండి.",
      educationalNoteEn:
        "Too little text was provided. Even if no signs appear, never trust an unverified caller or sender.",
    };
  }

  const indicators: DetectedIndicator[] = [];

  for (const rule of MESSAGE_RULES) {
    const match = combined.match(rule.pattern);
    if (match) {
      indicators.push({
        id: rule.id,
        weight: rule.weight,
        titleTe: rule.titleTe,
        titleEn: rule.titleEn,
        explanationTe: rule.explanationTe,
        explanationEn: rule.explanationEn,
        matchedSnippet: match[0],
      });
    }
  }

  // Email-specific checks
  if (cleanSender) {
    const isFreeMail = /@(gmail|yahoo|outlook|hotmail|rediffmail)\.com$/i.test(cleanSender);
    const claimsOfficial = /\b(bank|sbi|hdfc|icici|rbi|govt|government|income tax|scholarship|amazon|hr|support)\b/i.test(
      `${cleanSender} ${cleanSubject} ${cleanText}`
    );
    if (isFreeMail && claimsOfficial) {
      indicators.push({
        id: "email_free_domain_impersonation",
        weight: 30,
        titleTe: "ప్రభుత్వ/బ్యాంక్ పేరుతో సాధారణ Gmail/Yahoo అడ్రస్",
        titleEn: "Official Impersonation from Free Email Provider",
        explanationTe: "నిజమైన బ్యాంకులు లేదా ప్రభుత్వ శాఖలు '@gmail.com' లేదా '@yahoo.com' నుండి అధికారిక మెయిల్స్ పంపవు.",
        explanationEn: "Real banks, universities, and government bodies do not send official notices from @gmail.com or @yahoo.com.",
        matchedSnippet: cleanSender,
      });
    }
    if (SUSPICIOUS_TLDS.some((tld) => cleanSender.toLowerCase().endsWith(tld))) {
      indicators.push({
        id: "email_suspicious_sender_domain",
        weight: 28,
        titleTe: "అనుమానాస్పద ఇమెయిల్ పంపేవారి డొమైన్",
        titleEn: "Suspicious Email Sender Domain",
        explanationTe: "పంపినవారి ఇమెయిల్ డొమైన్ అధికారిక సంస్థ డొమైన్‌తో సరిపోలడం లేదు.",
        explanationEn: "The sender's domain extension is unusual and commonly used in phishing campaigns.",
        matchedSnippet: cleanSender,
      });
    }
  }

  if (/\b(\.zip|\.exe|\.scr|\.bat|attached invoice|open attachment|download attachment)\b/i.test(combined)) {
    indicators.push({
      id: "email_unexpected_attachment",
      weight: 22,
      titleTe: "అనూహ్య అటాచ్‌మెంట్ లేదా ఇన్‌వాయిస్ హెచ్చరిక",
      titleEn: "Unexpected Attachment or Invoice Mention",
      explanationTe: "అపరిచితులు పంపిన అటాచ్‌మెంట్‌లను లేదా నకిలీ ఇన్‌వాయిస్‌లను ఎప్పుడూ ఓపెన్ చేయకండి లేదా డౌన్‌లోడ్ చేయకండి.",
      explanationEn: "Never open or download unexpected attachments or invoices from unverified senders.",
    });
  }

  if (params.isForwarded) {
    indicators.push({
      id: "whatsapp_forwarded",
      weight: 12,
      titleTe: "ఫార్వర్డ్ చేయబడిన సందేశం",
      titleEn: "Forwarded Message Indicator",
      explanationTe: "'Forwarded' లేదా 'Forwarded many times' సందేశాలలో నకిలీ ఆఫర్లు, రూమర్లు ఎక్కువగా ఉంటాయి.",
      explanationEn: "Messages forwarded across many WhatsApp groups frequently carry viral prize scams or fake scheme links.",
    });
  }

  // URL extraction & inspection
  const rawUrls = extractUrlsFromText(combined);
  const urlsFound = rawUrls
    .map((u) => parseUrlSafely(u))
    .filter((u): u is UrlStructureInfo => u !== null);

  for (const urlInfo of urlsFound) {
    const urlIndicators = analyzeUrlPatterns(urlInfo);
    for (const ui of urlIndicators) {
      if (!indicators.some((existing) => existing.id === ui.id)) {
        indicators.push(ui);
      }
    }
  }

  // If message has an HTTP/HTTPS link + action call even without specific TLD match
  if (urlsFound.length > 0 && indicators.length === 0) {
    indicators.push({
      id: "contains_external_link",
      weight: 20,
      titleTe: "సందేశంలో బాహ్య వెబ్‌సైట్ లింక్ ఉంది",
      titleEn: "Message Contains External Link",
      explanationTe: "అపరిచితుల నుండి వచ్చిన లింక్‌లను క్లిక్ చేసే ముందు ఆ వెబ్‌సైట్ నిజమైనదో కాదో విడిగా నిర్ధారించుకోండి.",
      explanationEn: "Verify the domain independently before tapping links sent in unexpected messages.",
      matchedSnippet: urlsFound[0].hostname,
    });
  }

  const rawScore = indicators.reduce((sum, item) => sum + item.weight, 0);
  const riskScore = Math.min(100, rawScore);

  let riskLevel: RiskLevel = "low";
  let verdict: VerdictCode = "no_obvious_signs";
  let riskCategoryTe = "తక్కువ స్పష్టమైన ప్రమాద సంకేతాలు (జాగ్రత్త అవసరం)";
  let riskCategoryEn = "Low Apparent Risk Indicators (Still Verify)";

  if (riskScore >= 80) {
    riskLevel = "very_high";
    verdict = "likely_suspicious";
    riskCategoryTe = "అత్యంత అనుమానాస్పదం (బహుళ తీవ్రమైన మోస సంకేతాలు)";
    riskCategoryEn = "Very High Suspicion (Multiple Serious Red Flags)";
  } else if (riskScore >= 60) {
    riskLevel = "high";
    verdict = "likely_suspicious";
    riskCategoryTe = "అధిక అనుమానాస్పదం (మోసం జరిగే అవకాశం ఎక్కువ)";
    riskCategoryEn = "High Suspicion (Likely Suspicious)";
  } else if (riskScore >= 30) {
    riskLevel = "caution";
    verdict = "potentially_suspicious";
    riskCategoryTe = "హెచ్చరిక / జాగ్రత్త అవసరం";
    riskCategoryEn = "Caution (Potentially Suspicious)";
  }

  const recommendedActionTe =
    riskScore >= 60
      ? "వెంటనే ఈ సంభాషణను ఆపండి. ఎలాంటి లింక్ క్లిక్ చేయకండి, OTP/PIN చెప్పకండి మరియు డబ్బు పంపకండి."
      : riskScore >= 30
      ? "ఈ సందేశాన్ని నమ్మే ముందు మీ బ్యాంక్ బ్రాంచ్, కుటుంబ సభ్యులు లేదా అధికారిక నంబర్ ద్వారా విడిగా నిర్ధారించుకోండి."
      : "స్పష్టమైన హెచ్చరిక సంకేతాలు కనబడలేదు — కానీ దీని అర్థం ఇది 100% నిజమైనదని కాదు. అనుమానం ఉంటే అధికారిక కార్యాలయంలో అడగండి.";

  const recommendedActionEn =
    riskScore >= 60
      ? "Stop communicating immediately. Do NOT click links, share OTP/UPI PIN, or send any money."
      : riskScore >= 30
      ? "Pause and verify independently using an official bank number, website, or family member before taking action."
      : "No obvious warning signs were matched by local rules — however, never assume a message is genuine solely from this check.";

  const educationalNoteTe =
    "ముఖ్యమైన విషయం: ఈ స్కోర్ విద్యా అవగాహన కోసం రూపొందించిన నియమ-ఆధారిత అంచనా (Heuristic) మాత్రమే. మోసగాళ్లు కొత్త పద్ధతులలో లింకులు లేని మెసేజ్‌లు కూడా పంపవచ్చు.";

  const educationalNoteEn =
    "Educational Note: This heuristic score is for learning only—not a verified fraud probability. Never declare an unverified message safe merely because no patterns matched.";

  return {
    detectedType,
    verdict,
    riskScore,
    riskLevel,
    riskCategoryTe,
    riskCategoryEn,
    indicators,
    urlsFound,
    recommendedActionTe,
    recommendedActionEn,
    educationalNoteTe,
    educationalNoteEn,
  };
}
