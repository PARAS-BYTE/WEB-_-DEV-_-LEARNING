const express=require("express")
const path = require("path")
const homerouter = require("./routes/homerouter")
const app=express()

// midlleware for making file static and folder public
app.use(express.static(path.join(__dirname,"public")))
app.use("/",homerouter)

app.use((req,res,next)=>{
    res.status(400).json({
        msg:"What wrong requests are sending here and there"
    })
})

app.listen(3001)