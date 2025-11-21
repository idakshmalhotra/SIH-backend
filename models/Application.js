const ApplicationSchema = new mongoose.Schema({
    candidateId: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate" },
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
    status: { type: String, enum: ["applied", "reviewed", "shortlisted", "rejected"], default: "applied" },
    appliedAt: { type: Date, default: Date.now }
  });
    const ApplicationModel=mongoose.model("Application",ApplicationSchema); 
    module.exports=ApplicationModel;  