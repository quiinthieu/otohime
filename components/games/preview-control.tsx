"use client";

export function PreviewControl({
  returning = false,
  disabled = false,
}: {
  returning?: boolean;
  disabled?: boolean;
}) {
  function toggle() {
    // Keep preview scoped to the games pages and their progress read.
    for (const path of ["/games", "/api/games/progress"])
      document.cookie =
        "otohime_games_mode=" +
        (returning ? "; Max-Age=0" : "visitor") +
        "; Path=" +
        path +
        "; SameSite=Lax";
    // A client refresh leaves the original editor payload in inline scripts.
    // Replace the entire document at both privacy boundaries.
    const url = new URL(window.location.href);
    if (returning && url.searchParams.has("preview")) {
      url.searchParams.delete("preview");
      window.location.replace(url.href);
    } else {
      window.location.reload();
    }
  }
  return returning ? (
    <aside className="preview-ribbon index">
      <span>✦ Previewing as Visitor</span>
      <button className="btn-sm" onClick={toggle}>
        Return to Editor
      </button>
    </aside>
  ) : (
    <button className="btn-sm" disabled={disabled} onClick={toggle}>
      Preview as Visitor
    </button>
  );
}
