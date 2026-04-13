const http=require("http");
const fs=require("fs")
const reqhandler=require("./user")
// const { json } = require("stream/consumers");

const server=http.createServer(reqhandler)

const port=3001;
server.listen(port)