const mongoose = require("mongoose");

const Jobsearch = new mongoose.Schema({
    "title" : {
       type: String,
       required  : true,
    },
    "Location" : {
        type : String,
        required: true,
    },
    "JobType":{
        type: String,
        required: true,
    },
    "Experience" : {
        type: String,
        required: true,
    },
    "Salary":{
        type : Number,
        required: true,
    }


}, {timestamps: true});

const JobSearchSchema = mongoose.model("JobsearchSchema" , Jobsearch);
module.exports = JobSearchSchema; 