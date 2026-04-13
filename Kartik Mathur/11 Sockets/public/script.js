let socket = io()
document.querySelector(".login-btn").addEventListener("click", () => {
    let username = document.querySelector(".login input").value
    if (username.trim().length > 0) {
        socket.emit('newuser', {
            socketId: socket.id,
            username,
        })
    } else {
        alert('Enter Your User Name Properly')
    }
})

function addmsg() {
    let msg = document.querySelector(".msg")
    if (msg.value.trim().length > 0) {
        socket.emit('newmessage', {
            msg: msg.value,
            socketId: socket.id
        })
        msg.value = ''
    } else {
        alert('Enter Message first !')
    }
}
document.querySelector(".msg").addEventListener("keydown", (ev) => {
    if (ev.key == 'Enter') {
        addmsg()
    }
})


socket.on('useradded', ({ msg, username }) => {
    console.log(`New User Joined ${msg} and with ${username}`)
    document.querySelector(".chatbox").style.display = 'block'
    document.querySelector(".login").style.display = 'none'
    document.querySelector(".name-panel").innerHTML = username

})
socket.on(`update-det`, ({ msg ,username}) => {
    let mainparent = document.querySelector(".chat-main-box")
    let divtoadd = document.createElement("div")
    divtoadd.classList.add("message")   
    divtoadd.classList.add("received")
    divtoadd.innerHTML = `${username} Has Currently Joined the Chat !`
    mainparent.append(divtoadd)
    document.querySelector(".totaluser").innerHTML=`Total Current Active User's Now : ${msg}`
})
socket.on('leave', ({ msg }) => {
    let mainparent = document.querySelector(".chat-main-box")
    let divtoadd = document.createElement("div")
    divtoadd.classList.add("message")
    divtoadd.classList.add("received")
    divtoadd.innerHTML = msg

    mainparent.append(divtoadd)
})

document.querySelector(".send-btn").addEventListener("click", (ev) => {
    addmsg()
})

socket.on('rec-msg', ({ msg, username, socketId }) => {
    let mainparent = document.querySelector(".chat-main-box")
    let divtoadd = document.createElement("div")
    divtoadd.classList.add("message")
    if (socketId == socket.id) {
        divtoadd.classList.add("sent")
        divtoadd.innerHTML = `${msg}`
    } else {
        divtoadd.classList.add("received")
        divtoadd.innerHTML = `${username} : ${msg}`
    }
    mainparent.append(divtoadd)
})