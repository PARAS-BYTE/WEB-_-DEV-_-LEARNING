const express=require("express")
const homes=require("./controllers/homes")
const hostrouting=express.Router()
const home=require("./models/home");
hostrouting.get('/',(req,res,next)=>{
    home.fetchall((data)=>{
        res.render("home",{data,wh :"home"});
    })

})
hostrouting.get("/add",homes.getaddhome)

hostrouting.use(express.urlencoded());
hostrouting.post("/submit",homes.postaddhome)


exports.hostrouting=hostrouting
