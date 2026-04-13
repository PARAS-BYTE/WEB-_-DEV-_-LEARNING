let data=[];
const rootdir=require("../utils/pathutil")
const fs=require("fs");
let path = require("path");

module.exports=class todolist{
    constructor(task){
        this.task=task;
    }
    save(){
        data.push(this)
        console.log(data)
        const paths=path.join(rootdir,"data","file.json")
        // const paths=path.join(rootdir,"data","file.json")
        fs.writeFile(paths,JSON.stringify(data),(err)=>{
            if(!err) console.log("Written succesfully")
            })
    }
    
    static fetchall(){
        // fetching data from teh file 
        const paths=path.join(rootdir,"data","file.json")
        fs.readFile(paths,(err,srti)=>{
            if(!err){
             data=JSON.parse(srti);
            }

        })
        return data;

    }
    static del(){
        data=[];
             const paths=path.join(rootdir,"data","file.json")
        // const paths=path.join(rootdir,"data","file.json")
        fs.writeFile(paths,JSON.stringify(data),(err)=>{
            if(!err) console.log("Written succesfully")
            }) 
        
    }
}