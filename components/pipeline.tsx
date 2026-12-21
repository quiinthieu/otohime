"use client";

import { useEffect, useReducer } from "react";
import {
  CAP,
  counters,
  initialPipeline,
  pipeline,
  PLACES,
  progress,
} from "@/lib/pipeline";

const stations = ["Source", "Queue", "Warehouse", "Dashboard"];

export function Pipeline() {
  const [state, dispatch] = useReducer(pipeline, initialPipeline);
  const stats = counters(state);
  useEffect(() => {
    if (!stats.busy) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const id = setInterval(
      () => dispatch(motion.matches ? "settle" : "tick"),
      1000 / 12,
    );
    return () => clearInterval(id);
  }, [stats.busy]);

  return (
    <section className="simulation knot" aria-label="Pipeline simulation">
      <div className="game-bar">
        <h2 className="index">03 · Interactive streaming pipeline simulator</h2>
        <button
          className="btn-sm btn-accent"
          disabled={stats.lag >= CAP}
          onClick={() => dispatch("emit")}
        >
          Emit
        </button>
        <button
          className="btn-sm"
          disabled={stats.lag >= CAP}
          onClick={() => dispatch("backfill")}
        >
          Backfill
        </button>
        <button
          className="btn-sm"
          onClick={() => dispatch(state.paused ? "resume" : "pause")}
        >
          {state.paused ? "Resume" : "Pause"}
        </button>
      </div>
      <p>
        Emit a sample packet or backfill eight. Pause the consumer to see the
        queue fill.
      </p>
      <svg viewBox="0 0 600 76" aria-hidden="true">
        <path d="M60 36H540" stroke="var(--gold)" strokeDasharray="4 3" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${60 + i * 160} 36)`}>
            <rect
              x="-58"
              y="-29"
              width="116"
              height="58"
              rx="2"
              stroke={
                state.paused && i === 1
                  ? "var(--muted)"
                  : [
                      "var(--sage)",
                      "var(--lavender)",
                      "var(--gold)",
                      "var(--plum)",
                    ][i]
              }
              fill="var(--paper)"
            />
            <text
              x="0"
              y="-14"
              textAnchor="middle"
              fontSize="11"
              fill="var(--ink)"
            >
              {stations[i]}
            </text>
          </g>
        ))}
        {state.packets.map((packet) => {
          const place = PLACES.indexOf(packet.place);
          const x = 60 + 160 * (Math.floor(place / 2) + progress(packet));
          const moving = place % 2 === 1;
          const slot = state.packets.filter(
            (p) => p.place === packet.place && p.id < packet.id,
          ).length;
          return (
            <circle
              key={packet.id}
              cx={moving ? x : x + ((slot % 6) - 2.5) * 6}
              cy={moving ? 36 : 30 + Math.floor(slot / 6) * 5}
              r={moving ? 4 : 2.3}
              fill="var(--sage)"
            />
          );
        })}
        <text x="540" y="42" textAnchor="middle" fill="var(--sage)">
          {stats.shown}
        </text>
      </svg>
      <div className="stations">
        {stations.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <output>
        Sent {stats.emitted} · Queue {stats.queued} · Lag {stats.lag} · Shown{" "}
        {stats.shown}
      </output>
    </section>
  );
}
