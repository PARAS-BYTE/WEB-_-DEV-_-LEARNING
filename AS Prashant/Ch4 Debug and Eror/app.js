const http=require("http")
const some=require("./some")

const server=http.createServer(some)

server.listen(3002)