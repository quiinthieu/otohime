"use client";

import { FigTitle } from "@/components/figures";
import { continueWithGoogle } from "@/lib/auth-client";
import { signInPath } from "@/lib/sign-in-path";
import { useState } from "react";

export function SignInForm({
  configured,
  message,
}: {
  configured: boolean;
  message: string | null;
}) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signIn() {
    setBusy(true);
    setFailed(false);
    try {
      const next = new URLSearchParams(location.search).get("next");
      const result = await continueWithGoogle(
        signInPath(next ?? "/games", location.origin),
      );
      if (!result.error) return;
    } catch {
      // A network failure should leave the owner able to try again.
    }
    setFailed(true);
    setBusy(false);
  }

  return (
    <div data-google-sign-in={configured ? "ready" : "pending"}>
      <FigTitle n="01">Owner sign-in</FigTitle>
      {configured ? (
        <button
          className="btn btn-primary mt-6"
          disabled={busy}
          onClick={signIn}
        >
          {busy ? "Opening Google…" : "Continue with Google"}
        </button>
      ) : (
        <p className="mt-2 text-muted">
          Google sign-in is awaiting OAuth setup. The gallery is open to
          visitors.
        </p>
      )}
      {(failed || message) && (
        <p className="mt-2" role="alert">
          {failed
            ? "Could not open Google sign-in. Please try again."
            : message}
        </p>
      )}
    </div>
  );
}
