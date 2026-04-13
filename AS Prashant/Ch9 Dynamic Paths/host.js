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
hostrouting.get("/details/:home",homes.getdetails)
hostrouting.use(express.urlencoded());
hostrouting.post("/submit",homes.postaddhome)
hostrouting.post("/favourites",homes.addfav)
hostrouting.get("/favourites",(req,res,next)=>{
    home.fetchall((data)=>{ 
        res.render("home",{data,wh:"none"});
    })
})

exports.hostrouting=hostrouting
