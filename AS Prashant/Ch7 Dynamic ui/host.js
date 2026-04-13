// user middlewares

const express=require("express")
const rootdir=require("./utils/pageutil")
const path=require("path")

const hostrouter=express.Router()

hostrouter.get("/add",(req,res,next)=>{
    // res.sendFile(path.join(rootdir,"view","form.html"));
    res.render("form")
})
let arr=[]
hostrouter.use(express.urlencoded())
hostrouter.post("/submit",(req,res,next)=>{
    arr.push(req.body)
    console.log(req.body)
    // res.sendFile(path.join(rootdir,"view","result.html"))
    res.render("result")
})
exports.hostrouter=hostrouter
exports.arr=arr


