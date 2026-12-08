const axios = require("axios");
const apiKey = process.env.Jobble_API_Key;
const url = `https://in.jooble.org/api/${apiKey}`;
// const job = require("../model/JobSearchSchema");

const createJob = async (req, res) => {
  try {
    // const jobDetail = await job.create({
    //   title: req.body.title,
    //   Location: req.body.location,
    //   Experience: req.body.experience,
    //   JobType: req.body.jobtype,
    //   Salary: req.body.salary,
    // });
    console.log(req.body);
    
    const response =  await axios.post(url, {
      keywords: req.body.title,
      location: req.body.location,
    });
console.log(response.data);
    res
      .status(200)
      .json({ msg: "job data fetch successfully", jobs: response.data });
  } catch (error) {
    res.status(500).json({ msg: "error in job details ", error: error.message });
  }
};

module.exports = {createJob};