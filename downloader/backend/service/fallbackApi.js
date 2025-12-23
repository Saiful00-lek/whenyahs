import fetch from "node-fetch";

export default async function fallback(url) {
  const res = await fetch("https://example-api.com/tiktok", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": "API_KEY_KAMU"
    },
    body: JSON.stringify({ url })
  });

  const data = await res.json();
  return data.download;
}
