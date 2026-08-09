import { preferredMacDownloadUrl } from "@/lib/download-url";
import { fetchLatestMacDownloadManifest } from "@/lib/latest-mac-download";

export const dynamic = "force-dynamic";

function unavailableDownloadResponse(): Response {
  return new Response("The Looper download is not available yet.", {
    headers: {
      "Cache-Control": "no-store, max-age=0",
      "Content-Type": "text/plain; charset=utf-8"
    },
    status: 503
  });
}

function downloadRedirect(downloadUrl: URL): Response {
  return new Response(null, {
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      Location: downloadUrl.href
    },
    status: 307
  });
}

export async function GET(request: Request): Promise<Response> {
  const requestUrl = new URL(request.url);
  const requestedPlatform = requestUrl.searchParams.get("platform");
  if (requestedPlatform && requestedPlatform !== "macos") {
    return new Response("Looper is currently available for macOS only.", {
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "Content-Type": "text/plain; charset=utf-8"
      },
      status: 400
    });
  }

  const latestDownload = await fetchLatestMacDownloadManifest(
    process.env.LOOPER_MAC_UPDATE_BASE_URL
  );
  const latestDownloadUrl = preferredMacDownloadUrl(latestDownload);

  if (!latestDownloadUrl) {
    return unavailableDownloadResponse();
  }

  return downloadRedirect(latestDownloadUrl);
}
