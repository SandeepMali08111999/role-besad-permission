const mongoose=require("mongoose")

   const connectDB=async()=>{
  try {
     await mongoose.connect(`${process.env.MONGO_URI}/url-Shortner`)
  } catch (error) {
    console.log("Error while connecting th db")
  }
}
module.exports = connectDB;

