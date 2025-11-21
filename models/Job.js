const mongoose = require("mongoose");
const JobSchema = new mongoose.Schema({
    title: String,
    description: String,
    skillsRequired: [String],
    location: String,
    salary: Number,
    employerId: { type: mongoose.Schema.Types.ObjectId, ref: "Employer" },
    createdAt: { type: Date, default: Date.now }
  });
const JobModel=mongoose.model("Job",JobSchema);
module.exports=JobModel;  