const express=require("express")
const rootdir=require("./Util/pageutil")

const path=require("path")

const userrouter=express.Router()

userrouter.get("/",(req,res,next)=>{
    console.log('reached ere')
    res.sendFile(path.join(__dirname,"view","first.html"))
})


module.exports=userrouter