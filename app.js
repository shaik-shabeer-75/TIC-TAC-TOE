
let boxs=document.querySelectorAll(".box");
let message=document.querySelector("#mess");
let mainmessage=document.querySelector(".main-mess")
let reset=document.querySelector(".reset")
let newgame=document.querySelectorAll(".new-game")

turno=true;

const winnerpatt=[[0,1,2],
[0,3,6],
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8]]

boxs.forEach((box)=>{
    console.log("box was clicked")
    box.addEventListener("click",()=>{
         console.log("box was clicked")
        if(turno){
            box.innerHTML="O";
            turno=false
        }
        else{
            box.innerHTML="X"
            turno=true
        }
        box.disabled=true;
        checkwinner();

    })
})


let showwinner=(par1)=>{
    message.innerHTML=`Congragulation winner ${par1}`;
    mainmessage.classList.remove("hide")
    disabled();


}

let notwinner=()=>{
       message.innerHTML=`Nobody Wins`; 
        mainmessage.classList.remove("hide")
}

let disabled=()=>{
    for(let box of boxs){
        box.disabled=true
    }
}

let enable=()=>{
    for(let box of boxs){
        box.disabled=false;
           box.innerHTML="";
    }

}

let checkwinner=()=>{
    let winnerfound=false
    for(let i of winnerpatt){
        // console.log(i[0],i[1],i[2])
       let par1=boxs[i[0]].innerText
       let par2=boxs[i[1]].innerText
       let par3=boxs[i[2]].innerText
if(par1!=="" && par2!=="" && par3!==""){
    if(par1===par2 && par2 ===par3){
      showwinner(par1);
       winnerfound=true;
       break;



    }
   

       
    }
}

let allfill=[...boxs].every((empty)=>{
    return empty.innerHTML !==""
}

)

if(allfill && !winnerfound){
    notwinner();
    disabled();
}

}



const resetbutton=()=>{
    turno=true;
    enable();
    mainmessage.classList.add("hide")
 

}

for(let i of newgame){
    i.addEventListener("click",resetbutton)
}

reset.addEventListener("click",resetbutton)


