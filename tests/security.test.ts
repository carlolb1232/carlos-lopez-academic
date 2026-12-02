import assert from "node:assert/strict";
import test from "node:test";
import {
  createTemporaryPassword,
  normalizeImportedUser,
} from "../lib/import-security";
import { matchesSearch, safeResourceUrl } from "../lib/catalog";

test("import accepts accented names and normalizes email", () => {
  assert.deepEqual(
    normalizeImportedUser({
      firstName: " María  Isabel ",
      lastName: " López ",
      email: " A@EXAMPLE.COM ",
    }),
    { firstName: "María Isabel", lastName: "López", email: "a@example.com" },
  );
});
test("malformed import rows cannot crash the endpoint", () => {
  for (const row of [
    null,
    [],
    "name",
    2,
    {},
    { firstName: {}, lastName: "López", email: "x@y.com" },
    { firstName: "a".repeat(101), lastName: "Lopez", email: "a@example.com" },
  ])
    assert.equal(normalizeImportedUser(row), null);
});
test("temporary passwords are random rather than derived from identity", () => {
  const passwords = new Set(
    Array.from({ length: 200 }, createTemporaryPassword),
  );
  assert.equal(passwords.size, 200);
  for (const password of passwords) assert.match(password, /^[\w-]{24}!a9$/);
});
test("catalog search ignores accents and requires every query term", () => {
  assert.equal(
    matchesSearch("investigacion 2026", "Investigación aplicada", "2026-I"),
    true,
  );
  assert.equal(
    matchesSearch("investigacion 2025", "Investigación aplicada", "2026-I"),
    false,
  );
  assert.equal(matchesSearch(" ", "Cualquier curso"), true);
});
test("resource URLs refuse executable and malformed schemes", () => {
  for (const url of [
    "javascript:alert(1)",
    "data:text/html,test",
    "file:///secret",
    "not-a-url",
    undefined,
  ])
    assert.equal(safeResourceUrl(url), undefined);
  assert.equal(
    safeResourceUrl("https://example.com/file.pdf"),
    "https://example.com/file.pdf",
  );
});
