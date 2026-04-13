const express = require("express")
const userrouter=require("./UserRouter")
const app = express()
const hostrouter=require("./Hostrouter")

app.use((req, res, next) => {
    console.log(req.url, req.method)
    next()
})
app.use(userrouter)



//host rouing
app.use("/host",hostrouter)
app.use(express.urlencoded())

app.use((req,res,next)=>{
    res.statusCode=402
    res.send('<h1> the 404 page')
})
app.listen(3001, () => {
    console.log("Succefully running at http://localhost:3001")
})