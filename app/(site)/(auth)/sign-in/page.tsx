import { connection } from "next/server";
import { googleConfigured } from "@/lib/auth";
import type { Metadata } from "next";
import { ViewTransition } from "react";
import { SignInForm } from "@/components/sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default async function SignInPage({
  searchParams,
}: PageProps<"/sign-in">) {
  await connection();
  const { error } = await searchParams;
  const message =
    error === undefined
      ? null
      : error === "owner_only" ||
          error === "access_denied" ||
          error === "banned"
        ? "This Google account cannot open the editor."
        : "Google sign-in did not finish. Please try again.";
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <SignInForm configured={googleConfigured} message={message} />
    </ViewTransition>
  );
}
