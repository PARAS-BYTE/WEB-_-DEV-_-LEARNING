const express=require("express")

const path=require("path")
const {hostrouting}=require('./host')
const app=express()
app.set("view engine","ejs")
app.set("views","view")

const erors=require("./controllers/erors")
// useful middlewares
app.use(express.static(path.join(__dirname,"./","public")))

// another middleware path 

app.use(hostrouting);

app.use(erors.pagenotfoud)

app.listen(3001)