import type { ReactNode } from "react";

export function Exhibit({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section className="exhibit knot">
      <div className="exhibit-caption">
        <h2>{title}</h2>
        {note && <span className="index">{note}</span>}
      </div>
      {children}
    </section>
  );
}

export function Bar({ value, total }: { value: number; total: number }) {
  return (
    <>
      <div className="cabinet-rule" aria-hidden="true">
        <div style={{ width: (value / total) * 100 + "%" }} />
      </div>
      <span className="mono">
        {value} / {total}
        {value === total ? " · Complete" : ""}
      </span>
    </>
  );
}

export function Relic({
  earned,
  name,
  detail,
}: {
  earned: boolean;
  name: string;
  detail?: string;
}) {
  return (
    <div className={"case relic " + (earned ? "earned" : "awaiting")}>
      <span aria-hidden="true">{earned ? "✦" : "◇"}</span>
      <h3>{name}</h3>
      <div className="index">
        {detail && detail + " · "}
        {earned ? "Earned" : "In progress"}
      </div>
    </div>
  );
}
