const mongoose = require("mongoose");
const EmployerSchema = new mongoose.Schema({
    companyName: String,
    email: String,
    password: String,
    jobsPosted: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }]
  });
    const EmployerModel=mongoose.model("Employer",EmployerSchema);
    module.exports=EmployerModel;  