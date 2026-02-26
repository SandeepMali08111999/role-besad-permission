const mongoose=require('mongoose');

const permissionSchema = new mongoose.Schema({
    value:{
        type:String,
        required:true,
        unique:true,
    },
    name:{
        type:String,
        required:true,
    },
})

const Permission= mongoose.model('Permission',permissionSchema);

module.exports=Permission;