const {nanoid}= require("nanoid");
const Url =require("../model/url.model.js");
const asyncWrapper = require("../middleware/asyncWrapper.js");
const ApiRes = require("../middleware/ApiRes.js");
const checkPermissions = require("../middleware/checkPermissions.js");

const createUrl = asyncWrapper(async (req, res,next) => {

  if(!(await checkPermissions("PERMISSION.URL.CREATE",req.user))){
   throw new ApiError(402,"you don't have permission to create url")
  }
  const { url } = req.body;
  if (!url) {
    throw new ApiError(400,"Url is required")
  } 
  let shortId = nanoid(5);
  let shortedUrl = `http://localhost:4000/api/v1/${shortId}`;
  const obj = new Url({ shortId: shortId, redirectUrl: url,user:req.user._id, shortedUrl });
  await obj.save();
  return res.status(200).json( new ApiRes(200,obj,"Url is Shorted."));
});

 const getAllUrl = asyncWrapper(async (req, res,next) => {
  const urls = await Url.find({user:req.user._id});
  return res.status(200).json(new ApiRes(200,urls,"All Shorted Urls"));
});

 const redirectUrl = asyncWrapper(async (req, res,next) => {
  const { shortId } = req.params;
  if (!shortId) {
    throw new ApiError(401,"Short ID required")
  }
  const url = await Url.findOne({ shortId });
  if (!url) {
    throw new ApiError(401,"Url not found")
  }
  url.visited += 1;
  await url.save();
  return res.redirect(url.redirectUrl);
})
 const uploadphoto = asyncWrapper(async(req,res,next)=>{
  console.log(req.file)
  res.status(202).json(new ApiRes(200,null,"File uploaded"))
})
module.exports={createUrl,getAllUrl,redirectUrl,uploadphoto}