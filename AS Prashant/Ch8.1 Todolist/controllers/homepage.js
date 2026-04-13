const todo=require("../model/todo")
exports.homepage=(req,res,next)=>{
    const some=new todo(req.body.task);
    some.save()
    const data=todo.fetchall()
    // const data=[{task :"fj"}]
    console.log("Data at Controller ,",data)
    // res.render("home",{data})
    res.redirect("/")
}
exports.getdetails=(req,res,next)=>{
    res.send("hi")
}