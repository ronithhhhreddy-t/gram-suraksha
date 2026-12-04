import React from "react";
import { Pause, Play, RotateCcw, Square, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { useSpeechGuidance } from "@/hooks/useSpeechGuidance";

interface VoiceGuidanceButtonProps {
  textTe: string;
  textEn: string;
  labelTe?: string;
  labelEn?: string;
  compact?: boolean;
}

export const VoiceGuidanceButton: React.FC<VoiceGuidanceButtonProps> = ({
  textTe,
  textEn,
  labelTe = "వాయిస్ ద్వారా వినండి",
  labelEn = "Listen with Voice Guidance",
  compact = false,
}) => {
  const { lang, t } = useLanguage();
  const { isSupported, status, voiceNotice, speak, pause, resume, stop } = useSpeechGuidance();

  const textToRead = lang === "te" ? textTe : textEn;

  if (!isSupported || status === "unsupported") {
    return (
      <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
        <VolumeX className="h-4 w-4 shrink-0" />
        <span>
          {t(
            "ఈ బ్రౌజర్‌లో వాయిస్ రీడర్ సపోర్ట్ లేదు.",
            "Voice guidance is not supported in this browser."
          )}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        {status === "idle" && (
          <Button
            type="button"
            variant="secondary"
            size={compact ? "sm" : "default"}
            onClick={() => speak(textToRead, lang)}
            className="border border-[#1B4332]/20"
            aria-label={t(labelTe, labelEn)}
          >
            <Volume2 className="h-4 w-4 text-[#1B4332]" />
            <span>{t(labelTe, labelEn)}</span>
          </Button>
        )}

        {status === "playing" && (
          <>
            <Button
              type="button"
              variant="accent"
              size={compact ? "sm" : "default"}
              onClick={pause}
              aria-label={t("ఆపు (Pause)", "Pause")}
            >
              <Pause className="h-4 w-4" />
              <span>{t("ఆపు (Pause)", "Pause")}</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size={compact ? "sm" : "default"}
              onClick={stop}
              aria-label={t("పూర్తిగా ఆపు", "Stop")}
            >
              <Square className="h-4 w-4" />
              <span>{t("నిలిపివేయి", "Stop")}</span>
            </Button>
          </>
        )}

        {status === "paused" && (
          <>
            <Button
              type="button"
              variant="default"
              size={compact ? "sm" : "default"}
              onClick={resume}
              aria-label={t("కొనసాగించు", "Resume")}
            >
              <Play className="h-4 w-4" />
              <span>{t("కొనసాగించు (Resume)", "Resume")}</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size={compact ? "sm" : "default"}
              onClick={() => speak(textToRead, lang)}
              aria-label={t("మళ్ళీ ప్రారంభించు", "Restart")}
            >
              <RotateCcw className="h-4 w-4" />
              <span>{t("మళ్ళీ వినండి", "Restart")}</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size={compact ? "sm" : "default"}
              onClick={stop}
              aria-label={t("ఆపు", "Stop")}
            >
              <Square className="h-4 w-4" />
              <span>{t("ఆపు", "Stop")}</span>
            </Button>
          </>
        )}
      </div>

      {voiceNotice && (
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 max-w-md">
          {voiceNotice}
        </p>
      )}
    </div>
  );
};
