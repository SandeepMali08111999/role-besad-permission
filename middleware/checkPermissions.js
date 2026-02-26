const Permission = require("../model/permission.model");
const ApiError = require("./ApiError");

async function checkPermissions(perm,user){ 
   if(user.role.value=='admin') return true
   
    const p = await Permission.findOne({value:perm})
     if(!p){
        throw new ApiError(401,"Permission doesn't Exist")
     }
     const hasRolePermission=user.role.permission.some((per)=>per.value==p.value);
     if(hasRolePermission) return true
     const hasUserPermission=user.permission.some((per)=>per.value==p.value);
     if(hasUserPermission) return true

     return false
}

module.exports=checkPermissions