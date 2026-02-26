const express=require("express");
const connectDB=require('./database/db.js')
const authRouter=require("./routes/auth.route.js")
const urlRouter=require("./routes/url.route.js")
const dotenv=require("dotenv");
const globalErrorHandler = require("./middleware/globalErrorHandler.js");
dotenv.config({path:'./.env'})
const cookieParser=require('cookie-parser');
const Role = require("./model/role.model.js");
const Permission = require("./model/permission.model.js");
const User = require("./model/user.model.js");
const app =express();

const port=process.env.PORT || 6000

app.use(express.urlencoded({extended:true,limit:'20mb'},));
app.use(express.json({limit:'20mb'}))
app.use(cookieParser())
app.use(express.static('public'))

app.use('/api/v1/auth',authRouter);
app.use("/api/v1/url",urlRouter);
app.use(globalErrorHandler)

 const start =async ()=>{
  try {
     await connectDB();
     await init()
    app.listen(port,()=>{
        console.log(`server listening on port ${port}`)
    })
  } catch (error) {
    console.log(error)
  }
}

async function init(){
  const admin= await Role.findOne({value:'admin'});
  if(!admin){
    const r =new Role({value:'admin',name:'Admin',priority:10000});
    const p=new Permission({value:'PERMISSION.BLOG.EDIT',name:'permission of edit Blog'});
    r.permissions.push(p._id);
    await p.save();
    await r.save();
  }
  const user= await Role.findOne({value:'user'});
  if(!user){
    const r =new Role({value:'user',name:'user'});
    const p=new Permission({value:'PERMISSION.URL.CREATE',name:'permission of create Url'});
    r.permissions.push(p._id);
    await p.save();
    await r.save();
  }
}


start()