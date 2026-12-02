export function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es")
    .trim();
}
export function matchesSearch(query: string, ...values: string[]) {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const haystack = normalizeSearch(values.join(" "));
  return terms.every((term) => haystack.includes(term));
}
export function safeResourceUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return ["https:", "http:", "blob:"].includes(url.protocol)
      ? value
      : undefined;
  } catch {
    return undefined;
  }
}
