import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import nextConfig from "../next.config.ts";

const appRoot = new URL("../app/", import.meta.url);
const publicRoot = new URL("../public/", import.meta.url);

async function pngDimensions(path: URL): Promise<{ height: number; width: number }> {
  const image = await readFile(path);
  assert.equal(image.subarray(1, 4).toString("ascii"), "PNG");
  return {
    height: image.readUInt32BE(20),
    width: image.readUInt32BE(16)
  };
}

test("serves the account-free interactive Looper demo", async () => {
  const [page, layout, sitemap, robots, downloadRoute] = await Promise.all([
    readFile(new URL("page.tsx", appRoot), "utf8"),
    readFile(new URL("layout.tsx", appRoot), "utf8"),
    readFile(new URL("sitemap.ts", appRoot), "utf8"),
    readFile(new URL("robots.ts", appRoot), "utf8"),
    readFile(new URL("download/route.ts", appRoot), "utf8")
  ]);

  assert.match(page, /<LooperWebApp \/>/);
  assert.doesNotMatch(page, /SUPABASE|Stripe|Sign In/);
  assert.match(layout, /renderer\/src\/styles\.css/);
  assert.match(layout, /accountDialog\.css/);
  assert.match(layout, /viewportFit:\s*"cover"/);
  assert.match(layout, /notebook calculator for Mac\./);
  assert.match(downloadRoute, /requestedPlatform !== "macos"/);
  assert.match(downloadRoute, /available for macOS only/);
  assert.doesNotMatch(downloadRoute, /user-agent|User-Agent/);
  assert.doesNotMatch(sitemap, /privacy|support|terms/);
  assert.match(robots, /disallow: \["\/api\/"\]/);
});

test("publishes rich social sharing metadata with the canonical social card", async () => {
  const layout = await readFile(new URL("layout.tsx", appRoot), "utf8");
  assert.match(layout, /metadataBase:\s*new URL\("https:\/\/looper\.app"\)/);
  assert.match(layout, /openGraph:\s*\{/);
  assert.match(layout, /twitter:\s*\{/);
  assert.match(layout, /card:\s*"summary_large_image"/);
  assert.match(layout, /\/marketing\/social-card\.png/);
  assert.match(layout, /const siteTitle = "Looper"/);
  assert.ok(
    layout.includes(
      "Looper - a smarter notebook calculator for Mac. Calculate naturally, create functions, pull live stock prices, convert currencies, and model anything over time with the magic word loop."
    )
  );

  assert.deepEqual(
    await pngDimensions(new URL("marketing/social-card.png", publicRoot)),
    { height: 1260, width: 2400 }
  );
});

test("allows social previews to render the canonical social card cross-origin", async () => {
  const headerRules = await nextConfig.headers?.();
  const socialCardRule = headerRules?.find(
    (rule) => rule.source === "/marketing/social-card.png"
  );

  assert.ok(socialCardRule);
  assert.deepEqual(
    socialCardRule.headers.find(
      (header) => header.key === "Cross-Origin-Resource-Policy"
    ),
    { key: "Cross-Origin-Resource-Policy", value: "cross-origin" }
  );
});

test("retires account, cloud-sheet, billing, and admin API routes", async () => {
  const retiredRoutes = [
    "api/v1/account/route.ts",
    "api/v1/admin/access/route.ts",
    "api/v1/billing/status/route.ts",
    "api/v1/shared-sheets/[shareToken]/route.ts",
    "api/v1/sheets/route.ts",
    "api/webhooks/stripe/route.ts"
  ];

  for (const route of retiredRoutes) {
    await assert.rejects(access(new URL(route, appRoot)));
  }
  await access(new URL("api/v1/market-data/route.ts", appRoot));
  await access(new URL("download/route.ts", appRoot));
});

test("does not ship retired private interfaces", async () => {
  for (const route of [
    "admin/page.tsx",
    "billing/complete/page.tsx",
    "privacy/page.tsx",
    "s/[shareToken]/page.tsx",
    "support/page.tsx",
    "terms/page.tsx"
  ]) {
    await assert.rejects(access(new URL(route, appRoot)));
  }
});
