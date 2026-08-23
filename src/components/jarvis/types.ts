export type JarvisMode = "IDLE" | "LISTENING" | "THINKING" | "SPEAKING";
export type VibraniumAtomState = "idle" | "listening" | "thinking" | "speaking";
export type Section = "home" | "chat" | "memory" | "learning" | "goals" | "notes" | "settings";
export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  error?: boolean;
};
