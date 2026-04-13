const express=require("express")
const hostrouter=require("./host")
const userrouter=require("./user")
const app=express();
const path=require("path")
const rootdir=require("./Util/pageutil")


app.use((rq,rs,nx)=>{
    console.log(rq.url,rq.method)
    nx()
})

app.use(userrouter);
app.use("/host",hostrouter);
app.use((req,res,next)=>{
    res.sendFile(path.join(rootdir,"view","404.html"))
})

app.listen(3001,()=>{
    console.log("succesfully running at https://localhost:3001")
})