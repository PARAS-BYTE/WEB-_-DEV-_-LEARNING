const express=require("express")
const path=require("path")
const hostrouter=express.Router()


const rootdir=require("./Util/pageutil")

hostrouter.get("/contact",(req,res,next)=>{
    res.sendFile(path.join(rootdir,"view","Home.html"))
})
hostrouter.use(express.urlencoded());
hostrouter.post("/submit",(req,res,next)=>{
    console.log(req.body)
    res.sendFile(path.join(rootdir,"view","Data.html"))
})

module.exports=hostrouter