import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { evaluateLooperText } from "./looperEngine.ts";
import { evaluationWaitsForStockQuote } from "./stockQuoteLoading.ts";

describe("stock quote loading presentation", () => {
  test("marks direct and dependent quote errors as loading only while the symbol is in flight", () => {
    const evaluation = evaluateLooperText(
      "tesla = $TSLA\ndouble_tesla = tesla * 2",
      0
    );
    const directQuote = evaluation.lines[0].evaluations[0];
    const dependentQuote = evaluation.lines[1].evaluations[0];

    assert.equal(
      evaluationWaitsForStockQuote(directQuote, new Set(["TSLA"])),
      true
    );
    assert.equal(
      evaluationWaitsForStockQuote(dependentQuote, new Set(["TSLA"])),
      true
    );
    assert.equal(evaluationWaitsForStockQuote(directQuote, new Set()), false);
    assert.equal(
      evaluationWaitsForStockQuote(directQuote, new Set(["AAPL"])),
      false
    );
  });

  test("marks a currency conversion as loading while its FX pair is in flight", () => {
    const evaluation = evaluateLooperText("holiday = 3000 AUD in JPY", 0);
    const conversion = evaluation.lines[0].evaluations[0];

    assert.equal(
      evaluationWaitsForStockQuote(conversion, new Set(["FX_AUD_JPY"])),
      true
    );
    assert.equal(
      evaluationWaitsForStockQuote(conversion, new Set(["FX_USD_JPY"])),
      false
    );
  });
});
