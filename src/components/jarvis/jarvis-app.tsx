import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Home,
  Menu,
  MessageSquare,
  Mic,
  NotebookPen,
  Settings,
  ShieldCheck,
  Volume2,
} from "lucide-react";
import type { ChatStatus } from "ai";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputButton,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";
import { sendChatMessage } from "@/lib/jarvis-api";
import { cn } from "@/lib/utils";
import { GoalsPanel, LearningPanel, MemoryPanel, NotesPanel, SettingsPanel } from "./panels";
import type { ChatMessage, JarvisMode, Section, VibraniumAtomState } from "./types";
import { VibraniumAtom } from "./vibranium-atom";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "memory", label: "Memory", icon: BrainCircuit },
  { id: "learning", label: "Learning", icon: BookOpen },
  { id: "goals", label: "Goals", icon: CircleDot },
  { id: "notes", label: "Notes", icon: NotebookPen },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

const initialMessages: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content: "Good afternoon. All systems are online. How may I assist you?",
  },
];

const statusLabels: Record<JarvisMode, string> = {
  IDLE: "Ready",
  LISTENING: "Listening...",
  THINKING: "Thinking...",
  SPEAKING: "JARVIS is speaking...",
};

const atomStateByMode: Record<JarvisMode, VibraniumAtomState> = {
  IDLE: "idle",
  LISTENING: "listening",
  THINKING: "thinking",
  SPEAKING: "speaking",
};

export function JarvisApp() {
  const [section, setSection] = useState<Section>("home");
  const [collapsed, setCollapsed] = useState(false);
  const [mode, setMode] = useState<JarvisMode>("IDLE");
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [busy, setBusy] = useState(false);
  const speakingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (speakingTimer.current) clearTimeout(speakingTimer.current);
    },
    [],
  );

  const submit = async ({ text }: { text: string }) => {
    const message = text.trim();
    if (!message || busy) return;
    setSection("chat");
    setMessages((items) => [...items, { id: crypto.randomUUID(), role: "user", content: message }]);
    setBusy(true);
    setMode("THINKING");
    try {
      const reply = await sendChatMessage(message);
      setMessages((items) => [
        ...items,
        { id: crypto.randomUUID(), role: "assistant", content: reply },
      ]);
      setMode("SPEAKING");
      speakingTimer.current = setTimeout(
        () => {
          setMode("IDLE");
          setBusy(false);
        },
        Math.min(6500, Math.max(2200, reply.length * 22)),
      );
    } catch (error) {
      const detail = error instanceof Error ? error.message : "Connection interrupted";
      setMessages((items) => [
        ...items,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: `${detail}. Check that the Flask service is running and the API URL is configured.`,
          error: true,
        },
      ]);
      setMode("IDLE");
      setBusy(false);
    }
  };

  const toggleListening = () => {
    if (busy) return;
    setMode((current) => (current === "LISTENING" ? "IDLE" : "LISTENING"));
  };

  return (
    <main className="jarvis-shell">
      <aside className={cn("jarvis-sidebar", collapsed && "is-collapsed")}>
        <div className="brand-lockup">
          <div className="brand-mark">
            <span />
          </div>
          <div>
            <strong>JARVIS</strong>
            <small>NEURAL OS</small>
          </div>
        </div>
        <Button
          className="collapse-button"
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed((value) => !value)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </Button>
        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={cn("nav-button", section === item.id && "is-active")}
              onClick={() => setSection(item.id)}
              title={item.label}
            >
              <item.icon />
              <span>{item.label}</span>
            </Button>
          ))}
        </nav>
        <div className="system-chip">
          <ShieldCheck />
          <span>
            <small>SYSTEM</small>
            <strong>SECURE</strong>
          </span>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <span className="mobile-menu">
              <Menu />
            </span>
            <h1>JARVIS</h1>
          </div>
          <div className="online-status">
            <i /> ONLINE
          </div>
        </header>
        {section === "home" || section === "chat" ? (
          <div className="command-view">
            <section className="reactor-zone">
              <div className="telemetry telemetry-left">
                <span>CORE</span>
                <strong>STABLE</strong>
              </div>
              <VibraniumAtom state={atomStateByMode[mode]} />
              <div className="telemetry telemetry-right">
                <span>SYNC</span>
                <strong>{mode === "IDLE" ? "98.7%" : "ACTIVE"}</strong>
              </div>
              <div className="mode-readout">
                <small>{mode === "IDLE" ? "AWAITING DIRECTIVE" : "NEURAL ACTIVITY"}</small>
                <strong>{statusLabels[mode]}</strong>
              </div>
            </section>
            <section className="chat-console">
              <div className="console-heading">
                <span>CONVERSATION STREAM</span>
                <span>{messages.length.toString().padStart(2, "0")} ENTRIES</span>
              </div>
              <Conversation className="chat-window">
                <ConversationContent className="conversation-content">
                  {messages.map((message) => (
                    <Message key={message.id} from={message.role}>
                      <div className="message-label">
                        {message.role === "user" ? "YOU" : "JARVIS"}
                      </div>
                      <MessageContent
                        className={cn("jarvis-message", message.error && "message-error")}
                      >
                        <MessageResponse>{message.content}</MessageResponse>
                      </MessageContent>
                    </Message>
                  ))}
                  {mode === "THINKING" && (
                    <div className="thinking-line">
                      <Shimmer>Analyzing directive...</Shimmer>
                    </div>
                  )}
                </ConversationContent>
                <ConversationScrollButton />
              </Conversation>
              <PromptInput
                className="jarvis-composer"
                onSubmit={(message) => submit({ text: message.text ?? "" })}
              >
                <PromptInputTextarea placeholder="Talk to JARVIS..." disabled={busy} />
                <PromptInputFooter>
                  <PromptInputTools>
                    <PromptInputButton
                      type="button"
                      aria-label="Voice input"
                      onClick={toggleListening}
                      className={cn("mic-button", mode === "LISTENING" && "is-listening")}
                    >
                      <Mic />
                    </PromptInputButton>
                    <span className="input-hint">ENTER TO TRANSMIT</span>
                  </PromptInputTools>
                  <PromptInputSubmit
                    status={(busy ? "submitted" : "ready") as ChatStatus}
                    disabled={busy}
                  />
                </PromptInputFooter>
              </PromptInput>
            </section>
          </div>
        ) : section === "memory" ? (
          <MemoryPanel />
        ) : section === "learning" ? (
          <LearningPanel />
        ) : section === "goals" ? (
          <GoalsPanel />
        ) : section === "notes" ? (
          <NotesPanel />
        ) : (
          <SettingsPanel />
        )}
      </section>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navItems.slice(0, 6).map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            className={cn(section === item.id && "is-active")}
            onClick={() => setSection(item.id)}
            aria-label={item.label}
          >
            <item.icon />
            <small>{item.label}</small>
          </Button>
        ))}
      </nav>
      {mode === "SPEAKING" && (
        <div className="speech-indicator">
          <Volume2 /> Voice synthesis active
        </div>
      )}
    </main>
  );
}
