import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  PAGES_SHARE_NOTE,
  PAGES_STATIC_NOTE,
  VERCEL_API_CHECK_URL,
  VERCEL_API_RULES_URL,
  VERCEL_APP_URL,
  VERCEL_OPENAPI_URL,
  VERCEL_PLUGIN_URL,
  isGithubPages,
  withBasePath,
} from "./hosting";

test("Vercel build keeps root-relative links", () => {
  assert.equal(isGithubPages, false);
  assert.equal(withBasePath("/legal/disclaimer"), "/legal/disclaimer");
  assert.equal(withBasePath("/llms.txt"), "/llms.txt");
  assert.equal(withBasePath("/"), "/");
});

test("Pages notes describe the static checker and the live Vercel API", () => {
  for (const note of [PAGES_STATIC_NOTE, PAGES_SHARE_NOTE]) {
    assert.doesNotMatch(note, /hosting is back/i);
    assert.doesNotMatch(note, /returns when/i);
  }
  assert.match(PAGES_STATIC_NOTE, /static on GitHub Pages/);
  assert.match(PAGES_STATIC_NOTE, /keyless JSON API/);
  assert.match(PAGES_STATIC_NOTE, /OpenAPI/);
  assert.match(PAGES_STATIC_NOTE, /plugin manifest/);
  for (const url of [VERCEL_API_CHECK_URL, VERCEL_API_RULES_URL, VERCEL_OPENAPI_URL, VERCEL_PLUGIN_URL]) {
    assert.match(PAGES_STATIC_NOTE, new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.match(PAGES_SHARE_NOTE, /Share-result pages are not served/);
  assert.match(PAGES_SHARE_NOTE, new RegExp(VERCEL_APP_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
});

test("source llms.txt keeps the live Vercel API URLs and has no paused-hosting sentence", () => {
  const llms = readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8");
  assert.doesNotMatch(llms, /hosting is back/i);
  assert.match(llms, /https:\/\/house-rules-check\.vercel\.app\/api\/check/);
  assert.match(llms, /https:\/\/house-rules-check\.vercel\.app\/api\/rules/);
  assert.match(llms, /https:\/\/house-rules-check\.vercel\.app\/openapi\.json/);
  assert.match(llms, /https:\/\/house-rules-check\.vercel\.app\/\.well-known\/ai-plugin\.json/);
});
