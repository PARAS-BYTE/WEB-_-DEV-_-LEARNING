const express=require("express")
const app=express()
const mongoose=require("mongoose")
const cors=require("cors")
const crypto=require("crypto")
const CLOUD_NAME = "dtf0hsz9h";
const API_KEY = "178929332959966";
const API_SECRET = "MLjUwYd2sCpvoqC3046l14l8qVU";
const Gallery=require("./model/gallerySchema")
const { ppid } = require("process")
const cloudinary=require("cloudinary")

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())

cloudinary.config({
  cloud_name: CLOUD_NAME,
  api_key: API_KEY,
  api_secret: API_SECRET,
});


function extractPublicId(url) {
  try {
    const afterUpload = url.split("/upload/")[1];
    if (!afterUpload) return null;
    // Remove version like v1758732601/
    const withoutVersion = afterUpload.replace(/^v[0-9]+\//, "");
    // Remove file extension
    const publicId =
      withoutVersion.substring(0, withoutVersion.lastIndexOf(".")) || withoutVersion;
    return publicId;
  } catch {
    return null;
  }
}
// Helper: detect resource type from URL
function detectResourceType(url) {
  if (url.includes("/image/")) return "image";
  if (url.includes("/video/")) return "video";
  if (url.includes("/raw/")) return "raw";
  if(url.includes("/ppt/"))return "ppt";
  return "image"; // default fallback
}



// app.post("/delete-file", async (req, res) => {
//   try {
//     const { fileUrl } = req.body;
//     if (!fileUrl) return res.status(400).json({ error: "File URL is required" });
//     const public_id = extractPublicId(fileUrl);
//     if (!public_id) return res.status(400).json({ error: "Invalid Cloudinary URL" });
//     const resource_type = detectResourceType(fileUrl);
//     const result = await cloudinary.uploader.destroy(public_id, { resource_type });
//     res.json(result); // { result: "ok" } if deleted
//   } catch (err) {
//     console.error("Delete error:", err);
//     res.status(500).json({ error: "Failed to delete file" });
//   }
// });



app.post("/delete",async(req,res)=>{
    try{
        const {url}=req.body;
        if(!url)return res.status(400).json({eror:"File Url is Required !"})
            const public_id=extractPublicId(url);
            if(!public_id)return res.status(400).json({eror:"Invalid Clouidnayr Url"});
            const resource_type=detectResourceType(url)
            const result =await  cloudinary.uploader.destroy(public_id,{resource_type});
            res.json(result);
    }catch(Err){
        // console.eror("Delete Eror",Err)
        console.log("Delete Eror ",Err)
        res.status(500).json({eror :"Failed to Delete file"})
    }
})


app.post("/get-signature",async(req,res)=>{
    const timestamp=Math.floor((Date.now()/1000));
    const paramstosign={folder:"blinkin_uploads",timestamp}
    const stringtosign=Object.keys(paramstosign)
    .sort()
    .map(k=>`${k}=${paramstosign[k]}`)
    .join("&");
    const signature=crypto
    .createHash("sha1")
    .update(stringtosign+API_SECRET)
    .digest("hex");
    res.json({
            ...paramstosign,
            signature,
            cloudName:CLOUD_NAME,
            api_key:API_KEY,
    })
})
app.post("/update-gallery",async(req,res)=>{
    console.log(req.body)
    let {url,name,description}=req.body
    console.log(url,name,description)
    await Gallery.create({
        url,name,description
    })
    let data=await Gallery.find()
    res.send(data);
})



mongoose.connect("mongodb://localhost:27017/gallery")
.then(()=>{
    app.listen(3001,(err)=>{
        if(!err)console.log(`Node on http://localhost:3001`)
    })
}).catch((err)=>{
    console.log(err)
})

