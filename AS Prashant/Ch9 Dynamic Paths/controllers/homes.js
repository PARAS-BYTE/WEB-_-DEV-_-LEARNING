exports.getaddhome=(req,res,next)=>{
    res.render("form",{wh:"form"})
}

// const data=[]
const home=require("../models/home")
exports.postaddhome=(req,res,next)=>{
    // data.push(req.body)
    const {name,address,rate,img}=req.body
    const some=new home(name,address,rate,img);
    some.save()
    // console.log(req.body)
    res.render("submit",{wh:"non"})
}
exports.getdetails=(req,res,next)=>{
    const ids=req.params.home

    home.findbyid(ids,home=>{
        if(!home){
            res.redirect("/")
        }else{
            
            console.log("HOme details foud",home)
            console.log("got the request",ids)
            // res.json({type:"pinki my love"})
            res.render("homedetail",{data:home,wh:"none"})
        }
    })
}
// exports.data=data

exports.addfav=(req,res,next)=>{
    // console.log("Request come here")
    // res.render("four",{wh:"none"})
    res.redirect("/favourites")
}