const cloudinary = require("cloudinary").v2;
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_KEY,
  api_secret: process.env.CLOUD_SECRET
});

app.post("/upload", async (req, res) => {
  try {
    const file = req.files.resume; // from frontend
    const result = await cloudinary.uploader.upload(file.tempFilePath, {
      folder: "resumes"
    });
    res.json({ url: result.secure_url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
