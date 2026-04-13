const express=require("express")
const homecontroller=require("../controllers/homecontroller")
const homerouter=express.Router();

homerouter.get("/",homecontroller.showpage);
homerouter.get("/getlist",homecontroller.getlist)
homerouter.get("/todos",homecontroller.todos);
homerouter.get("/deletetodo",homecontroller.deletetodo)
homerouter.get("/increase",homecontroller.increasepr)
homerouter.get("/derease",homecontroller.decreasepr)

module.exports=homerouter
