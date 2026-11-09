import { useEffect, useMemo, useState } from "react";
import {
  addNote,
  getNotes,
  getGoals,
  type JarvisNote,
} from "@/lib/jarvis-api";
import {
  BookOpen,
  BrainCircuit,
  Check,
  CircleDot,
  Flag,
  Goal,
  Plus,
  Search,
  Trash2,
  Trophy,
} from "lucide-react";
import {
  generatePlan,
  JarvisTask,
} from "@/lib/jarvis-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { getMemory } from "@/lib/jarvis-api";
import { getLearning } from "@/lib/jarvis-api";

const memories = [
  ["Identity", "Primary role", "Personal intelligence system"],
  ["Goals", "North star", "Become an exceptional software engineer"],
  ["Interests", "Active focus", "AI systems and clean architecture"],
  ["Learning", "Preferred pace", "Progressive, concept-first lessons"],
  ["Communication", "Preferred feedback", "Use examples"],
  ["Behavior", "Assistant style", "Direct, calm, and proactive"],
  ["Growth", "Current emphasis", "Building deeper technical judgment"],
];

export function MemoryPanel() {
  const [memory, setMemory] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMemory() {
      try {
        const data = await getMemory();
        setMemory(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load memory");
      } finally {
        setLoading(false);
      }
    }

    loadMemory();
  }, []);

  if (loading) {
    return (
      <PanelShell eyebrow="KNOWLEDGE MATRIX" title="Memory">
        <p>Loading memory...</p>
      </PanelShell>
    );
  }

  if (error) {
    return (
      <PanelShell eyebrow="KNOWLEDGE MATRIX" title="Memory">
        <p>{error}</p>
      </PanelShell>
    );
  }

  const memories = [
    ["Identity", "Name", memory?.identity?.name || "Not set"],
    ["Identity", "Education", memory?.identity?.education || "Not set"],
    ["Identity", "Occupation", memory?.identity?.occupation || "Not set"],
    ["Learning", "Style", memory?.learning?.learning_style || "Not set"],
    ["Learning", "Skill level", memory?.learning?.skill_level || "Not set"],
    ["Learning", "Pace", memory?.learning?.pace || "Not set"],
    [
      "Communication",
      "Feedback style",
      memory?.communication?.feedback_style || "Not set",
    ],
  ];

  return (
    <PanelShell eyebrow="KNOWLEDGE MATRIX" title="Memory">
      <div className="panel-grid">
        {memories.map(([title, label, value]) => (
          <article className="data-card" key={`${title}-${label}`}>
            <BrainCircuit />
            <span>{title}</span>
            <small>{label}</small>
            <p>{value}</p>
          </article>
        ))}
      </div>
    </PanelShell>
  );
}

export function LearningPanel() {
  const [learning, setLearning] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLearning() {
      try {
        const data = await getLearning();
        setLearning(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load learning data");
      } finally {
        setLoading(false);
      }
    }

    loadLearning();
  }, []);

  if (loading) {
    return (
      <PanelShell eyebrow="ACTIVE CURRICULUM" title="Learning">
        <p>Loading learning data...</p>
      </PanelShell>
    );
  }

  if (error) {
    return (
      <PanelShell eyebrow="ACTIVE CURRICULUM" title="Learning">
        <p>{error}</p>
      </PanelShell>
    );
  }

  const subjects = Object.entries(learning ?? {});

  if (subjects.length === 0) {
    return (
      <PanelShell eyebrow="ACTIVE CURRICULUM" title="Learning">
        <p>No learning data available.</p>
      </PanelShell>
    );
  }

  const [subjectName, subjectData] = subjects[0] as [
    string,
    {
      completed: string[];
      current: string;
    }
  ];

  return (
    <PanelShell eyebrow="ACTIVE CURRICULUM" title="Learning">
      <div className="learning-layout">
        <article className="feature-card">
          <BookOpen />
          <small>CURRENT SUBJECT</small>

          <h3>{subjectName}</h3>

          <p>{subjectData.current || "No current lesson"}</p>

          <div className="progress-row">
            <span>Completed lessons</span>
            <strong>{subjectData.completed.length}</strong>
          </div>
        </article>

        <div className="panel-stack">
          <Metric
            label="Completed lessons"
            value={String(subjectData.completed.length)}
          />

          <Metric
            label="Current lesson"
            value={subjectData.current || "None"}
          />

          <Metric
            label="Next lesson"
            value="Not recorded"
          />
        </div>
      </div>
    </PanelShell>
  );
}

