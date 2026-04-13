const http=require("http")
const fs=require("fs")

const server=http.createServer((req,res)=>{
    console.log(req.url,req.method)
    if(req.url==='/'){
        res.setHeader("Content-Type","text/html")
        res.write(`
            <html>
            <body>
            <form action ="/submit" method="POST">
            <h1> Enter Your name</h1>
            <input type="text" name="name">
            <h2> Enter Your Gender</h2>
            <input type="checkbox" name="gender">
            <input type="submit">
            </form>
            </body>
            </html>
            `)
        res.end();
    }else if(req.url==="/submit" && req.method==="POST"){
        
        const data=[];
        req.on("data",chunk=>data.push(chunk));
        req.on("end",()=>{
            console.log("Why this kolaveri di ")
            const full=Buffer.concat(data).toString();
            const params= new URLSearchParams(full)
            let obj={};
            obj=Object.fromEntries(params);
            fs.writeFile("user1.txt",JSON.stringify(obj),err=>{
                res.setHeader("Location","/")
                res.statusCode=302;
                
                return res.end();
            })
        })
    }else{

        res.setHeader("Content-Type","text/html");
        res.write(`
            <html>
            <h1>Hi this is home page </h1>
            </html>
            `)
            res.end();
        }
    
});
server.listen(3001);