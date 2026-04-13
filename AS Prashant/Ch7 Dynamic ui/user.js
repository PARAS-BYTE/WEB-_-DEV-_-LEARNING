const expres=require("express")
const path=require("path")
const rootdir=require("./utils/pageutil")
// const { useReducer } = require("react")
const {arr}=require("./host")

const userrouter=expres.Router()

userrouter.get("/",(req,res,next)=>{
    console.log(arr)
    // res.sendFile(path.join(rootdir,"view","index.html"))
    res.render('index',{arr:arr});
})
module.exports=userrouter