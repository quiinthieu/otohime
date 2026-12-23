"use client";

import { useRouter } from "next/navigation";

export function PreviewControl({
  returning = false,
  disabled = false,
}: {
  returning?: boolean;
  disabled?: boolean;
}) {
  const router = useRouter();
  function toggle() {
    document.cookie =
      "otohime_games_mode=" +
      (returning ? "; Max-Age=0" : "visitor") +
      "; Path=/games; SameSite=Lax";
    const url = new URL(location.href);
    if (returning && url.searchParams.has("preview")) {
      url.searchParams.delete("preview");
      router.replace(url.pathname + url.search + url.hash);
    }
    router.refresh();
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
