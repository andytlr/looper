import assert from "node:assert/strict";
import test from "node:test";
import { safeFileName } from "./fileNames.ts";

test("creates safe Mac filenames", () => {
  assert.equal(
    safeFileName('What if? <plan> | "A"*'),
    'What if? <plan> | "A"*'
  );
  assert.equal(safeFileName("Budget.loop"), "Budget");
  assert.equal(safeFileName("Budget..."), "Budget");
  assert.equal(safeFileName("Quarter: 1 / Plan"), "Quarter- 1 - Plan");
  assert.equal(safeFileName("...", "Fallback"), "Fallback");
  assert.equal(safeFileName(` ${"a".repeat(120)} `).length, 96);
});
