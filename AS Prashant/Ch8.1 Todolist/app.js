const express=require("express")
const app=express()
app.set("view engine","ejs")
app.set("views","view")
const {hostrouter}=require("./routes/home")

app.use(hostrouter);


app.listen(3001,()=>{
    console.log("port is on the http://localhost:3001")
})
