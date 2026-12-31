// Remove the slug when the public preview is ready for search engines.
const previews = new Set(["new-year-2027"]);

export function isPreviewPath(pathname) {
  const match = pathname.match(/^\/(?:ru\/)?notes\/([^/]+)\/?$/);
  return Boolean(match && previews.has(match[1]));
}
