import React, { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/auth-context";
import { createEmptyContext, type UserContext } from "@/lib/nlp-engine";
import type { Scheme } from "@/lib/schemes-data";

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  schemes?: Scheme[];
}

interface ChatContextType {
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  context: UserContext;
  setContext: React.Dispatch<React.SetStateAction<UserContext>>;
}

const ChatCtx = createContext<ChatContextType | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [context, setContext] = useState<UserContext>(createEmptyContext());

  // Clear chat on logout
  useEffect(() => {
    if (!user) {
      setMessages([]);
      setContext(createEmptyContext());
    }
  }, [user]);

  return (
    <ChatCtx.Provider value={{ messages, setMessages, context, setContext }}>
      {children}
    </ChatCtx.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatCtx);
  if (!ctx) throw new Error("useChat must be used within ChatProvider");
  return ctx;
}
