/** GitHub Pages static export. Unset for the Vercel build, so link helpers stay no-ops. */
export const isGithubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "1";

/** Live Vercel URLs already listed in public/llms.txt. Pages itself does not serve these routes. */
export const VERCEL_APP_URL = "https://house-rules-check.vercel.app";
export const VERCEL_API_CHECK_URL = `${VERCEL_APP_URL}/api/check`;
export const VERCEL_API_RULES_URL = `${VERCEL_APP_URL}/api/rules`;
export const VERCEL_OPENAPI_URL = `${VERCEL_APP_URL}/openapi.json`;
export const VERCEL_PLUGIN_URL = `${VERCEL_APP_URL}/.well-known/ai-plugin.json`;

/** Shown only when NEXT_PUBLIC_GITHUB_PAGES=1. The Vercel build does not render this. */
export const PAGES_STATIC_NOTE =
  `This checker page is static on GitHub Pages. The keyless JSON API, OpenAPI, and plugin manifest are live at ${VERCEL_API_CHECK_URL}, ${VERCEL_API_RULES_URL}, ${VERCEL_OPENAPI_URL}, and ${VERCEL_PLUGIN_URL}.`;

/** Shown only when NEXT_PUBLIC_GITHUB_PAGES=1. Share-result /r pages are omitted from the Pages export. */
export const PAGES_SHARE_NOTE =
  `Share-result pages are not served on this GitHub Pages copy. Share this checker page, or open a result share URL on the live Vercel checker at ${VERCEL_APP_URL}.`;

/** Site origin for this build. Falls back to the Vercel URL when Pages env is unset. */
export function pagesSiteUrl(fallback: string): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  return fallback.replace(/\/$/, "");
}

function looksLikeFile(path: string): boolean {
  const segment = path.split("?")[0].split("#")[0].split("/").pop() ?? "";
  return segment.includes(".");
}

/**
 * Prefix root-relative URLs for a GitHub Pages project site.
 * The Vercel build leaves them unchanged, including no added trailing slash.
 */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
  let href = `${base}${path}`;
  if (isGithubPages && !looksLikeFile(path) && !href.endsWith("/")) href += "/";
  return href;
}
