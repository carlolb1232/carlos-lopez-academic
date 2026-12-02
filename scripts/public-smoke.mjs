import assert from "node:assert/strict";
const origin = process.env.APP_URL || "http://localhost:3000";
for (const path of ["/", "/admin", "/cv"]) {
  const response = await fetch(new URL(path, origin));
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.ok(html.includes("Carlos") || path === "/admin", path);
  assert.ok(
    !html.includes("SUPABASE_SERVICE_ROLE_KEY"),
    "No server key configuration in HTML",
  );
  console.log(path + ": HTTP 200");
}
const forbidden = await fetch(new URL("/api/admin/users/import", origin), {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: '{"users":[]}',
});
assert.ok(
  [401, 503].includes(forbidden.status),
  "Anonymous user import must fail closed",
);
console.log("Anonymous import denied: " + forbidden.status);
