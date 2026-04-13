const express=require("express")

const hostrouting=express.Router()

hostrouting.get('/',(req,res,next)=>{
    res.render("home",{data,wh :"home"});
})
hostrouting.get("/add",(req,res,next)=>{
    res.render("form",{wh:"form"})
})
const data=[]
hostrouting.use(express.urlencoded());
hostrouting.post("/submit",(req,res,next)=>{
    data.push(req.body)
    console.log(req.body)
    res.render("submit",{wh:"non"})
})


exports.hostrouting=hostrouting
exports.data=data