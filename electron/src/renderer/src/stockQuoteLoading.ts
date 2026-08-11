import type { LineEvaluation } from "./looperEngine.ts";

export function evaluationWaitsForStockQuote(
  evaluation: LineEvaluation | undefined,
  loadingSymbols: ReadonlySet<string>
): boolean {
  if (evaluation?.status !== "error" || loadingSymbols.size === 0) return false;

  const error = evaluation.error ?? "";
  return [...loadingSymbols].some((symbol) => {
    const normalized = symbol.toUpperCase();
    const currencyPair = normalized.match(/^FX_([A-Z]{3})_([A-Z]{3})$/);
    return currencyPair
      ? error.includes(`Currency rate ${currencyPair[1]} to ${currencyPair[2]} is loading or unavailable`)
      : error.includes(`$${normalized} is loading or unavailable`);
  });
}
