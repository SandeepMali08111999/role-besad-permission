const User = require("../model/user.model.js")
const  ApiError = require("./ApiError.js")
const asyncWrapper = require("./asyncWrapper.js");
const jwt=require("jsonwebtoken")

const varifyUser=asyncWrapper(async(req,res,next)=>{
 const token = req.cookies?.accessToken || req.header("authorization")?.split(" ")[1]

if(!token) throw new ApiError(401,'Unauthorized Access')
  try {
        const payload = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)
        const user = await User.findById(payload._id)
        if(!user){
            throw new ApiError(401,"Invalid Token")
        }
           if(!user.refreshToken){
            throw new ApiError(401,"Invalid Token")
        }
        req.user = user
        next()
    } catch (error) {

        throw new ApiError(401,"Invalid Token")
    }
})

module.exports=varifyUser