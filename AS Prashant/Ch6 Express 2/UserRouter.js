const express=require("express")
const path=require("path")
const userrouter=express.Router()

userrouter.get("/", (req, res, next) => {
    // console.log(req.body)
   res.sendFile(path.join(__dirname,"views","home.html"))
})
module.exports=userrouter;