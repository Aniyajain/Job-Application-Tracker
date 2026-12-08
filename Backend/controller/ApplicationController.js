// const { application } = require("express");
const ApplicationSchema = require("../model/ApplicationSchema");

const createApplication = async (req, res) => {
  try {
    console.log(req.body);
    
    const userId = req.userId;
    const existingApplication = await ApplicationSchema.findOne({
        userId : req.userId,
      jobId: req.body.jobId,
    });
    if (existingApplication) {
      return res.status(409).json({ msg: "Already Appiled" });
    }
    const application = await ApplicationSchema.create({
      userId: req.userId,
      jobId: req.body.jobId,
      jobTitle: req.body.jobTitle,
      company: req.body.company,
      location: req.body.location,
      jobtype: req.body.jobtype,
    });
    return res.status(201).json({ msg: "Appiled Successfully", application });
  } catch (error) {
    return res
      .status(500)
      .json({ msg: "error in adding application", error });
  }
};
const getApplication = async(req, res)=>{
  try {
    const appli =  await ApplicationSchema.find({ userId : req.userId});
    res.status(200).json({msg: "got data successfully" , appli});
    
  } catch (error) {
    res.status(500).json({msg : "error in getting data" , error});
    
  }
}
const deleteApplication = async(req, res)=>{
  try {
    const deleteapplication = await ApplicationSchema.findOneAndDelete({
      userId : req.userId,
      jobId: req.body.jobId
    });
    if(!deleteapplication){
      return res.status(409).json({msg: "this application doesnot exists"});
    }


    res.status(200).json({msg: "Deleted Successfully" });
    
  } catch (error) {
    res.status(500).json({msg: "Error in deleting" , error});
  }
}

module.exports = {createApplication , getApplication , deleteApplication};