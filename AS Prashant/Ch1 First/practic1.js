const http=require("http")

const server=http.createServer((res,req)=>{
        console.log(res.url,res.method,res.headers);
        req.setHeader("Content-type","text/html")
        if(res.url=='/'){
            req.write("<a href='/about' >About</a> ")
            req.write("<a href='/contact' >Contact</a> ")
            req.write("<a href='/email' >Email</a> ")
            req.write("<a href='/' >Home</a> ")
            req.end();
        }else if(res.url=='/about'){
            req.write("<a href='/' >Home page Redirection</a> ")
            req.write("This is about page")
            req.end();
        }else if(res.url=='/contact'){
            req.write("<a href='/' >Home page Redirection</a> ")
            req.write("This is Contact page")
            req.end();
        }else if(res.url=='/email'){
            req.write("<a href='/' >Home page Redirection</a> ")
            req.write("This is Email page page")
            req.end();
        }
})

const port=3001;
server.listen(port,(err)=>{
    if(err) console.log("Eror Occured");
    else console.log("No eror occured");
})