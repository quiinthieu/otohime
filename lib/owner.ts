type Identity = {
  email?: string | null;
  emailVerified?: boolean;
  banned?: boolean | null;
  role?: string | null;
};

export const ownerEmail = (process.env.OWNER_EMAIL ?? "quiinthieu@gmail.com")
  .trim()
  .toLowerCase();

export function matchesOwner(email?: string | null) {
  return !!ownerEmail && email?.trim().toLowerCase() === ownerEmail;
}

export function isOwnerSession(session?: { user?: Identity | null } | null) {
  const user = session?.user;
  return (
    !!user &&
    matchesOwner(user.email) &&
    user.emailVerified === true &&
    user.role === "owner" &&
    !user.banned
  );
}

export function verifiedGoogleOwner(
  user: Identity,
  source: {
    method: string;
    oauth?: { providerId: string };
  },
) {
  return (
    source.method === "oauth" &&
    source.oauth?.providerId === "google" &&
    matchesOwner(user.email) &&
    user.emailVerified === true
  );
}

// A verified email supplied to an admin or password endpoint is not a
// Google attestation. Provision only through the web OAuth callback.
export function canProvisionOwner(
  user: Identity,
  ctx?: { path?: string; params?: { id?: string } } | null,
) {
  return (
    ctx?.path === "/callback/:id" &&
    ctx.params?.id === "google" &&
    matchesOwner(user.email) &&
    user.emailVerified === true
  );
}

export function denied(session: Parameters<typeof isOwnerSession>[0]) {
  return !session ? 401 : isOwnerSession(session) ? 0 : 403;
}
