const path = require("path")
const { nanoid } = require("nanoid")
const fs=require("fs/promises")



exports.showpage = (req, res, next) => {

    res.sendFile("index.html")
}

let data = [];

async function reqdfile(){
    try{

     let some=await   fs.readFile(path.join(__dirname,"../","data","todo.json"),{
            encoding:"utf-8"
        })
        console.log("Our Data is",some)
        data=JSON.parse(some)
    }catch(err){
        console.log("Eror Occured ",err)
    }
}
reqdfile()
exports.todos = (req, res, next) => {
    changedata()
    res.send(data)
}

exports.getlist = (req, res, next) => {
    const { task } = req.query;
    if (!data.includes(task)) data.push({ task, id: nanoid() })
    res.redirect("/todos")
}
exports.deletetodo = (req, res, next) => {
    const { id } = req.query;
    data = data.filter(d => d.id != id);
    res.redirect("/todos")
}

exports.increasepr = (req, res, next) => {
    const { id } = req.query;
    for(let i=0;i<data.length-1;i++){
        if(data[i].id==id){
            let some=data[i];
            data[i]=data[i+1];
            data[i+1]=some;
            break;
        }
    }

    res.redirect("/todos")
}

exports.decreasepr=(req,res,next)=>{
    const {id}=req.query;
    for(let i=1;i<data.length;i++){
        if(data[i].id==id){
            let some=data[i];
            data[i]=data[i-1];
            data[i-1]=some;
            break;
        }
    }
    res.redirect("/todos")
}


async function changedata(){
    console.log("Got here ")
    fs.writeFile(path.join(__dirname,"../","data","todo.json"),JSON.stringify(data))
    .then((res)=>{
        console.log("Done with no eror,written with anything")
    }).catch((err)=>{
        console.log("Got the eror",err)
    })

}