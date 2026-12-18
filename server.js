
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get("/", (req, res) => {
  res.send("🌊 WAVE RIDER ENGINE ONLINE");
});

app.get("/status", (req, res) => {
  res.json({
    name: "WAVE RIDER ENGINE",
    status: "online"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("WAVE RIDER ENGINE ONLINE");
});
