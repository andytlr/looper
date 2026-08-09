const forbiddenFileNameCharacters = /[\u0000-\u001f\u007f:/]/g;

export function safeFileName(
  value: string,
  fallback = "Untitled"
): string {
  const normalizedFileName = value
    .normalize("NFC")
    .trim()
    .replace(/\.loop$/i, "")
    .replace(forbiddenFileNameCharacters, "-")
    .replace(/^\.+$/, "")
    .trim()
    .slice(0, 96)
    .trim()
    .replace(/[ .]+$/g, "");
  return normalizedFileName || fallback;
}