export function GoalsPanel() {
  const [goals, setGoals] = useState<{
    long_term: string[];
    short_term: string[];
  }>({
    long_term: [],
    short_term: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadGoals() {
      try {
        const data = await getGoals();

        setGoals({
          long_term: Array.isArray(data.long_term) ? data.long_term : [],
          short_term: Array.isArray(data.short_term) ? data.short_term : [],
        });
      } catch (err) {
        console.error("Goals error:", err);
        setError("Unable to load goals");
      } finally {
        setLoading(false);
      }
    }

    loadGoals();
  }, []);

  if (loading) {
    return (
      <PanelShell eyebrow="OBJECTIVE TRACKING" title="Goals">
        <p>Loading goals...</p>
      </PanelShell>
    );
  }

  if (error) {
    return (
      <PanelShell eyebrow="OBJECTIVE TRACKING" title="Goals">
        <p>{error}</p>
      </PanelShell>
    );
  }

  const cards = [
    {
      icon: <Flag />,
      title: "Long-term",
      label: "Active goals",
      value:
        goals.long_term.length > 0
          ? goals.long_term.join(", ")
          : "No long-term goals yet",
    },
    {
      icon: <CircleDot />,
      title: "Short-term",
      label: "Active goals",
      value:
        goals.short_term.length > 0
          ? goals.short_term.join(", ")
          : "No short-term goals yet",
    },
    {
      icon: <Trophy />,
      title: "Achievements",
      label: "Recorded",
      value: "No achievements recorded yet",
    },
    {
      icon: <Check />,
      title: "Next milestone",
      label: "Status",
      value: "No milestone recorded yet",
    },
  ];

  return (
    <PanelShell eyebrow="OBJECTIVE TRACKING" title="Goals">
      <div className="panel-grid goals-grid">
        {cards.map((card) => (
          <article className="data-card" key={card.title}>
            {card.icon}
            <span>{card.title}</span>
            <small>{card.label}</small>
            <p>{card.value}</p>
          </article>
        ))}
      </div>
    </PanelShell>
  );
}

