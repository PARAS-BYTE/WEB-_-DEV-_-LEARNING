const http=require("http")

const server=http.createServer((req,res)=>{
    console.log("Running ",req.url)
})

server.listen(3002,(err)=>{
    if(err)console.log("err")
        else console.log(` succefullly Running on the http://localhost:3001/ port`)
})