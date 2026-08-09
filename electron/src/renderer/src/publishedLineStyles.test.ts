import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const css = readFileSync(new URL("./styles.css", import.meta.url), "utf8");
const app = readFileSync(new URL("./App.tsx", import.meta.url), "utf8");

test("limits the published treatment to the arrow and line number", () => {
  assert.doesNotMatch(css, /--bg-published-editor-line/);
  assert.doesNotMatch(css, /\.highlight-row\.published-line\s*\{/s);
  assert.match(
    css,
    /\.publish-line-button\.active\s*\{[^}]*color:\s*var\(--text-editor-subtitle\)[^}]*\}/s
  );
  assert.doesNotMatch(
    css,
    /\.publish-line-button\.active\s*\{[^}]*background:/s
  );
  assert.match(
    css,
    /\.row-reorder-row\.published-line \.line-number-text\s*\{[^}]*color:\s*var\(--text-editor-subtitle\)/s
  );
  assert.match(
    app,
    /className=\{`row-reorder-row \$\{isPublished \? "published-line" : ""\} \$\{dragClassName\}`\}/s
  );
});

test("keeps the publish arrow visible when hovered in either theme", () => {
  assert.match(
    css,
    /\.publish-line-button:hover,\s*\.publish-line-button:focus-visible\s*\{[^}]*color:\s*var\(--text-editor-expression\)/s
  );
});

test("keeps the caret above published rows without losing interactive tokens", () => {
  assert.match(
    css,
    /\.editor-highlight-viewport\.has-interactive-tokens\s*\{[^}]*z-index:\s*auto/s
  );
  assert.doesNotMatch(
    css,
    /\.highlight-row\.published-line\s*\{[^}]*z-index:/s
  );
  assert.match(
    css,
    /\.editor-input\s*\{[^}]*z-index:\s*2/s
  );
  assert.match(
    css,
    /\.variable-definition,\s*\.global-reference\s*\{[^}]*position:\s*relative;[^}]*z-index:\s*4/s
  );
  assert.match(
    css,
    /\.static-results\s*\{[^}]*position:\s*absolute;[^}]*z-index:\s*5/s
  );
});

test("fills a wrapped published row without moving its arrow off the first line", () => {
  assert.match(
    css,
    /\.publish-line-button\s*\{[^}]*height:\s*100%/s
  );
  assert.match(
    css,
    /\.publish-line-button \.ui-icon\s*\{[^}]*align-self:\s*start;[^}]*margin-top:\s*calc\(\(var\(--row-height\) - 13px\) \/ 2\)/s
  );
});
