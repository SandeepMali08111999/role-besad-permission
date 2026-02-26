const mongoose =require("mongoose");
const bcrypt=require("bcrypt");
const jwt =require('jsonwebtoken');

const userSchema=new mongoose.Schema({
   userName:{
    type:String,
    require:true,
    unique:true,
    lowercase:true,
    trim:true,
    index:true
   },
    fullName:{
    type:String,
    require:true,
    trim:true,
   },
   email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    trim:true,
    index:true
   },
   profilePhoto:{
    type:String
   },
   profilePhotoId:{
    type:String
   },
   password:{
    type:String,
    required:true,
   },
   refreshToken:{
    type:String
   },
      role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
    },
    permissions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Permission",
      },
    ],
},{timestamps:true});

userSchema.pre("save", async function () {
  if (this.isModified("password"))
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isPasswordCorrect=async function (password) {
    return await bcrypt.compare(password,this.password)
}

userSchema.methods.generateAccessToken=function(){
    return jwt.sign({_id:this._id,username:this.username,email:this.email},process.env.ACCESS_TOKEN_SECRET,{expiresIn:process.env.ACCESS_TOKEN_EXPIRE})
}

userSchema.methods.generateRefreshToken=function(){
    return jwt.sign({_id:this._id},process.env.REFRESH_TOKEN_SECRET,{expiresIn:process.env.REFRESH_TOKEN_EXPIRE})
}



 const User=mongoose.model("User",userSchema);
 module.exports=User