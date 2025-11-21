const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // ✅ one candidate profile per user
    },
    education: {
      type: String,
      trim: true,
    },
    skills: {
      type: [String], // e.g. ["Node.js", "MongoDB", "React"]
      default: [],
    },
    preferences: {
      type: String, // e.g. "Backend Developer"
      trim: true,
    },
    resumeUrl: {
      type: String, // ✅ Cloudinary file URL
    },
    profileImage: {
      type: String, // ✅ Cloudinary image URL
    },
  },
  { timestamps: true } // adds createdAt & updatedAt
);

module.exports = mongoose.model("Candidate", candidateSchema);
