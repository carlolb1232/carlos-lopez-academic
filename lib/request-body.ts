export class PayloadTooLargeError extends Error {}

/** Enforce the limit even when Content-Length is missing or inaccurate. */
export async function readLimitedJson(
  request: Request,
  maxBytes = 128_000,
): Promise<unknown> {
  if (Number(request.headers.get("content-length") ?? 0) > maxBytes)
    throw new PayloadTooLargeError();
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        throw new PayloadTooLargeError();
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  } finally {
    reader.releaseLock();
  }
}
