export function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}
