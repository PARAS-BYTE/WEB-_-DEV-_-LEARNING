// fake database
const {nanoid}=require("nanoid")
const fs=require("fs")
const rootdir=require("../utils/pathutil")
const path= require("path")
const { json } = require("stream/consumers")
let data=[]
const paths= path.join(rootdir,"file.json")
module.exports=class home{
    constructor(name,address,rate,image){
        this.name=name;
        this.address=address
        this.rate=rate
        this.image=image
    }    
    save(){
        this.id=nanoid()
        home.fetchall((data)=>{

            data.push(this)
            fs.writeFile(paths,JSON.stringify(data),(err)=>{
                console.log(err)
            })
        })
        // console.log("Data centric at page homs.jse ",data)
    }
    static fetchall(cb){
     
        fs.readFile(paths,(err,rdata)=>{
           if(!err)data=JSON.parse(rdata)
        })
        cb(data)
    }
    static findbyid(homeid,callback){
        this.fetchall((homes)=>{
           const myhome= homes.find(d=>d.id==homeid)
           callback(myhome)
        })
    }
    
}