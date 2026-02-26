const mongoose =require("mongoose");

const urlSchema=new mongoose.Schema({
    shortId:{
     type:String,
     required:true,
     unique:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    redirectUrl:{
         type:String,
     required:true,
    },
    visited:{
        type:Number,
        default:0
    },
    shortUrl:{
        type:String
    }
})

 const Url=mongoose.model("Url",urlSchema);
 module.exports=Url;