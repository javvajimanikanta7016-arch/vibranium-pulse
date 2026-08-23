import { useMemo, useState } from "react";
import {
  BookOpen,
  BrainCircuit,
  Check,
  CircleDot,
  Flag,
  Plus,
  Search,
  Trash2,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";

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
  return (
    <PanelShell eyebrow="KNOWLEDGE MATRIX" title="Memory">
      <div className="panel-grid">
        {memories.map(([title, label, value]) => (
          <article className="data-card" key={title}>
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
  return (
    <PanelShell eyebrow="ACTIVE CURRICULUM" title="Learning">
      <div className="learning-layout">
        <article className="feature-card">
          <BookOpen />
          <small>CURRENT SUBJECT</small>
          <h3>Python</h3>
          <p>Inheritance</p>
          <div className="progress-row">
            <span>Course progress</span>
            <strong>35%</strong>
          </div>
          <Progress value={35} />
        </article>
        <div className="panel-stack">
          <Metric label="Completed lessons" value="14" />
          <Metric label="Current lesson" value="Inheritance" />
          <Metric label="Next lesson" value="Polymorphism" />
        </div>
      </div>
    </PanelShell>
  );
}

export function GoalsPanel() {
  return (
    <PanelShell eyebrow="OBJECTIVE TRACKING" title="Goals">
      <div className="panel-grid goals-grid">
        <Goal
          icon={<Flag />}
          title="Long-term"
          text="Become an exceptional software engineer"
          progress={42}
        />
        <Goal
          icon={<CircleDot />}
          title="Short-term"
          text="Master object-oriented Python"
          progress={68}
        />
        <Goal icon={<Trophy />} title="Achievements" text="14 lessons completed" progress={74} />
        <Goal
          icon={<Check />}
          title="Next milestone"
          text="Build a production-ready API"
          progress={26}
        />
      </div>
    </PanelShell>
  );
}

function Goal({
  icon,
  title,
  text,
  progress,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  progress: number;
}) {
  return (
    <article className="data-card goal-card">
      {icon}
      <span>{title}</span>
      <p>{text}</p>
      <div className="progress-row">
        <small>PROGRESS</small>
        <strong>{progress}%</strong>
      </div>
      <Progress value={progress} />
    </article>
  );
}

export function NotesPanel() {
  const [notes, setNotes] = useState([
    { id: 1, title: "Python inheritance", body: "Review super() and method resolution order." },
    { id: 2, title: "Project architecture", body: "Keep service boundaries small and testable." },
  ]);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const visible = useMemo(
    () =>
      notes.filter((note) =>
        `${note.title} ${note.body}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [notes, query],
  );
  const addNote = () => {
    if (!draft.trim()) return;
    setNotes((items) => [
      { id: Date.now(), title: draft.trim(), body: "New intelligence note." },
      ...items,
    ]);
    setDraft("");
  };
  return (
    <PanelShell eyebrow="PERSONAL ARCHIVE" title="Notes">
      <div className="notes-toolbar">
        <label>
          <Search />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search notes"
          />
        </label>
        <label>
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") addNote();
            }}
            placeholder="Add a note"
          />
          <Button size="icon" onClick={addNote} aria-label="Add note">
            <Plus />
          </Button>
        </label>
      </div>
      <div className="panel-grid">
        {visible.map((note) => (
          <article className="data-card note-card" key={note.id}>
            <div>
              <span>{note.title}</span>
              <p>{note.body}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Delete ${note.title}`}
              onClick={() => setNotes((items) => items.filter((item) => item.id !== note.id))}
            >
              <Trash2 />
            </Button>
          </article>
        ))}
      </div>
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
