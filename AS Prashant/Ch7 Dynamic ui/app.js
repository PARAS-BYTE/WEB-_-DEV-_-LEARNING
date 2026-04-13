const express=require("express")
const path=require("path")
const app=express();
app.set("view engine","ejs")
app.set("views","view")
const rootdir=require("./utils/pageutil")
const userrouter=require("./user")
const{ hostrouter}=require("./host")

app.use((req,res,next)=>{
    console.log(req.url,req.method)
    next()
})
app.use(express.static(path.join(__dirname,"public")))
app.use(userrouter)
app.use("/host",hostrouter)

app.use((req,res,next)=>{
    res.sendFile(path.join(rootdir,"view","four.html"))
})
app.listen(3001,()=>{
    console.log("Running Portal at https://localhost3001")
})