import { cn } from "@/lib/utils";
import type { VibraniumAtomState } from "./types";

const particles = [0, 1, 2, 3, 4, 5];

type VibraniumAtomProps = {
  state: VibraniumAtomState;
};

export function VibraniumAtom({ state }: VibraniumAtomProps) {
  return (
    <div
      className={cn("atom-stage", `atom-${state}`)}
      aria-label={`JARVIS ${state}`}
      data-state={state}
    >
      <div className="atom-ambient" />
      <div className="atom-wave atom-wave-one" />
      <div className="atom-wave atom-wave-two" />
      <div className="atom-axis atom-axis-x" />
      <div className="atom-axis atom-axis-y" />
      <div className="atom-orbit atom-orbit-a">
        <i className="atom-particle atom-particle-a" />
        <i className="atom-particle atom-particle-b" />
      </div>
      <div className="atom-orbit atom-orbit-b">
        <i className="atom-particle atom-particle-c" />
        <i className="atom-particle atom-particle-d" />
      </div>
      <div className="atom-orbit atom-orbit-c">
        <i className="atom-particle atom-particle-e" />
        <i className="atom-particle atom-particle-f" />
      </div>
      <div className="atom-core-shell">
        <div className="atom-core-grid" />
        <div className="atom-core" />
      </div>
      {particles.map((particle) => (
        <i className={`atom-spark atom-spark-${particle}`} key={particle} />
      ))}
    </div>
  );
}
