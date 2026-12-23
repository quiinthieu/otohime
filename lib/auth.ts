import { and, eq } from "drizzle-orm";
import {
  canProvisionOwner,
  isOwnerSession,
  matchesOwner,
  ownerEmail,
  verifiedGoogleOwner,
} from "./owner";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import {
  APIError,
  createAuthMiddleware,
  getAuthoritativeSessionFromCtx,
} from "better-auth/api";
import { admin } from "better-auth/plugins/admin";
import { db } from "../db/client";
import * as schema from "../db/schema";
import { ac, mayAct, roles } from "./permissions";

// /admin/* endpoints that act on nobody else. Every other /admin/* path must
// name a target the actor outranks, or it is refused (fail closed).
const NO_TARGET = new Set([
  "/admin/list-users",
  "/admin/get-user",
  "/admin/has-permission",
  "/admin/stop-impersonating",
]);

const beforeAuth = createAuthMiddleware(async (ctx) => {
  // Removing the mailer stops new requests. Reject previously issued links too.
  if (ctx.path === "/reset-password" || ctx.path === "/reset-password/:token") {
    throw APIError.fromStatus("NOT_FOUND");
  }

  // Better Auth's admin routes check the actor's permission but never the
  // target's rank; this adds the rank rule (see mayAct) in front of all of them.
  if (!ctx.path.startsWith("/admin/") || NO_TARGET.has(ctx.path)) return;
  const session = await getAuthoritativeSessionFromCtx(ctx);
  if (!session) throw APIError.fromStatus("UNAUTHORIZED");

  // Raw body: the endpoint's zod schema hasn't run yet.
  const body = (ctx.body ?? {}) as Record<string, unknown>;
  const data = (body.data && typeof body.data === "object" ? body.data : {}) as Record<
    string,
    unknown
  >;
  let targetRole: string | null | undefined; // undefined: a user about to be created
  let newRoles: unknown[] | undefined;

  if (ctx.path === "/admin/create-user") {
    newRoles = [body.role ?? data.role ?? "user"].flat();
  } else {
    const target =
      ctx.path === "/admin/revoke-user-session"
        ? typeof body.sessionToken === "string"
          ? (await ctx.context.internalAdapter.findSession(body.sessionToken))?.user
          : null
        : body.userId == null
          ? null
          : // String() matches the endpoint's z.coerce.string()
            await ctx.context.internalAdapter.findUserById(String(body.userId));
    if (!target) throw APIError.fromStatus("FORBIDDEN", { message: "Unknown target" });
    targetRole = (target as { role?: string | null }).role ?? null;
    if (ctx.path === "/admin/set-role") newRoles = [body.role].flat();
    if (ctx.path === "/admin/update-user" && Object.hasOwn(data, "role")) {
      newRoles = [data.role].flat();
    }
  }

  if (!mayAct(session.user.role, targetRole, newRoles)) {
    throw APIError.from("FORBIDDEN", {
      code: "ROLE_HIERARCHY",
      message: "You can only manage users below your role.",
    });
  }
});

// Each preview deploy gets a fresh *.vercel.app URL. Trust exactly this
// deployment's own URL (a Vercel system env var), never a wildcard.
const preview =
  process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : undefined;

const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
export const googleConfigured = !!(clientId && clientSecret && ownerEmail);

export const auth = betterAuth({
  socialProviders: clientId && clientSecret && ownerEmail
    ? { google: { clientId, clientSecret } }
    : {},
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
      // An old password account can be unverified. Only the fresh, verified
      // Google identity below may claim it, after revoking its old sessions.
      requireLocalEmailVerified: false,
    },
  },
  user: {
    async validateUserInfo({ user, source }) {
      const rejected = { error: "owner_only" };
      if (!verifiedGoogleOwner(user, source)) return rejected;
      if (source.action === "create-user") return;
      const id = user.id;
      if (!id) return rejected;
      return db.transaction(async (tx) => {
        const match = eq(schema.user.id, id);
        const [current] = await tx.select().from(schema.user).where(match).for("update");
        if (!current || current.banned || !matchesOwner(current.email)) return rejected;
        const linking = source.action === "link-account";
        if (linking) {
          await tx.delete(schema.account).where(
            and(eq(schema.account.userId, id), eq(schema.account.providerId, "credential")),
          );
        }
        if (linking || !isOwnerSession({ user: current })) {
          await tx.delete(schema.session).where(eq(schema.session.userId, id));
          await tx.update(schema.user).set({ role: "owner", emailVerified: true }).where(match);
        }
      });
    },
  },
  databaseHooks: {
    user: {
      create: {
        async before(user, ctx) {
          if (!canProvisionOwner(user, ctx)) throw APIError.fromStatus("FORBIDDEN");
          return { data: { ...user, email: ownerEmail, role: "owner" } };
        },
      },
    },
  },
  baseURL: preview ?? process.env.BETTER_AUTH_URL,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: false,
    disableSignUp: true,
  },
  trustedOrigins: [
    process.env.BETTER_AUTH_URL ?? "http://localhost:4000",
    "https://otohime.dev",
    "https://www.otohime.dev",
    ...(preview ? [preview] : []),
  ],
  // adminRoles also makes owners need impersonate-admins to be impersonated.
  plugins: [admin({ ac, roles, adminRoles: ["owner", "admin"] })],
  hooks: { before: beforeAuth },
});
