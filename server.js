const express = require("express");
const os = require("os");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`<h1>Hello from my DevOps practice app</h1>
            <p>Served by: ${os.hostname()}</p>`);
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", host: os.hostname(), uptime_seconds: Math.floor(process.uptime()) });
});

app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
