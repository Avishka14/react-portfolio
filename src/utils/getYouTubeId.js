export function getYouTubeId(input) {
  if (!input) return null;

  const value = input.trim();

  // Bare 11-character video ID
  if (/^[\w-]{11}$/.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      return url.pathname.slice(1).split("/")[0] || null;
    }

    if (host.endsWith("youtube.com")) {
      const v = url.searchParams.get("v");
      if (v) return v;

      const match = url.pathname.match(/^\/(embed|shorts|live)\/([\w-]{11})/);
      if (match) return match[2];
    }
  } catch {
    console.error("Invalid URL:", value);
  }

  return null;
}