const fs=require("fs")
const path=require('path')
const mime=require('mime-types')
const axios=require('axios');

const uploadFileOnBunny=async(directoryPath,file)=>{
    try {
        if(!file) return null
        const fileStream=fs.createReadStream(file.path);
        const fileExtension=path.extname(file.originalname).slice(1)
        const uri=`https://sg.storage.bunnycdn.com/cdn-temp/${directoryPath}/${file.filename}`
        const contentType=mime.lookup(fileExtension);
        const resp=axios.put(uri,fileStream,{
            headers:{
                AccessKey:process.env.BUNNY_ACCESS_KEY,
                "content-type":contentType || 'application/octet-stream'
            }
        })
        fs.unlinkSync(file.path)
        return {
            success:true,
            url:`https://cdntemp.b-cdn.net/${directoryPath}/${file.filename}`,
           public_id:file.filename,
           message:"file uploaded"
        }
    } catch (error) {
         fs.unlinkSync(file.path)
        console.log(error)
        return null
    }
}

const deleteFileOnBunny=async(fileId)=>{
    try {
        
        const uri=`https://sg.storage.bunnycdn.com/cdn-temp/${directoryPath}/${file.filename}`

        const resp=axios.delete(uri,{
            headers:{
                AccessKey:process.env.BUNNY_ACCESS_KEY,
            }
        })
        return {
            success:true,
           message:"file deleted"
        }
    } catch (error) {
        console.log(error)
        return null
    }
}

module.exports=uploadFileOnBunny