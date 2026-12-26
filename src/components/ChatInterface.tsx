import { useState, useRef, useEffect } from "react";
import { Send, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { processMessage, createEmptyContext } from "@/lib/nlp-engine";
import type { Scheme } from "@/lib/schemes-data";
import SchemeCard from "@/components/SchemeCard";
import { useChat, type ChatMessage } from "@/lib/chat-context";
import { useVoiceInput, speak, stopSpeaking, isVoiceOutputSupported } from "@/lib/use-voice";
import { toast } from "sonner";

export default function ChatInterface() {
  const { t, lang } = useI18n();
  const { messages, setMessages, context, setContext } = useChat();
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleVoiceResult = (transcript: string) => {
    setInput(transcript);
    // Auto-send the recognized utterance
    sendMessage(transcript);
  };

  const { isListening, start: startListening, stop: stopListening, supported: voiceInputSupported } =
    useVoiceInput({
      lang,
      onResult: handleVoiceResult,
      onError: (msg) => toast.error(msg),
    });

  const toggleMic = () => {
    if (isListening) {
      stopListening();
    } else {
      stopSpeaking();
      startListening();
    }
  };

  const toggleVoiceOutput = () => {
    setVoiceOutputEnabled((v) => {
      if (v) stopSpeaking();
      return !v;
    });
  };

  // Add welcome message if empty
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ id: "welcome", role: "bot", text: t.welcomeMessage }]);
    }
  }, [messages.length, setMessages, t.welcomeMessage]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Stop any ongoing speech when language changes
  useEffect(() => {
    stopSpeaking();
  }, [lang]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", text: trimmed };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const result = processMessage(trimmed, context, t);
      setContext(result.newContext);
      const botMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "bot",
        text: result.message,
        schemes: result.schemes.length > 0 ? result.schemes : undefined,
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);

      // Speak the bot reply in the current language
      if (voiceOutputEnabled && isVoiceOutputSupported()) {
        speak(result.message, lang);
      }
    }, 600);
  };

  const handleSend = () => sendMessage(input);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {context.domain && (
        <div className="bg-muted px-4 py-2 text-xs text-muted-foreground flex flex-wrap gap-3 border-b">
          <span className="font-semibold text-primary">{t.domain}: {context.domain}</span>
          {context.age && <span>{t.age}: {context.age}</span>}
          {context.income && <span>{t.income}: ₹{context.income.toLocaleString()}</span>}
          {context.state && <span>{t.state}: {context.state}</span>}
          {context.category && <span>{t.category}: {context.category}</span>}
          {context.gender && <span>{t.gender}: {context.gender}</span>}
          {context.has_land !== null && <span>{t.land}: {context.has_land ? t.yes : t.no}</span>}
          <button
            className="ml-auto text-destructive hover:underline"
            onClick={() => {
              setContext(createEmptyContext());
              setMessages(prev => [...prev, {
                id: crypto.randomUUID(),
                role: "bot",
                text: t.contextCleared,
              }]);
            }}
          >
            {t.reset}
          </button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in-up`}
          >
            <div className={`max-w-[85%] md:max-w-[70%] ${msg.role === "user" ? "chat-bubble-user" : "chat-bubble-bot"} rounded-2xl px-4 py-3`}>
              <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              {msg.schemes && msg.schemes.length > 0 && (
                <div className="mt-4 space-y-3">
                  {msg.schemes.map(s => (
                    <SchemeCard key={s.id} scheme={s} showSave={true} />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start animate-fade-in-up">
            <div className="chat-bubble-bot rounded-2xl px-4 py-3 flex gap-1.5">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t bg-card px-4 py-3">
        <div className="container mx-auto flex gap-2 max-w-3xl items-center">
          {isVoiceOutputSupported() && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={toggleVoiceOutput}
              className="rounded-xl shrink-0"
              title={voiceOutputEnabled ? "Mute voice replies" : "Enable voice replies"}
              aria-label={voiceOutputEnabled ? "Mute voice replies" : "Enable voice replies"}
            >
              {voiceOutputEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-muted-foreground" />}
            </Button>
          )}
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? "Listening..." : t.typeMessage}
            className="flex-1 rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          {voiceInputSupported && (
            <Button
              type="button"
              variant={isListening ? "destructive" : "outline"}
              size="icon"
              onClick={toggleMic}
              className="rounded-xl shrink-0"
              title={isListening ? "Stop listening" : "Speak"}
              aria-label={isListening ? "Stop listening" : "Speak"}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </Button>
          )}
          <Button onClick={handleSend} disabled={!input.trim()} className="rounded-xl px-4">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
