const express = require("express");
const router = express.Router();
const {createApplication , getApplication, deleteApplication} = require("../controller/ApplicationController");

router.post("/createApplication" , createApplication);
router.get("/getApplication" , getApplication);
router.delete("/deleteApplication" , deleteApplication);

module.exports = router;