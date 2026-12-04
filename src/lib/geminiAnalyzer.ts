import { sanitizeUserText, type DetectionAnalysisResult } from "./detectionEngine";

export interface GeminiAnalysisLayer {
  status: "success" | "not_configured" | "error";
  modelUsed?: string;
  summaryTe: string;
  summaryEn: string;
  keyReasonsTe: string[];
  keyReasonsEn: string[];
  safeNextStepTe: string;
  safeNextStepEn: string;
  errorMessage?: string;
}

export function isGeminiConfigured(): boolean {
  const key = import.meta.env.VITE_GEMINI_API_KEY;
  return typeof key === "string" && key.trim().length > 10;
}

export function getGeminiModelName(): string {
  const configured = import.meta.env.VITE_GEMINI_MODEL?.trim();
  return configured || "gemini-2.5-flash";
}

/**
 * Optional Gemini AI educational analysis layer.
 * IMPORTANT:
 * - Only invoked when the user gives explicit consent AND VITE_GEMINI_API_KEY is set in .env.
 * - Supplements (never replaces) the offline rule-based detection engine.
 */
export async function fetchOptionalGeminiInsight(params: {
  text: string;
  channel: string;
  ruleResult: DetectionAnalysisResult;
  explicitConsent: boolean;
}): Promise<GeminiAnalysisLayer> {
  if (!params.explicitConsent) {
    return {
      status: "not_configured",
      summaryTe: "వినియోగదారు అనుమతి ఇవ్వలేదు — ఆఫ్‌లైన్ నియమ-ఆధారిత విశ్లేషణ మాత్రమే నడుస్తోంది.",
      summaryEn: "User did not opt in to external AI upload — running offline rule-based analysis only.",
      keyReasonsTe: [],
      keyReasonsEn: [],
      safeNextStepTe: params.ruleResult.recommendedActionTe,
      safeNextStepEn: params.ruleResult.recommendedActionEn,
    };
  }

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return {
      status: "not_configured",
      summaryTe:
        ".env ఫైల్‌లో VITE_GEMINI_API_KEY లేదు — ఆఫ్‌లైన్ రూల్ ఇంజిన్ ఫలితాలు మాత్రమే చూపించబడుతున్నాయి.",
      summaryEn:
        "VITE_GEMINI_API_KEY is not set in .env — using offline rule-based fallback results.",
      keyReasonsTe: [],
      keyReasonsEn: [],
      safeNextStepTe: params.ruleResult.recommendedActionTe,
      safeNextStepEn: params.ruleResult.recommendedActionEn,
    };
  }

  const cleanText = sanitizeUserText(params.text).slice(0, 1500);
  const model = getGeminiModelName();
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const systemInstruction = `You are an educational rural cybersecurity helper for "GRAM SURAKSHA" in Andhra Pradesh.
Analyze the submitted ${params.channel} text strictly for educational awareness.
Rules:
1. Never claim 100% certainty that a message is safe/genuine even if no red flags appear.
2. Explain in simple everyday Telugu and clear English.
3. Never give investment advice, never promise money recovery, and never ask for OTP/PIN.
4. Return ONLY valid JSON matching this exact shape:
{
  "summaryTe": "short Telugu explanation",
  "summaryEn": "short English explanation",
  "keyReasonsTe": ["reason 1 in Telugu", "reason 2 in Telugu"],
  "keyReasonsEn": ["reason 1 in English", "reason 2 in English"],
  "safeNextStepTe": "one clear Telugu action",
  "safeNextStepEn": "one clear English action"
}`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `${systemInstruction}\n\nLocal Rule Engine Heuristic Score: ${params.ruleResult.riskScore}/100.\nSubmitted text:\n"""\n${cleanText}\n"""`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!response.ok) {
      return {
        status: "error",
        modelUsed: model,
        summaryTe: "Gemini AI సేవ తాత్కాలికంగా అందుబాటులో లేదు — ఆఫ్‌లైన్ రూల్ ఫలితం ఉపయోగించండి.",
        summaryEn: `Gemini API returned HTTP ${response.status} — falling back to offline rule-based analysis.`,
        keyReasonsTe: [],
        keyReasonsEn: [],
        safeNextStepTe: params.ruleResult.recommendedActionTe,
        safeNextStepEn: params.ruleResult.recommendedActionEn,
        errorMessage: `HTTP ${response.status}`,
      };
    }

    const payload = await response.json();
    const rawText: string | undefined =
      payload?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      throw new Error("Empty Gemini response");
    }

    const parsed = JSON.parse(rawText);

    return {
      status: "success",
      modelUsed: model,
      summaryTe: String(parsed.summaryTe || params.ruleResult.recommendedActionTe),
      summaryEn: String(parsed.summaryEn || params.ruleResult.recommendedActionEn),
      keyReasonsTe: Array.isArray(parsed.keyReasonsTe)
        ? parsed.keyReasonsTe.map(String).slice(0, 4)
        : [],
      keyReasonsEn: Array.isArray(parsed.keyReasonsEn)
        ? parsed.keyReasonsEn.map(String).slice(0, 4)
        : [],
      safeNextStepTe: String(parsed.safeNextStepTe || params.ruleResult.recommendedActionTe),
      safeNextStepEn: String(parsed.safeNextStepEn || params.ruleResult.recommendedActionEn),
    };
  } catch (err) {
    return {
      status: "error",
      modelUsed: model,
      summaryTe:
        "నెట్‌వర్క్ లేదా Gemini API లోపం — ఆఫ్‌లైన్ నియమ-ఆధారిత విశ్లేషణ సురక్షితంగా కొనసాగుతోంది.",
      summaryEn:
        "Network or Gemini API error — offline rule-based analysis remains active.",
      keyReasonsTe: [],
      keyReasonsEn: [],
      safeNextStepTe: params.ruleResult.recommendedActionTe,
      safeNextStepEn: params.ruleResult.recommendedActionEn,
      errorMessage: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
