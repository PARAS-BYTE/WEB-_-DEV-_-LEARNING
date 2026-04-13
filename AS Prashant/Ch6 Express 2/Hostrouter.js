const exrpess=require("express")

const path=require("path")
const hostrouter=exrpess.Router()

const rootdir=require("./utils/pathutil")

hostrouter.get("/addhome", (req, res, next) => {
    res.sendFile(path.join(rootdir,"views/host.html"))
   
})
hostrouter.post("/addhome", (req, res, next) => {
    res.sendFile(path.join(rootdir,"views/success.html"))
})

module.exports=hostrouter