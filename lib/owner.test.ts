import assert from "node:assert/strict";
import test from "node:test";
import {
  canProvisionOwner,
  isOwnerSession,
  verifiedGoogleOwner,
  denied,
  ownerEmail,
} from "./owner.ts";

const user = {
  email: "  " + ownerEmail.toUpperCase(),
  emailVerified: true,
  role: "owner",
};

test("only the normalized, verified and unbanned owner may edit", () => {
  assert.equal(denied(null), 401);
  assert.equal(denied({ user }), 0);
  assert.equal(isOwnerSession({}), false);
  for (const override of [
    { email: "" },
    { email: undefined },
    { email: "other@example.test" },
    { emailVerified: false },
    { emailVerified: undefined },
    { banned: true },
    ...["admin", "owner,user", "user", null].map((role) => ({ role })),
  ]) {
    assert.equal(denied({ user: { ...user, ...override } }), 403);
  }
});

test("Google must attest the exact owner address before creation, linking or sign-in", () => {
  const google = { method: "oauth", oauth: { providerId: "google" } };
  assert.ok(verifiedGoogleOwner(user, google));
  assert.ok(!verifiedGoogleOwner({ ...user, emailVerified: false }, google));
  assert.ok(
    !verifiedGoogleOwner({ ...user, email: "other@example.test" }, google),
  );
  assert.ok(!verifiedGoogleOwner(user, { method: "password" }));
  assert.ok(
    !verifiedGoogleOwner(user, {
      method: "oauth",
      oauth: { providerId: "other" },
    }),
  );
});

test("an explicitly blank owner configuration fails closed", async () => {
  const previous = process.env.OWNER_EMAIL;
  try {
    process.env.OWNER_EMAIL = " ";
    const policy = await import(
      new URL("./owner.ts?blank", import.meta.url).href
    );
    assert.equal(policy.isOwnerSession({ user }), false);
    assert.equal(policy.matchesOwner(" "), false);
  } finally {
    if (previous === undefined) delete process.env.OWNER_EMAIL;
    else process.env.OWNER_EMAIL = previous;
  }
});

test("only the Google callback can provision a verified owner row", () => {
  const ctx = { path: "/callback/:id", params: { id: "google" } };
  assert.ok(canProvisionOwner(user, ctx));
  assert.ok(!canProvisionOwner(user, null));
  for (const path of ["/admin/create-user", "/sign-up/email"])
    assert.ok(!canProvisionOwner(user, { ...ctx, path }));
  assert.ok(!canProvisionOwner(user, { ...ctx, params: { id: "other" } }));
  assert.ok(!canProvisionOwner({ ...user, emailVerified: false }, ctx));
  assert.ok(!canProvisionOwner({ ...user, email: "other@example.test" }, ctx));
});
