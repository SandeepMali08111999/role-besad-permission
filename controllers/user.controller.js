
const uploadFileOnBunny = require("../cdn/bunnycdn.js");
const ApiError = require("../middleware/ApiError.js");
const ApiRes = require("../middleware/ApiRes.js");
const asyncWrapper = require("../middleware/asyncWrapper.js");
const User = require("../model/user.model.js");


const signup = asyncWrapper(async (req, res) => {

  const { userName, fullName, email, password, confirmPassword } = req.body;
  if (!(userName && fullName && email && password && confirmPassword)) throw new ApiError(400, "wrong creadentials")

  if (password != confirmPassword) throw new ApiError(400, "password doesn't match")

    let query={ fullName, email, userName, password }

    if(req.file){
      const uploadResult=await uploadFileOnBunny('images',req.file);
      console.log(uploadResult)
      // query.profilePhoto=uploadResult.url
      // query.profilePhotoId=uploadResult.public_id
    }
  const user = User(query);
  await user.save();
  return res.status(200).json(new ApiRes(200, { userName: user.userName, email: user.email }, "user created"))
})

const login = asyncWrapper(async (req, res) => {

  const { userName, password } = req.body;

  if (!(userName && password)) throw new ApiError(400, "wrong creadentials");

  const user = await User.findOne({ userName });

  if (!user) throw new ApiError(400, "user not found");

  if (!await user.isPasswordCorrect(password)) throw new ApiError(400, "wrong creadentials");

  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();
  user.refreshToken = refreshToken;
  await user.save();
  const cookieOptions = {
    maxAge: 2 * 24 * 60 * 60 * 1000,
     httpOnly: true,//prevent xss attack
      secure: process.env.NODE_ENV=='production', 
      sameSite: "strict" //prevent CSRF attack
  }
  if(process.env.NODE_ENV=='production'){
    cookieOptions.domain='.example.in'
  }

  res.cookie('accessToken', accessToken, cookieOptions)
  res.cookie('refreshToken', refreshToken, cookieOptions)
  return res.status(200).json(new ApiRes(200, { userName: user.userName, email: user.email, fullName: user.fullName, accessToken }, "user created"))
})

const logout = asyncWrapper(async (req, res) => {

   const cookieOptions = {
    maxAge: 0,
     httpOnly: true,//prevent xss attack
      secure: process.env.NODE_ENV=='production', 
      sameSite: "strict" //prevent CSRF attack
  }
  if(process.env.NODE_ENV=='production'){
    cookieOptions.domain='.example.in'
  }
  res.cookie('accessToken', null,cookieOptions)
  res.cookie('refreshToken', null,cookieOptions)

  const user = await User.findById(req.user._id)
  if (!user) throw new ApiError(401, 'user not found')
  user.refreshToken = ''
  await user.save();
  return res.status(200).json(new ApiRes(200, null, "user logout"))
})

module.exports = { signup, login, logout }