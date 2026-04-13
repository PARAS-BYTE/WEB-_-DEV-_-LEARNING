const express=require("express")
const hostrouter=express.Router();
const todo=require("../model/todo")
const data=require("../model/todo")
hostrouter.get("/",(req,res,next)=>{
    res.render("home",{data:data.fetchall(),func :todo.del})
})

const {homepage}=require("../controllers/homepage")

hostrouter.use(express.urlencoded());
hostrouter.post("/",homepage)

exports.hostrouter=hostrouter