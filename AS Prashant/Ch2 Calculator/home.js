const http=require("http")
const calc=require("./calculator")

const server=http.createServer(calc)
const port=3001
server.listen(port)