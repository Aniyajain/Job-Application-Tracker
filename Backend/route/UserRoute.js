const express = require("express");
const router = express.Router();
const {createUser , LoginUser, Getuser} = require("../controller/userController");


router.post("/createUser", createUser);
router.post("/LoginUser", LoginUser);
router.get("/getuser" , Getuser);

module.exports = router;
