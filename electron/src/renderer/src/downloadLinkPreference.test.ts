import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { shouldShowDownloadAppButton } from "./downloadLinkPreference.ts";

const stylesUrl = new URL("./styles.css", import.meta.url);

test("always shows Get App on the web and hides it in the app", () => {
  assert.equal(
    shouldShowDownloadAppButton({
      alwaysShow: false,
      runtimePlatform: "web"
    }),
    true
  );
  assert.equal(
    shouldShowDownloadAppButton({
      alwaysShow: false,
      runtimePlatform: "darwin"
    }),
    false
  );
});

test("supports the desktop debug override", () => {
  assert.equal(
    shouldShowDownloadAppButton({
      alwaysShow: true,
      runtimePlatform: "darwin"
    }),
    true
  );
});

test("styles every Get App button with the inverted theme colors", async () => {
  const styles = await readFile(stylesUrl, "utf8");

  assert.match(
    styles,
    /\.library-download-app-button,\s*\.signed-out-download-app-action,\s*\.mobile-marketing-download\s*\{[^}]*border-color:\s*transparent;[^}]*color:\s*var\(--library-sign-in-text\);[^}]*background:\s*var\(--library-sign-in-bg\);[^}]*font-weight:\s*560;/s
  );
  assert.match(
    styles,
    /\.library-download-app-button:hover,\s*\.signed-out-download-app-action:hover,\s*\.mobile-marketing-download:hover\s*\{[^}]*background:\s*var\(--library-sign-in-bg-hover\);/s
  );
  assert.match(
    styles,
    /\.library-download-app-button:active,\s*\.signed-out-download-app-action:active,\s*\.mobile-marketing-download:active\s*\{[^}]*background:\s*var\(--library-sign-in-bg-pressed\);/s
  );
});
