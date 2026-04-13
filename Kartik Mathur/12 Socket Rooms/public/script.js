let cplusbtn = document.querySelector(".cplusbtn")
let javabtn = document.querySelector(".pythonbtn")
let pythonbtn = document.querySelector(".javabtn")

let socket = io()

cplusbtn.addEventListener("click", (ev) => {
    Array.from(document.querySelectorAll(".chatbox")).forEach(element => {
        if(element.getAttribute("id")=='cpp'){
            element.style.display='block'
        }else{
            element.style.display='none'
        }

    });
    socket.emit('subscribecpp',{
        socketId:socket.id
    })
})
document.querySelector(".sendcpp").addEventListener("click",ev=>{

    let inputval=document.querySelector("#messageInputcpp")
    socket.emit('messagecpp',{
        socketId:socket.id,
        msg :inputval.value
    })
    inputval.value=''
})
socket.on('messagecppbck',({msg,socketId})=>{
    let divelement=document.createElement("div")
    divelement.innerHTML=msg
    if(socketId==socket.id){
        divelement.classList.add("mine")
    }else{
        divelement.classList.add("others")
    }
    divelement.classList.add("message")
    document.querySelector("#cpp").append(divelement)
})

socket.on('newcppjoined',({msg})=>{
    console.log(msg)
})

javabtn.addEventListener("click", (ev) => {
    Array.from(document.querySelectorAll(".chatbox")).forEach(element => {
        if(element.getAttribute("id")=='java'){
            element.style.display='block'
        }else{
            element.style.display='none'
        }
        

    });
})
pythonbtn.addEventListener("click", (ev) => {
    Array.from(document.querySelectorAll(".chatbox")).forEach(element => {
        if(element.getAttribute("id")=='python'){
            element.style.display='block'
        }else{
            element.style.display='none'
        }

    });
})