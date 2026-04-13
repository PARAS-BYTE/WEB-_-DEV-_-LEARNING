const fs=require("fs")

fs.writeFile("output.txt","Mydata ",(err)=>{
    if(err)console.log("Eroro ");
    else console.log("Nothing ")
})


