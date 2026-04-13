const express=require("express")

const path=require("path")
const {hostrouting}=require('./host')
const app=express()
app.set("view engine","ejs")
app.set("views","view")


// useful middlewares
app.use(express.static(path.join(__dirname,"./","public")))

// another middleware path 

app.use(hostrouting);

app.use((req,res,next)=>{
    res.render("four",{wh:"no"})
})

app.listen(3001)