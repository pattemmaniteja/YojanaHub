import { useEffect, useRef, useState, useCallback } from "react";
import type { Language } from "@/lib/i18n";

// Map app language codes to BCP-47 locale tags used by Web Speech API
export const LANG_TO_LOCALE: Record<Language, string> = {
  en: "en-IN",
  hi: "hi-IN",
  ta: "ta-IN",
  te: "te-IN",
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: any) => void) | null;
  onerror: ((e: any) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

function getSpeechRecognitionCtor():
  | (new () => SpeechRecognitionLike)
  | null {
  if (typeof window === "undefined") return null;
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function isVoiceInputSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function isVoiceOutputSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/**
 * Speak text aloud in the given app language. Cancels any ongoing speech first.
 */
export function speak(text: string, lang: Language) {
  if (!isVoiceOutputSupported()) return;
  const synth = window.speechSynthesis;
  synth.cancel();

  const locale = LANG_TO_LOCALE[lang];
  // Strip markdown bold markers and emoji-heavy noise lightly
  const clean = text.replace(/\*\*/g, "").replace(/\n+/g, ". ");

  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = locale;
  utter.rate = 1;
  utter.pitch = 1;

  // Try to pick a matching voice if available
  const voices = synth.getVoices();
  const match =
    voices.find((v) => v.lang?.toLowerCase() === locale.toLowerCase()) ||
    voices.find((v) => v.lang?.toLowerCase().startsWith(lang.toLowerCase()));
  if (match) utter.voice = match;

  synth.speak(utter);
}

export function stopSpeaking() {
  if (isVoiceOutputSupported()) window.speechSynthesis.cancel();
}

interface UseVoiceInputOptions {
  lang: Language;
  onResult: (transcript: string) => void;
  onError?: (msg: string) => void;
}

export function useVoiceInput({ lang, onResult, onError }: UseVoiceInputOptions) {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const supported = isVoiceInputSupported();

  // Preload voices (some browsers populate them async)
  useEffect(() => {
    if (isVoiceOutputSupported()) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  const start = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      onError?.("Voice input not supported in this browser");
      return;
    }
    // Stop any existing
    recognitionRef.current?.abort();

    const rec = new Ctor();
    rec.lang = LANG_TO_LOCALE[lang];
    rec.interimResults = false;
    rec.continuous = false;

    rec.onresult = (e: any) => {
      const transcript = Array.from(e.results)
        .map((r: any) => r[0]?.transcript ?? "")
        .join(" ")
        .trim();
      if (transcript) onResult(transcript);
    };
    rec.onerror = (e: any) => {
      onError?.(e?.error || "Voice recognition error");
      setIsListening(false);
    };
    rec.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = rec;
    try {
      rec.start();
      setIsListening(true);
    } catch (err) {
      onError?.("Could not start voice input");
      setIsListening(false);
    }
  }, [lang, onResult, onError]);

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  return { isListening, start, stop, supported };
}
