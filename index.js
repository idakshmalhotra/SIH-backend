const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const upload = require("./utils/upload");   // ✅ import cloudinary upload middleware
const usermiddleware = require("./middleware/middleware");

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const app = express();
const UserModel = require("./models/Usermodel");
const CandidateModel = require("./models/Candidate");

app.use(bodyParser.json());
app.use(express.json());

// ------------------- Routes -------------------

// Home Route
app.get("/", (req, res) => {
  res.send("Hello World");
});

// Signup Route
app.post("/signup", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await UserModel.findOne({ username });
    if (existingUser) return res.status(400).send("User already exists");

    const hashedPassword = await bcrypt.hash(password, 10);
    await UserModel.create({ username, password: hashedPassword });

    res.status(201).send("User created successfully");
  } catch (err) {
    console.error("❌ Error in signup:", err);
    res.status(500).send("Internal Server Error");
  }
});

// Login Route
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await UserModel.findOne({ username });
    if (!user) return res.status(400).send("User not found");

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) return res.status(400).send("Invalid password");

    const token = jwt.sign({ _id: user._id, username: user.username }, JWT_SECRET, { expiresIn: "1h" });

    res.status(200).json({ msg: "Login successful", token });
  } catch (err) {
    console.error("❌ Error in login:", err);
    res.status(500).send("Internal Server Error");
  }
});

// Create Candidate with resume + profileImage
app.post(
    "/candidate",
    usermiddleware,
    upload.fields([{ name: "resume" }, { name: "profileImage" }]),
    async (req, res) => {
      try {
        const userId = req.user._id;
        const { education, skills, preferences } = req.body;
  
        // ✅ check if req.files exists before accessing
        const resumeUrl =
          req.files && req.files["resume"] ? req.files["resume"][0].path : null;
  
        const profileImage =
          req.files && req.files["profileImage"] ? req.files["profileImage"][0].path : null;
  
        const candidate = await CandidateModel.create({
          userId,
          education,
          skills,
          preferences,
          resumeUrl,
          profileImage,
        });
  
        res.status(201).json({
          msg: "Candidate profile created successfully",
          candidate,
        });
      } catch (err) {
        console.error("❌ Error in creating candidate profile:", err);
        res.status(500).send("Internal Server Error");
      }
    }
  );
  app.get("/getCandidate",usermiddleware,async(req,res)=>{ 
    const{userId}=req.body; 
    try{ const candidate=await CandidateModel.findOne({userId:userId});
     if(!candidate){ return res.status(404).send("Candidate not found"); } 
     res.status(200).json(candidate); 
    }catch(err)
    { console.error("❌ Error in fetching candidate profile:", err);
       res.status(500).send("Internal Server Error"); 
      } }) 
    app.put("/updateCandidate",usermiddleware,async(req,res)=>{ const{userId,education,skills,preferences,resumeUrl,profileImage}=req.body; try{ const candidate=await CandidateModel.findOne({userId:userId}); if(!candidate){ return res.status(404).send("Candidate not found"); } candidate.education=education||candidate.education; candidate.skills=skills||candidate.skills; candidate.preferences=preferences||candidate.preferences; candidate.resumeUrl=resumeUrl||candidate.resumeUrl; candidate.profileImage=profileImage||candidate.profileImage; await candidate.save(); res.status(200).send("Candidate profile updated"); } catch(err){ console.error("❌ Error in updating candidate profile:", err); res.status(500).send("Internal Server Error"); } })
       app.delete("/deleteCandidate",usermiddleware,async(req,res)=>{ const{userId}=req.body; try{ const candidate=await CandidateModel.findOneAndDelete({userId:userId}); if(!candidate){ return res.status(404).send("Candidate not found"); } res.status(200).send("Candidate profile deleted"); }catch(err){ console.error("❌ Error in deleting candidate profile:", err); res.status(500).send("Internal Server Error"); } })
  

// Upload resume separately
app.post("/uploadResume", usermiddleware, upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).send("No resume uploaded");

    const userId = req.user._id;
    const resumeUrl = req.file.path; // ✅ Cloudinary URL

    const candidate = await CandidateModel.findOneAndUpdate(
      { userId },
      { resumeUrl },
      { new: true }
    );

    if (!candidate) return res.status(404).send("Candidate not found");

    res.status(200).json({ msg: "Resume uploaded successfully", resumeUrl, candidate });
  } catch (err) {
    console.error("❌ Error uploading resume:", err);
    res.status(500).send("Internal Server Error");
  }
});

// ------------------------------------------------

app.post("/employer/signup", async (req, res) => {
  // Employer signup logic here
})
app.post("/employer/login", async (req, res) => {
  // Employer login logic here
})
app.post("/employer/postJob", usermiddleware, async (req, res) => {
  // Job posting logic here
})

app.post("/jobs/create", usermiddleware, async (req, res) => {
  // Fetch jobs logic here
})
app.post("/apply/:jobId", usermiddleware, async (req, res) => {
  // Job application logic here
})
app.get("/jobs", usermiddleware, async (req, res) => {
  // Fetch jobs logic here
})

    // Start server
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
