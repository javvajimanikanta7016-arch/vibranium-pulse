import {
  useEffect,
  useState,
} from "react";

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
  ListTodo,
  Settings,
  ShieldCheck,
  Square,
} from "lucide-react";

import type { ChatStatus } from "ai";


import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";


import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";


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


import {
  getChatHistory,
  sendChatMessage,
} from "@/lib/jarvis-api";


import { useSpeech } from "@/hooks/use-speech";

import {
  useVoice,
} from "@/hooks/use-voice";


import { cn } from "@/lib/utils";


import {
  GoalsPanel,
  LearningPanel,
  MemoryPanel,
  NotesPanel,
  PlanningPanel,
  SettingsPanel,
} from "./panels";


import type {
  ChatMessage,
  JarvisMode,
  Section,
  VibraniumAtomState,
} from "./types";


import { VibraniumAtom } from "./vibranium-atom";

type AppSection = Section | "planning";


// ==================================================
// NAVIGATION
// ==================================================

const navItems = [
  {
    id: "home",
    label: "Home",
    icon: Home,
  },

  {
    id: "chat",
    label: "Chat",
    icon: MessageSquare,
  },

  {
    id: "memory",
    label: "Memory",
    icon: BrainCircuit,
  },

  {
    id: "learning",
    label: "Learning",
    icon: BookOpen,
  },

  {
    id: "goals",
    label: "Goals",
    icon: CircleDot,
  },

  {
    id: "notes",
    label: "Notes",
    icon: NotebookPen,
  },

    {
    id: "planning",
    label: "Planning",
    icon: ListTodo,
  },

  {
    id: "settings",
    label: "Settings",
    icon: Settings,
  },
] as const;


// ==================================================
// INITIAL CHAT MESSAGE
// ==================================================

const initialMessages: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hello. All systems are online. How may I assist you?",
  },
];


// ==================================================
// STATUS LABELS
// ==================================================

const statusLabels: Record<
  JarvisMode,
  string
> = {

  IDLE:
    "Ready",

  LISTENING:
    "Listening...",

  THINKING:
    "Thinking...",

  SPEAKING:
    "JARVIS is speaking...",
};


// ==================================================
// MODE → ATOM STATE
// ==================================================

const atomStateByMode: Record<
  JarvisMode,
  VibraniumAtomState
> = {

  IDLE:
    "idle",

  LISTENING:
    "listening",

  THINKING:
    "thinking",

  SPEAKING:
    "speaking",
};


// ==================================================
// MAIN COMPONENT
// ==================================================

export function JarvisApp() {

  // =================================================
  // UI STATE
  // =================================================

  const [
    section,
    setSection,
  ] = useState<AppSection>("home");


  const [
    collapsed,
    setCollapsed,
  ] = useState(false);


  const [
    mode,
    setMode,
  ] = useState<JarvisMode>("IDLE");


  const [
    messages,
    setMessages,
  ] = useState<ChatMessage[]>(
    initialMessages,
  );


  const [
    busy,
    setBusy,
  ] = useState(false);

  function createMessageId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}


  // =================================================
  // SPEECH OUTPUT
  // =================================================

  const {
    speak,
    stop,
  } = useSpeech();


  // =================================================
  // LOAD CHAT HISTORY
  // =================================================

  useEffect(() => {

    let cancelled = false;


    const restoreHistory =
      async () => {

        try {

          console.log(
            "[Chat] Loading conversation history...",
          );


          const history =
            await getChatHistory();


          if (
            cancelled
          ) {

            return;

          }


          console.log(
            "[Chat] History received:",
            history,
          );


          const restoredMessages:
            ChatMessage[] =
            history.map(
              (
                message,
              ) => ({

                id:
                  createMessageId(),

                role:
                  message.role,

                content:
                  message.text,

              }),
            );


          if (
            restoredMessages.length >
            0
          ) {

            setMessages(
              restoredMessages,
            );

          }

        } catch (error) {

          console.error(
            "[Chat] Failed to restore history:",
            error,
          );

        }

      };


    void restoreHistory();


    return () => {

      cancelled = true;

    };

  }, []);

