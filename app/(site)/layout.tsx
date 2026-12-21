import Link from "next/link";
import type { ReactNode } from "react";
import { SignOut } from "@/components/sign-out";
import { getSession } from "@/lib/dal";
export default async function AccountLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getSession();
  return (
    <main className="auth">
      <div className="page-head">
        <Link className="brand" href="/">
          <span className="logo-sq">乙</span>otohime / Games
        </Link>
        {session && <SignOut />}
      </div>
      <section className="panel">{children}</section>
    </main>
  );
}
