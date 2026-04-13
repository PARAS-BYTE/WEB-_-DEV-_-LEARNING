const { createServer } = require("http")
const epxress = require("express")
const app = epxress()
const path = require("path")
const httpserver = createServer(app)
const { Server } = require("socket.io")
const io = new Server(httpserver)

app.use(epxress.static(path.join(__dirname, "public")))

let usermap = {}

io.on('connection', (socket) => {

    socket.on(`newuser`, async ({ socketId, username }) => {
        // console.log(socketId, username)
        let allclientid = [...io.sockets.sockets.keys()]
        usermap[socket.id] = username
        let alluser = allclientid.map(ev => usermap[ev])
        alluser = alluser.filter(ev => ev)
        // console.log(alluser)
        socket.emit('useradded', {
            msg: "User Added Successfully",
            username: usermap[socket.id],
        })

        socket.broadcast.emit('update-det', ({
            msg: io.engine.clientsCount,
            username: usermap[socket.id]
        })) 
    })
    console.log(usermap[socket.id])
    socket.on(`newmessage`, ({ msg, socketId }) => {

        io.emit('rec-msg', {
            msg,
            socketId: socket.id,
            username: usermap[socket.id]
        })
    })
})

httpserver.listen(3001, (err) => {
    if (!err) console.log(`http://localhost:3001`)
})