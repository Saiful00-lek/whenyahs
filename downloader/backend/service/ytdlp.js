const { spawn } = require("child_process");

module.exports = (url) =>
  new Promise((resolve, reject) => {
    const ytdlp = spawn("yt-dlp", [
      "--dump-json",
      "--no-playlist",
      "--user-agent",
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      url
    ]);

    let data = "";

    ytdlp.stdout.on("data", (d) => (data += d));
    ytdlp.on("close", (code) => {
      if (code !== 0) return reject("yt-dlp failed");
      const json = JSON.parse(data);
      resolve(json.url || json.webpage_url);
    });
  });
