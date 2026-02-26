const express =require('express');
const { login, signup, logout } = require('../controllers/user.controller.js');
const varifyUser = require('../middleware/auth.middleware.js');
const upload=require("../middleware/upload.middleware.js")
const router =express.Router();

router.route("/login").post(login);

router.route("/signup").post(upload.single('profilePhoto'),signup)

router.route("/logout").post(varifyUser,logout)

module.exports=router