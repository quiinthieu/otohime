import { useState } from "react";
import { ALL_FAIRY_FEES } from "@/lib/games/data/temple";
import { QUADRANTS } from "@/lib/games/data/continent";
import { mutagens, skills, snapshot } from "@/lib/games/data/witcher";
import type { Progress } from "@/lib/games/model";

export type Controls = {
  p: Progress;
  save: (p: Progress) => Promise<boolean>;
  disabled: boolean;
  owner: boolean;
};
export function Counter({
  name,
  value,
  max,
  editable = false,
  onChange,
  disabled,
}: {
  name: string;
  value: number;
  max: number;
  editable?: boolean;
  onChange: (v: number) => void;
  disabled: boolean;
}) {
  const [draft, setDraft] = useState<string>();
  function commit() {
    setDraft(undefined);
    if (draft === undefined || !/^-?\d+$/.test(draft)) return;
    const next = Math.max(0, Math.min(max, Number(draft)));
    if (next !== value) onChange(next);
  }
  return (
    <span className="actions counter">
      <button
        className="btn-sm"
        aria-label={"Decrease " + name}
        disabled={disabled || !value}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <b className="mono">
        {editable ? (
          <input
            aria-label={name}
            type="number"
            inputMode="numeric"
            min={0}
            max={max}
            value={draft ?? value}
            disabled={disabled}
            onFocus={(event) => event.target.select()}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={commit}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                commit();
              }
              if (event.key === "Escape") setDraft(undefined);
            }}
          />
        ) : (
          value
        )}
        /{max}
      </b>
      <button
        className="btn-sm"
        aria-label={"Increase " + name}
        disabled={disabled || value === max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </span>
  );
}
export function Child({ p, save, disabled }: Controls) {
  return (
    <section className="panel counters" id="skulls">
      {[
        ["skulltulas", "Gold Skulltulas", 100],
        ["thoughts", "Fairy Thoughts", 999],
      ].map(([key, name, max]) => (
        <div key={key} className="dense-row">
          {name}
          <Counter
            editable
            name={String(name)}
            disabled={disabled}
            max={Number(max)}
            value={Number(p[key] || 0)}
            onChange={(v) => save({ [key]: v })}
          />
        </div>
      ))}
    </section>
  );
}
export function Song({ p, disabled, save }: Controls) {
  const song = String(p.song || "");
  return (
    <section className="panel">
      <h2 className="panel-head">Scarecrow’s Song · {song.length}/8</h2>
      <div className="stack inset">
        <h2 className="mono">{song.padEnd(8, "–").split("").join(" ")}</h2>
        <div className="actions">
          {[..."LRYXA"].map((note) => (
            <button
              key={note}
              className="btn-sm btn-accent"
              disabled={disabled || song.length === 8}
              onClick={() => save({ song: song + note })}
            >
              {note}
            </button>
          ))}
          <button
            disabled={disabled || !song}
            onClick={() => save({ song: song.slice(0, -1) })}
            className="btn-sm"
          >
            Undo
          </button>
        </div>
      </div>
    </section>
  );
}
export function fee(p: Progress, id: string) {
  const order = String(p.order || "")
    .split(",")
    .filter(Boolean);
  return (
    ALL_FAIRY_FEES[order.includes(id) ? order.indexOf(id) : order.length].fee +
    " Rupees"
  );
}
export function Snapshot({
  p,
  disabled,
  owner,
  save,
  fields = snapshot,
}: Controls & {
  fields?: Record<string, string | number>;
}) {
  const privateOnly = Object.values(fields).every((value) => value === "notes");
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  function field(key: string) {
    const current = String(p[key] ?? "");
    return {
      name: key,
      disabled: disabled || saving,
      value: draft[key] ?? current,
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => {
        const value = e.target.value;
        setDraft((prev) => {
          const next = { ...prev, [key]: value };
          if (value === current) delete next[key];
          return next;
        });
      },
    };
  }
  return (
    <details className="panel" open>
      <summary className="panel-head">
        {privateOnly
          ? "Private Notes & Next Steps"
          : "Character Snapshot · Notes and next steps are private"}
      </summary>
      <form
        className="fields inset"
        onSubmit={async (e) => {
          e.preventDefault();
          if (saving || disabled) return;
          const changes: Progress = {};
          for (const [key, bound] of Object.entries(fields)) {
            if (key in draft)
              changes[key] =
                typeof bound === "number" ? Number(draft[key]) : draft[key];
          }
          setSaving(true);
          if (await save(changes)) setDraft({});
          setSaving(false);
        }}
      >
        {Object.entries(fields).map(([key, bound]) => (
          <label key={key}>
            {key}
            {bound === "notes" ? (
              <textarea {...field(key)} maxLength={3000} />
            ) : (
              <input
                {...field(key)}
                type={typeof bound === "number" ? "number" : "text"}
                min={0}
                max={typeof bound === "number" ? bound : undefined}
                maxLength={160}
              />
            )}
          </label>
        ))}
        {owner && (
          <button
            className="btn-sm btn-accent"
            disabled={disabled || saving || !Object.keys(draft).length}
          >
            {privateOnly ? "Save notes" : "Save snapshot"}
          </button>
        )}
      </form>
    </details>
  );
}
export function Build({ p, disabled, save }: Controls) {
  function slot(key: string, label: string, options: string[]) {
    return (
      <label key={key}>
        {label}
        <select
          aria-label={label}
          disabled={disabled}
          value={p[key] || ""}
          onChange={(e) => save({ [key]: e.target.value })}
        >
          <option value="">Empty</option>
          {options.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <section className="panel">
      <h2 className="panel-head">Active skills · Level {p.Level || 1}</h2>
      <div className="fields inset">
        {QUADRANTS.map((q) => (
          <div key={q.id} className="stack">
            <b>{q.name}</b>
            {slot(q.id, "Mutagen · Lv " + q.mutagenUnlockLevel, mutagens)}
            {q.slots.map((s) =>
              slot(
                "slot" + s.index,
                "Slot " + (s.index + 1) + " · Lv " + s.unlockLevel,
                skills,
              ),
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
