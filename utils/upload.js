const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");
require("dotenv").config();

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Configure storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    let folder = "uploads"; // default folder in Cloudinary
    if (file.fieldname === "resume") folder = "resumes";
    if (file.fieldname === "profileImage") folder = "profiles";

    return {
      folder: folder,
      resource_type: file.fieldname === "resume" ? "raw" : "image", // pdf/docx = raw, jpg/png = image
      public_id: Date.now() + "-" + file.originalname.split(".")[0],
    };
  },
});

const upload = multer({ storage });
module.exports = upload;
