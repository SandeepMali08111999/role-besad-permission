const express =require('express');
const { createUrl, getAllUrl, redirectUrl,uploadphoto }=require("../controllers/url.controller.js") ;
const varifyUser = require('../middleware/auth.middleware.js');
const upload=require("../middleware/upload.middleware.js")
const router =express.Router();

router.route("/").post(varifyUser,createUrl).get(varifyUser,getAllUrl);

router.route("/:shortId").get(redirectUrl)

router.route('/upload').post(upload.single('img'),uploadphoto)
module.exports=router;