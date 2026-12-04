import { useCallback, useEffect, useState } from "react";
import type { Language } from "@/types";

export type SpeechStatus = "idle" | "playing" | "paused" | "unsupported";

export function useSpeechGuidance() {
  const isSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined";

  const [status, setStatus] = useState<SpeechStatus>(isSupported ? "idle" : "unsupported");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setStatus("idle");
  }, [isSupported]);

  const speak = useCallback(
    (text: string, lang: Language) => {
      if (!isSupported) {
        setStatus("unsupported");
        return;
      }

      window.speechSynthesis.cancel();
      setVoiceNotice(null);

      const utterance = new SpeechSynthesisUtterance(text);
      const targetPrefix = lang === "te" ? "te" : "en";
      const matchingVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix)) ||
        voices.find((v) => v.lang.toLowerCase().includes(targetPrefix));

      if (matchingVoice) {
        utterance.voice = matchingVoice;
        utterance.lang = matchingVoice.lang;
      } else {
        utterance.lang = lang === "te" ? "te-IN" : "en-IN";
        if (lang === "te") {
          setVoiceNotice(
            "మీ పరికరంలో తెలుగు వాయిస్ ప్యాక్ అందుబాటులో లేదు; బ్రౌజర్ డిఫాల్ట్ రీడర్‌తో ప్రయత్నిస్తోంది. (Telugu TTS voice unavailable on this device — using browser default or switch to English)."
          );
        }
      }

      utterance.rate = 0.92;
      utterance.pitch = 1.0;

      utterance.onstart = () => setStatus("playing");
      utterance.onend = () => setStatus("idle");
      utterance.onerror = () => {
        setStatus("idle");
      };

      window.speechSynthesis.speak(utterance);
      setStatus("playing");
    },
    [isSupported, voices]
  );

  const pause = useCallback(() => {
    if (!isSupported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setStatus("paused");
    }
  }, [isSupported]);

  const resume = useCallback(() => {
    if (!isSupported) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setStatus("playing");
    }
  }, [isSupported]);

  const hasTeluguVoice = voices.some((v) => v.lang.toLowerCase().startsWith("te"));

  return {
    isSupported,
    hasTeluguVoice,
    status,
    voiceNotice,
    speak,
    pause,
    resume,
    stop,
  };
}
