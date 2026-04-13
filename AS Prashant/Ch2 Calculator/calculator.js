
const calc=((req,res)=>{
    res.setHeader("Content-type","text/html");
    if(req.url==='/'){
        res.write("Hello Click downward for having something <br>")
        res.write("<a href='/calc' >Click here</a> ")
        res.end();
    }else if(req.url==='/calc'){
        res.write("Calculator <br>")
        res.write("<form action ='/result' method='POST'> ")
        res.write("<h1> Enter Number 1</h1> ")
        res.write("<input type='number' name='num1' > ")
        res.write("<h1> Enter Number 2</h1> ")
        res.write("<input type='number' name='num2' > ")
        res.write("<input type ='submit' > ")
        res.write("</form> ")
        res.end();
    }else if(req.url=='/result' && req.method=="POST"){
        res.write("Result page");
        const data=[]
        req.on("data",(chunk)=>{
            data.push(chunk)
        })
        req.on("end",()=>{
            let obj={};
            const some=Buffer.concat(data).toString()
            const body=new URLSearchParams(some)
             obj=Object.fromEntries(body)
            res.write(`The first Number is  ${obj.num1}`)
            res.write(`The second Number is  ${obj.num2}`)
            res.write(`The total sum is  ${parseFloat(obj.num1)+parseFloat(obj.num2)}`)
             res.end();
        })

    }
})
module.exports=calc