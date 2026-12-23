import { connection } from "next/server";
import { googleConfigured } from "@/lib/auth";
import type { Metadata } from "next";
import { ViewTransition } from "react";
import { SignInForm } from "@/components/sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default async function SignInPage() {
  await connection();
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <SignInForm configured={googleConfigured} />
    </ViewTransition>
  );
}
