const fs=require("fs")

const reqhandler=((req,res)=>{
    if(req.url==='/'){
        res.setHeader("Content-Type","text/html");
        res.write("<form action ='/submit' method='POST'>")
        res.write(" Enter name <input type='text' name='username' > <br>")
        res.write(" Enter Email <input type='email' name='email' > <br>")
        res.write("<input type='submit' >")
        res.write("</form>")
        res.write("</html>")
        res.end()
    }else if(req.url==='/submit' && req.method==='POST'){
        let body=[];
        req.on("data",(chunk)=>{
            console.log(chunk)
            body.push(chunk)
        })
        req.on("end",()=>{
          const full=   Buffer.concat(body).toString()
            console.log(full)
            const params=new URLSearchParams(full)
            // for(const [key,value] of params.entries()){
                //     obj[key]=value;
                // }
                let obj=Object.fromEntries(params)
            console.log(obj)
            fs.writeFileSync("user.txt",JSON.stringify(obj))
        })
        res.setHeader("Content-Type","text/html");
        res.write("Bye bye")
        res.write("</html>")
        res.end()
    }else{
        res.end();
    }
})
module.exports=reqhandler