const {Schema}=require("mongoose")

const gallerySchema=new Schema({
    url :{
        type:String,
        required:true,
    },
    name:String,
    description:String,
})
module.exports=require("mongoose").model("Galler",gallerySchema)