export function NotesPanel() {
  const [notes, setNotes] = useState<JarvisNote[]>([]);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadNotes = async () => {
      try {
        setLoading(true);

        const result = await getNotes();

        if (!cancelled) {
          setNotes(result);
          setError(null);
        }
      } catch (error) {
        console.error("[Notes] Failed to load:", error);

        if (!cancelled) {
          setError("Unable to load notes.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadNotes();

    return () => {
      cancelled = true;
    };
  }, []);

  const visible = useMemo(
    () =>
      notes.filter((note) => {
        const content =
          `${note.title ?? ""} ${
            note.body ?? note.text ?? ""
          }`.toLowerCase();

        return content.includes(
          query.toLowerCase(),
        );
      }),
    [notes, query],
  );

  const addNewNote = async () => {
    const text = draft.trim();

    if (!text) {
      return;
    }

    try {
      await addNote(text);

      setDraft("");

      const refreshed = await getNotes();

      setNotes(refreshed);
    } catch (error) {
      console.error(
        "[Notes] Failed to save:",
        error,
      );

      setError("Unable to save note.");
    }
  };

  return (
    <PanelShell
      eyebrow="PERSONAL ARCHIVE"
      title="Notes"
    >
      <div className="notes-toolbar">
        <label>
          <Search />

          <Input
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            placeholder="Search notes"
          />
        </label>

        <label>
          <Input
            value={draft}
            onChange={(event) =>
              setDraft(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                void addNewNote();
              }
            }}
            placeholder="Add a note"
            disabled={loading}
          />

          <Button
            size="icon"
            onClick={() => void addNewNote()}
            aria-label="Add note"
            disabled={loading}
          >
            <Plus />
          </Button>
        </label>
      </div>

      {error && (
        <p className="input-hint">
          {error}
        </p>
      )}

      {loading ? (
        <div className="panel-grid">
          <article className="data-card">
            <span>LOADING</span>
            <p>Loading JARVIS notes...</p>
          </article>
        </div>
      ) : visible.length === 0 ? (
        <div className="panel-grid">
          <article className="data-card">
            <span>NO NOTES</span>
            <p>
              JARVIS has no matching notes.
            </p>
          </article>
        </div>
      ) : (
        <div className="panel-grid">
          {visible.map((note, index) => {
            const title =
              note.title ??
              "JARVIS Note";

            const body =
              note.body ??
              note.text ??
              "";

            return (
              <article
                className="data-card note-card"
                key={
                  note.id ??
                  `${title}-${index}`
                }
              >
                <div>
                  <span>{title}</span>
                  <p>{body}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </PanelShell>
  );
}

export function PlanningPanel() {
  const [action, setAction] = useState("");
  const [target, setTarget] = useState("");
  const [tasks, setTasks] = useState<JarvisTask[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const createPlan = async () => {
    const cleanAction = action.trim();
    const cleanTarget = target.trim();

    if (!cleanAction) {
      setError("Enter an action.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const result = await generatePlan(
        cleanAction,
        cleanTarget,
      );

      setTasks(result);
    } catch (err) {
      console.error("[Planning] Failed:", err);
      setError("Unable to generate plan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PanelShell
      eyebrow="TASK ORCHESTRATION"
      title="Planning"
    >
      <div className="notes-toolbar">
        <label>
          <Input
            value={action}
            onChange={(event) =>
              setAction(event.target.value)
            }
            placeholder="Action"
          />
        </label>

        <label>
          <Input
            value={target}
            onChange={(event) =>
              setTarget(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                void createPlan();
              }
            }}
            placeholder="Target"
          />

          <Button
            onClick={() => void createPlan()}
            disabled={loading}
          >
            {loading ? "Planning..." : "Generate"}
          </Button>
        </label>
      </div>

      {error && (
        <p className="input-hint">
          {error}
        </p>
      )}

      {tasks.length === 0 && !loading ? (
        <div className="panel-grid">
          <article className="data-card">
            <span>NO PLAN</span>
            <p>
              Enter an action and target to generate a
              JARVIS task plan.
            </p>
          </article>
        </div>
      ) : (
        <div className="panel-grid">
          {tasks.map((task) => (
            <article
              className="data-card"
              key={task.id}
            >
              <CircleDot />

              <span>
                TASK {task.id}
              </span>

              <small>
                {task.type} · {task.status}
              </small>

              <p>
                {task.action} {task.target}
              </p>

              {task.depends_on.length > 0 && (
                <small>
                  Depends on:{" "}
                  {task.depends_on.join(", ")}
                </small>
              )}

              {task.result && (
                <small>
                  Result: {task.result}
                </small>
              )}
            </article>
          ))}
        </div>
      )}
    </PanelShell>
  );
}

export function SettingsPanel() {
  const settings = ["Voice", "Notifications", "Microphone", "Adaptive behavior"];
  return (
    <PanelShell eyebrow="SYSTEM PARAMETERS" title="Settings">
      <div className="settings-list">
        {settings.map((setting, index) => (
          <label className="setting-row" key={setting}>
            <span>
              <strong>{setting}</strong>
              <small>
                {index === 0
                  ? "Cinematic voice response"
                  : index === 1
                    ? "System event alerts"
                    : index === 2
                      ? "Voice input permission"
                      : "Context-aware responses"}
              </small>
            </span>
            <Switch defaultChecked={index !== 1} />
          </label>
        ))}
        <label className="setting-row">
          <span>
            <strong>Theme</strong>
            <small>Interface color profile</small>
          </span>
          <select aria-label="Theme" defaultValue="midnight">
            <option value="midnight">Midnight reactor</option>
            <option value="graphite">Graphite</option>
          </select>
        </label>
      </div>
    </PanelShell>
  );
}

function PanelShell({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="content-panel animate-fade-in">
      <header>
        <small>{eyebrow}</small>
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  );
}
function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article className="metric-card">
      <small>{label}</small>
      <strong>{value}</strong>
    </article>
  );
}