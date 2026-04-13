import express from "express";
import { v2 as cloudinary } from "cloudinary";

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}))
// Configure Cloudinary
cloudinary.config({
  cloud_name: "dtf0hsz9h",
  api_key: "178929332959966",
  api_secret: "MLjUwYd2sCpvoqC3046l14l8qVU",
});

// Helper: extract public_id from full URL
function extractPublicId(url) {
  try {
    const afterUpload = url.split("/upload/")[1];
    if (!afterUpload) return null;

    // Remove version like v1758732601/
    const withoutVersion = afterUpload.replace(/^v[0-9]+\//, "");

    // Remove file extension
    const publicId =
      withoutVersion.substring(0, withoutVersion.lastIndexOf(".")) || withoutVersion;

    return publicId;
  } catch {
    return null;
  }
}

// Helper: detect resource type from URL
function detectResourceType(url) {
  if (url.includes("/image/")) return "image";
  if (url.includes("/video/")) return "video";
  if (url.includes("/raw/")) return "raw";
  return "image"; // default fallback
}

// Route: delete any Cloudinary file by URL
app.post("/delete-file", async (req, res) => {
  try {
    const { fileUrl } = req.body;
    if (!fileUrl) return res.status(400).json({ error: "File URL is required" });

    const public_id = extractPublicId(fileUrl);
    if (!public_id) return res.status(400).json({ error: "Invalid Cloudinary URL" });

    const resource_type = detectResourceType(fileUrl);

    const result = await cloudinary.uploader.destroy(public_id, { resource_type });

    res.json(result); // { result: "ok" } if deleted
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Failed to delete file" });
  }
});

app.listen(4000, () =>
  console.log("Server running on http://localhost:4000 🚀")
);
