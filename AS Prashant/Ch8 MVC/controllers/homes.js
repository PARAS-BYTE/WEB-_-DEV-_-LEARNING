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
// exports.data=data