// fake database
const fs=require("fs")
const rootdir=require("../utils/pathutil")
const path= require("path")
const { json } = require("stream/consumers")
let data=[]
module.exports=class home{
    constructor(name,address,rate,image){
        this.name=name;
        this.address=address
        this.rate=rate
        this.image=image
    }    
    save(){
        home.fetchall((data)=>{

            data.push(this)
            const paths= path.join(rootdir,"file.json")
            fs.writeFile(paths,JSON.stringify(data),(err)=>{
                console.log(err)
            })
        })
        // console.log("Data centric at page homs.jse ",data)
    }
    static fetchall(cb){
        const pats=path.join(rootdir,"file.json")
        fs.readFile(pats,(err,rdata)=>{
           if(!err)data=JSON.parse(rdata)
        })
        cb(data)
    }
}