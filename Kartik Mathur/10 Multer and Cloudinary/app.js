const express=require("express")
const app=express()
const fs=require("fs")
const path=require("path")
const multer=require("multer")
// const upload=multer({dest :'uploads/'})
const datauri=require("datauri")
const datauriparser=require("datauri/parser")
const parser=new datauriparser()
require("dotenv").config()

const cloudinary=require("cloudinary")


cloudinary.config({ 
        cloud_name: process.env.cloud_name, 
        api_key: process.env.api_key, 
        api_secret: process.env.api_secret, // Click 'View API Keys' above to copy your API secret
});
console.log(cloudinary.config())

const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,'uploads/')
    },
    filename :function(req,file,cb){
        const uniquesuffix=Date.now()+'-'+Math.round(Math.random()*1E9)
        const extension=path.extname(file.originalname)
        cb(null,file.fieldname+'-'+uniquesuffix+extension)
    }
})
const upload=multer({storage})

app.set("view engine","hbs")
app.use(express.urlencoded({extended:true}))

app.get("/",(req,res,next)=>{
    res.render("index")
})
app.post("/upload",upload.single('avtar'), (rq,res,next)=>{
    console.log(rq.body)
    console.log(rq.file)
    
    cloudinary.v2.uploader.upload(path.join(__dirname,rq.file.path),(err,result)=>{
        console.log(result,err)
        res.send(result)
    })
    // res.send(img_uri.content)
    // res.status(500).json("Working")
})

app.listen(3001,(err)=>{
    if(!err){
        console.log("Local Host On ")
    }
})