const http=require("http")

const server=http.createServer((req,res)=>{
    
    if(req.url=='/'){
        res.setHeader("Content-Type","text/html")
        res.write("<html/>")
        res.write("<body>")
        res.write("<form action ='/submit-details' method='post'>")
        
        res.write("<h1> Enter Your Name  </h1>")
        res.write("<input type ='text' name ='username' >")
        
        res.write("<h1> Enter Your Gender </h1> ")
        res.write("<input type ='radio' name ='gender' >")

        res.write("<button type='submit'>submit</button>")
        res.write("</form>")
        res.write("</body>")
        res.write("</html>")
        res.end();
    }else{
        res.setHeader("content-type","text/html")
        res.write("<html>")
        res.write("<body>why the shit pbor </body>")
        res.write("</html>")
        res.end();
    }
})
const port=3001;
server.listen(port,(err)=>{
    if(err)console.log("Eror")
        console.log("Successfully running at port ",port)
})