const express=require("express")
const app=express()
const path=require("path")
const {createServer}=require("http")
const httpserver=createServer(app)
const {Server}=require("socket.io")
const io=new Server(httpserver)


io.on('connection',(socket)=>{
    socket.on('subscribecpp',({socketId})=>{
        socket.join("cpp")
        io.to("cpp").emit("newcppjoined",{
            msg:`A New User Subscribed to Cpp Group`
        })
    })
    socket.on('messagecpp',({msg,socketId})=>{
        io.to("cpp").emit("messagecppbck",{
            msg,
            socketId :socket.id,
        })
    })
})
app.use(express.static(path.join(__dirname,"public")))


httpserver.listen(3001,(er)=>{
    if(!er)console.log('http://localhost:3001')
})
