const btn=document.querySelector("button")

function updatetodo(todos){
    // let div=document.createElement("div")
   let ul= document.querySelector(".tasklist")
   ul.innerHTML='';
    todos.forEach((element,ind) => {
        let li=document.createElement("li");
        li.innerHTML=` ${ind+1} :  ${element.task}`
        let bu=document.createElement("button")
        bu.classList.add("delr")
        bu.innerHTML='X'
        let bu2=document.createElement("button")
        bu2.classList.add("incr")
        bu2.innerHTML='Down'
        let bu3=document.createElement("button")
        bu3.classList.add("incr")
        bu3.innerHTML='UP'
        bu2.addEventListener("click",()=>inc(element.id))
        bu.addEventListener("click",()=>del(element.id))
        bu3.addEventListener("click",()=>dec(element.id))
        li.appendChild(bu3)
        li.appendChild(bu2)
        li.appendChild(bu)
        ul.appendChild(li)
    });
}
async function dec(id){
    let {data}=await axios.get(`/derease?id=${id}`)
    updatetodo(data)
}

async function inc(id){
    let {data}=await axios.get(`/increase?id=${id}`)
    updatetodo(data)
}

async function del(id){
    let {data}=await axios.get(`/deletetodo?id=${id}`)
    updatetodo(data)
}


btn.addEventListener('click',async (ev)=>{
    ev.preventDefault()
    try{
        let{data}=await axios.get(`/getlist?task=${document.querySelector("input").value}`)
        // console.log(data)
        updatetodo(data)
    }catch(err){
        console.log("Err ",err)
    }
})

async  function intialload(){
    try{
        let {data}=await axios.get(`/todos`)
        updatetodo(data)
    }catch(err){
        console.log(err)
        // alert(err.msg)
    }
}
intialload()
