const express = require("express");
const path = require("path");
const ytdlp = require("./services/ytdlp");
const fallback = require("./services/fallbackApi");

const app = express();
app.use(express.json());

app.post("/download", async (req, res) => {
  const url = req.body.url;
  if (!url) return res.status(400).json({ error: "URL kosong" });

  try {
    const result = await ytdlp(url);
    return res.json({ source: "yt-dlp", link: result });
  } catch (e) {
    console.log("yt-dlp gagal, fallback...");
    const result = await fallback(url);
    return res.json({ source: "api", link: result });
  }
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Backend jalan di port 3000");
});
