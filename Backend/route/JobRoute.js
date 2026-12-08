const express = require("express");
const router = express.Router();
const {createJob}  = require("../controller/JobController");

router.post("/createJob" , createJob);
module.exports = router;