import express from "express";
import crypto from "crypto";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Cloudinary credentials
const CLOUD_NAME = "dtf0hsz9h";
const API_KEY = "178929332959966";
const API_SECRET = "MLjUwYd2sCpvoqC3046l14l8qVU";

// Generate upload signature
app.post("/get-signature", (req, res) => {
  const timestamp = Math.round(Date.now() / 1000);

  const paramsToSign = { folder: "blinkin_uploads", timestamp };
  const stringToSign = Object.keys(paramsToSign)
    .sort()
    .map(k => `${k}=${paramsToSign[k]}`)
    .join("&");

  const signature = crypto
    .createHash("sha1")
    .update(stringToSign + API_SECRET)
    .digest("hex");

  res.json({
    ...paramsToSign,
    signature,
    cloudName: CLOUD_NAME,
    apiKey: API_KEY
  });
});

// Delete file by public_id
app.post("/delete-file", async (req, res) => {
  const { public_id } = req.body;
  if (!public_id) return res.status(400).json({ error: "public_id is required" });

  const timestamp = Math.round(Date.now() / 1000);
  const stringToSign = `public_id=${public_id}&timestamp=${timestamp}`;
  const signature = crypto
    .createHash("sha1")
    .update(stringToSign + API_SECRET)
    .digest("hex");

  try {
    const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/destroy`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        public_id,
        api_key: API_KEY,
        timestamp,
        signature
      })
    });

    const result = await response.json();
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete file" });
  }
});

app.listen(4000, () => console.log("Server running on http://localhost:4000"));
