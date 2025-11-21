const mongoose =require("mongoose");

 const InternshipSchema=new mongoose.Schema({
  title:String,
  company:String,
  location:String,
  stipend:String,
  duration:String,
  applyBy:Date,
  link:String
 })
 const AssignmentSchema=new mongoose.Schema({   
    title:String,
    description:String,
    dueDate:Date,
    submitted:Boolean
 })
 const auditSchema=new mongoose.Schema({
    action:String,
    timestamp:{type:Date,default:Date.now}
 })
 const profileSchema=new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, enum: ["admin", "employer", "candidate"] },
    preferences: [String],
    profile: {
      education: String,
      skills: [String],
      resumeUrl: String,  
        experience: String
    }
    });
   

 const InternshipModel=mongoose.model("Internship",InternshipSchema);

 const auditModel=mongoose.model("Audit",auditSchema);
 const AssignmentModel=mongoose.model("Assignment",AssignmentSchema);
 const ProfileModel=mongoose.model("Profile",profileSchema);    

    module.exports=InternshipModel;
    module.exports=auditModel;
    module.exports=AssignmentModel;
    module.exports=ProfileModel;
