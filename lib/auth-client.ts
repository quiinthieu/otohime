import { adminClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { ac, roles } from "./permissions";

export const authClient = createAuthClient({
  plugins: [adminClient({ ac, roles })],
});

export const continueWithGoogle = (callbackURL: string) =>
  authClient.signIn.social({
    provider: "google",
    callbackURL,
    errorCallbackURL: "/sign-in",
  });
