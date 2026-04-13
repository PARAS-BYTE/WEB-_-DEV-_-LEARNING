const http=require("http");
const { json } = require("stream/consumers");

const server=http.createServer((req,res)=>{
    
    console.log(req.url,req.method,req.headers);
    if(req.url==='/'){

        res.setHeader('Content-Type','text/html')
        res.write("<html>")
        res.write("<body><h1> Hello first server </h1></body>")
        res.write("<html>")
        res.end()
    }else if(req.url==='/product'){
            res.setHeader('Content-Type','text/html')
        res.write("<html>")
        res.write("<body><h1> Hello Page of Product </h1></body>")
        res.write("<html>")
        res.end()
    }else if(req.url==="/about"){
            res.setHeader('Content-Type','text/html')
        res.write("<html>")
        res.write("<body><h1> Hello About page serving </h1></body>")
        res.write("<html>")
        res.end()
    }else{
        res.setHeader('Content-Type',"application/json")
        const data={name :"ornage",age :23}
        res.write(JSON.stringify(data))
        res.end()
    }
})

const port=3001
server.listen(port,(err)=>{
    if(err)console.log(err)
    else console.log(`Sucessfully running at port ${port}`)
})