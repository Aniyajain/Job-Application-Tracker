const mongoose = require("mongoose");
const ApplicationTrack = new mongoose.Schema({
    "userId" : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "user",
    },
    "jobId" : String,
    "jobTitle" : String,
    "company" : String,
    "location" : String,
    "jobtype" : String,
    "appliedAt": {
        type : Date,
        default : Date.now},
    "status" : {
        type : String,
        enum : ["Applied" , "Interview" , "Selected" , "Rejected"],
        default : "Applied",}


}, {timestamps: true});

const ApplicationSchema = mongoose.model("ApplicationSchema" , ApplicationTrack);
module.exports = ApplicationSchema;