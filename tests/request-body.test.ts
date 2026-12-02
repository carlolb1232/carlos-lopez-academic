import assert from "node:assert/strict";
import test from "node:test";
import { PayloadTooLargeError, readLimitedJson } from "../lib/request-body";

test("bounded body reader parses valid JSON and refuses invalid input", async () => {
  assert.deepEqual(
    await readLimitedJson(
      new Request("https://example.com", {
        method: "POST",
        body: '{"users":[]}',
      }),
    ),
    { users: [] },
  );
  assert.equal(
    await readLimitedJson(
      new Request("https://example.com", { method: "POST", body: "invalid" }),
    ),
    null,
  );
});
test("bounded body reader enforces actual UTF-8 bytes without Content-Length", async () => {
  const request = new Request("https://example.com", {
    method: "POST",
    body: JSON.stringify({ name: "á".repeat(30) }),
  });
  await assert.rejects(
    () => readLimitedJson(request, 40),
    PayloadTooLargeError,
  );
});
test("bounded body reader refuses an oversized declared length", async () => {
  const request = new Request("https://example.com", {
    method: "POST",
    body: "{}",
    headers: { "content-length": "200000" },
  });
  await assert.rejects(() => readLimitedJson(request), PayloadTooLargeError);
});
