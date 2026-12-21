"use client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
export function SignOut() {
  const router = useRouter();
  return (
    <button
      className="btn-sm"
      onClick={async () => {
        const result = await authClient.signOut();
        if (!result.error) {
          router.push("/");
          router.refresh();
        }
      }}
    >
      Sign Out
    </button>
  );
}
