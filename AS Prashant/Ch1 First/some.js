const http=require("http")
const fs=require("fs")

const server=http.createServer((res,req)=>{
    console.log(res.url,res.method,res.headers)
    if(res.url==='/'){
        req.setHeader("content-type","text/html")
        req.write("<html>")
        req.write("<h1> Enter the Following </h1>")
        req.write("<form action ='/submit' method='POST' >")
        req.write("Name")
        req.write("<input type='text' name='user'> ")
        req.write("<input type ='email' name='email'> ")
        req.write("<input type ='submit'>")
        req.write("</form>")
        req.end();
    }else if(res.url==='/submit' && res.method==='POST'){
        fs.writeFileSync('user.txt','Paras is alive')
        req.statusCode=302
        req.setHeader("location","/")
        req.end();
        //  req.setHeader("content-type","text/html")
        // req.write("<html>")
        // req.write("<h1>Winning the empire here</h1>")
        // req.write("</form>")
        // req.end();
    }else{
        req.setHeader("content-type","text/html")
       req.write("<html>")
       req.write("<h1>why this kolvaeri di </h1>")
       req.write("</form>")
       req.end();

    }
})
const port=3001
server.listen(port,(err)=>{
    if(err)console.log("Eror thriced")
        else console.log("Done success");
})