useEffect(() => {
  const hour = new Date().getHours();

  let greeting = "Hello";

  if (hour >= 5 && hour < 12) {
    greeting = "Good morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good afternoon";
  } else if (hour >= 17 && hour < 22) {
    greeting = "Good evening";
  } else {
    greeting = "Good night";
  }

  const message =
    `${greeting}. All systems are online. How can I assist you?`;

  setMessages((items) => {
    const hasRealConversation =
      items.some((item) => item.id !== "welcome");

    if (hasRealConversation) {
      return items;
    }

    return [
      {
        id: "welcome",
        role: "assistant",
        content: message,
      },
    ];
  });

  const shouldSpeak =
    !sessionStorage.getItem("jarvis-welcome-spoken");

  if (shouldSpeak) {
    sessionStorage.setItem(
      "jarvis-welcome-spoken",
      "true",
    );

    speak(message);
  }
}, [speak]);  


  // =================================================
  // SUBMIT MESSAGE
  // =================================================

  const submit = async ({
    text,
  }: {
    text: string;
  }) => {

    const message =
      text.trim();


    // -----------------------------------------------
    // Validate
    // -----------------------------------------------

    if (
      !message ||
      busy
    ) {

      return;

    }


    // -----------------------------------------------
    // Open Chat section
    // -----------------------------------------------

    setSection(
      "chat",
    );


    // -----------------------------------------------
    // Add user message
    // -----------------------------------------------

    setMessages(
      (
        items,
      ) => [

        ...items,

        {

          id:
            createMessageId(),

          role:
            "user",

          content:
            message,

        },

      ],
    );


    // -----------------------------------------------
    // Start processing
    // -----------------------------------------------

    setBusy(
      true,
    );

    setMode(
      "THINKING",
    );


    try {

      // ---------------------------------------------
      // Ask real Jarvis backend
      // ---------------------------------------------

      const reply =
        await sendChatMessage(
          message,
        );


      // ---------------------------------------------
      // Display reply
      // ---------------------------------------------

      setMessages(
        (
          items,
        ) => [

          ...items,

          {

            id:
              createMessageId(),

            role:
              "assistant",

            content:
              reply,

          },

        ],
      );


      // ---------------------------------------------
      // Speak reply
      // ---------------------------------------------

      speak(
        reply,
        {

          // Speech started
          onStart: () => {

            setMode(
              "SPEAKING",
            );

          },


          // Speech finished
          onEnd: () => {

            setMode(
              "IDLE",
            );

            setBusy(
              false,
            );

          },


          // Speech failed
          onError: () => {

            setMode(
              "IDLE",
            );

            setBusy(
              false,
            );

          },

        },
      );

    } catch (error) {

      // ---------------------------------------------
      // Stop speech
      // ---------------------------------------------

      stop();


      const detail =
        error instanceof Error
          ? error.message
          : "Connection interrupted";


      // ---------------------------------------------
      // Display error
      // ---------------------------------------------

      setMessages(
        (
          items,
        ) => [

          ...items,

          {

            id:
              createMessageId(),

            role:
              "assistant",

            content:
              `${detail}. Check that the Flask service is running and the API URL is configured.`,

            error:
              true,

          },

        ],
      );


      // ---------------------------------------------
      // Reset
      // ---------------------------------------------

      setMode(
        "IDLE",
      );

      setBusy(
        false,
      );

    }

  };


  // =================================================
  // VOICE INPUT
  // =================================================

  const {
    listening,
    supported,
    error:
      voiceError,
    startListening,
    stopListening,
  } = useVoice({

    onTranscript:
      (
        text,
      ) => {

        void submit({
          text,
        });

      },

  });


  // =================================================
  // TOGGLE LISTENING
  // =================================================

  const toggleListening =
    () => {

      if (
        busy
      ) {

        return;

      }


      if (
        !supported
      ) {

        console.error(
          "Speech recognition is not supported by this browser.",
        );

        return;

      }


      if (
        listening
      ) {

        stopListening();

        setMode(
          "IDLE",
        );

        return;

      }


      setMode(
        "LISTENING",
      );


      startListening();

    };


  // =================================================
  // STOP SPEAKING
  // =================================================

  const stopSpeaking =
    () => {

      stop();

      setMode(
        "IDLE",
      );

      setBusy(
        false,
      );

    };


  // =================================================
  // RENDER
  // =================================================

  return (

    <main
      className="jarvis-shell"
    >


      {/* ============================================
          SIDEBAR
      ============================================ */}

      <aside
        className={cn(
          "jarvis-sidebar",

          collapsed &&
            "is-collapsed",
        )}
      >


        {/* ------------------------------------------
            BRAND
        ------------------------------------------ */}

        <div
          className="brand-lockup"
        >

          <div
            className="brand-mark"
          >

            <span />

          </div>


          <div>

            <strong>
              JARVIS
            </strong>

            <small>
              NEURAL OS
            </small>

          </div>

        </div>


        {/* ------------------------------------------
            COLLAPSE
        ------------------------------------------ */}

        <Button
          className="collapse-button"
          variant="ghost"
          size="icon"

          onClick={() =>
            setCollapsed(
              (
                value,
              ) =>
                !value,
            )
          }

          aria-label={
            collapsed
              ? "Expand sidebar"
              : "Collapse sidebar"
          }
        >

          {
            collapsed ? (
              <ChevronRight />
            ) : (
              <ChevronLeft />
            )
          }

        </Button>


        {/* ------------------------------------------
            NAVIGATION
        ------------------------------------------ */}

        <nav
          aria-label="Primary navigation"
        >

          {
            navItems.map(
              (
                item,
              ) => (

                <Button
                  key={
                    item.id
                  }

                  variant="ghost"

                  className={cn(
                    "nav-button",

                    section ===
                      item.id &&
                      "is-active",
                  )}

                  onClick={() =>
                    setSection(
                      item.id as Section,
                    )
                  }

                  title={
                    item.label
                  }
                >

                  <item.icon />

                  <span>
                    {
                      item.label
                    }
                  </span>

                </Button>

              ),
            )
          }

        </nav>


        {/* ------------------------------------------
            SYSTEM STATUS
        ------------------------------------------ */}

        <div
          className="system-chip"
        >

          <ShieldCheck />

          <span>

            <small>
              SYSTEM
            </small>

            <strong>
              SECURE
            </strong>

          </span>

        </div>

      </aside>


      {/* ============================================
          WORKSPACE
      ============================================ */}

      <section
        className="workspace"
      >


        {/* ------------------------------------------
            TOP BAR
        ------------------------------------------ */}

        <header
          className="topbar"
        >

          <div>

            <span
              className="mobile-menu"
            >
              <Menu />
            </span>

            <h1>
              JARVIS
            </h1>

          </div>


          <div
            className="online-status"
          >

            <i />

            ONLINE

          </div>

        </header>


        {/* ==========================================
            HOME / CHAT
        ========================================== */}

        {
          section === "home" ? (

            <div className="home-view">

              <section className="home-core">

                  <div className="home-eyebrow">
                    JARVIS CORE
                  </div>

                  <div className="home-atom">
                    <VibraniumAtom
                      state={atomStateByMode[mode]}
                    />
                  </div>

                  <div className="home-title">
                    <h2>JARVIS</h2>

                    <span>
                      PERSONAL AI SYSTEM
                    </span>
                  </div>

                  <p className="home-description">
                    Built to understand, learn, remember,
                    reason, and interact with its user.
                  </p>

                  <div className="home-divider" />

                  <div className="home-birth">

                    <small>
                      BORN
                    </small>

                    <strong>
                      18 JULY 2026
                    </strong>

                  </div>

              </section>

            </div>

          ) : section === "chat" ? (

            <div className="command-view">


              {/* ====================================
                  REACTOR
              ==================================== */}

              <section
                className="reactor-zone"
              >


                {/* Left telemetry */}

                <div
                  className="telemetry telemetry-left"
                >

                  <span>
                    CORE
                  </span>

                  <strong>
                    STABLE
                  </strong>

                </div>


                {/* Vibranium Atom */}

                <VibraniumAtom
                  state={
                    atomStateByMode[
                      mode
                    ]
                  }
                />


                {/* Right telemetry */}

                <div
                  className="telemetry telemetry-right"
                >

                  <span>
                    SYNC
                  </span>

                  <strong>

                    {
                      mode ===
                      "IDLE"
                        ? "98.7%"
                        : "ACTIVE"
                    }

                  </strong>

                </div>


                {/* Mode readout */}

                <div
                  className="mode-readout"
                >

                  <small>

                    {
                      mode ===
                      "IDLE"
                        ? "AWAITING DIRECTIVE"
                        : "NEURAL ACTIVITY"
                    }

                  </small>


                  <strong>

                    {
                      statusLabels[
                        mode
                      ]
                    }

                  </strong>

                </div>

              </section>


              {/* ====================================
                  CHAT CONSOLE
              ==================================== */}

              <section
                className="chat-console"
              >


                {/* Conversation heading */}

                <div
                  className="console-heading"
                >

                  <span>
                    CONVERSATION STREAM
                  </span>

                  <span>

                    {
                      messages.length
                        .toString()
                        .padStart(
                          2,
                          "0",
                        )
                    }{" "}

                    ENTRIES

                  </span>

                </div>


                {/* Conversation */}

                <Conversation
                  className="chat-window"
                >

                  <ConversationContent
                    className="conversation-content"
                  >


                    {/* Messages */}

                    {
                      messages.map(
                        (
                          message,
                        ) => (

                          <Message
                            key={
                              message.id
                            }

                            from={
                              message.role
                            }
                          >

                            <div
                              className="message-label"
                            >

                              {
                                message.role ===
                                "user"
                                  ? "YOU"
                                  : "JARVIS"
                              }

                            </div>


                            <MessageContent
                              className={cn(
                                "jarvis-message",

                                message.error &&
                                  "message-error",
                              )}
                            >

                              <MessageResponse>

                                {
                                  message.content
                                }

                              </MessageResponse>

                            </MessageContent>

                          </Message>

                        ),
                      )
                    }


                    {/* Thinking */}

                    {
                      mode ===
                      "THINKING" && (

                        <div
                          className="thinking-line"
                        >

                          <Shimmer>
                            Analyzing directive...
                          </Shimmer>

                        </div>

                      )
                    }

                  </ConversationContent>


                  <ConversationScrollButton />

                </Conversation>


                {/* ==================================
                    INPUT
                ================================== */}

                <PromptInput
                  className="jarvis-composer"

                  onSubmit={(
                    message,
                  ) =>
                    submit({
                      text:
                        message.text ??
                        "",
                    })
                  }
                >


                  {/* Text input */}

                  <PromptInputTextarea
                    placeholder="Talk to JARVIS..."
                    disabled={
                      busy
                    }
                  />


                  <PromptInputFooter>


                    <PromptInputTools>


                      {/* --------------------------------
                          MICROPHONE
                      -------------------------------- */}

                      <PromptInputButton

                        type="button"

                        aria-label={
                          listening
                            ? "Stop voice input"
                            : "Start voice input"
                        }

                        onClick={
                          toggleListening
                        }

                        className={cn(
                          "mic-button",

                          listening &&
                            "is-listening",
                        )}
                      >

                        <Mic />

                      </PromptInputButton>


                      {/* --------------------------------
                          HINT / ERROR
                      -------------------------------- */}

                      {
                        voiceError ? (

                          <span
                            className="input-hint"
                          >

                            {
                              voiceError
                            }

                          </span>

                        ) : !supported ? (

                          <span
                            className="input-hint"
                          >

                            VOICE INPUT NOT SUPPORTED

                          </span>

                        ) : (

                          <span
                            className="input-hint"
                          >

                            {
                              listening
                                ? "LISTENING"
                                : "ENTER TO TRANSMIT"
                            }

                          </span>

                        )
                      }

                    </PromptInputTools>


                    {/* ==================================
                        SEND / STOP
                    ================================== */}

                    {
                      mode ===
                      "SPEAKING" ? (

                        <PromptInputButton

                          type="button"

                          aria-label="Stop speaking"

                          onClick={
                            stopSpeaking
                          }

                          className="stop-button"
                        >

                          <Square />

                        </PromptInputButton>

                      ) : (

                        <PromptInputSubmit

                          status={
                            (
                              busy
                                ? "submitted"
                                : "ready"
                            ) as ChatStatus
                          }

                          disabled={
                            busy
                          }

                        />

                      )
                    }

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

          ) : section === "planning" ? (

            <PlanningPanel />

          ) : (

            <SettingsPanel />

          )
        }


      </section>


      {/* ============================================
          MOBILE NAV
      ============================================ */}

      <nav
        className="mobile-nav"
        aria-label="Mobile navigation"
      >

        {
          navItems
            .slice(
              0,
              6,
            )
            .map(
              (
                item,
              ) => (

                <Button

                  key={
                    item.id
                  }

                  variant="ghost"

                  className={cn(
                    section ===
                      item.id &&
                      "is-active",
                  )}

                  onClick={() =>
                    setSection(
                      item.id,
                    )
                  }

                  aria-label={
                    item.label
                  }
                >

                  <item.icon />

                  <small>
                    {
                      item.label
                    }
                  </small>

                </Button>

              ),
            )
        }

      </nav>

    </main>
  );
}