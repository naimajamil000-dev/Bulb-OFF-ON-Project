let pic = document.querySelector("#img") ;
let btnOn = document.querySelector("#btnOn")
let btnOff = document.querySelector("#btnOff")
console.log(pic.src)
console.log(btnOn)
console.log(btnOff)


//ButtOn ON :-

btnOn.addEventListener("click" ,() =>{
    console.log("clcik")
   console.log( pic.src.includes("./bulboff.png"))
    pic.src.includes("./bulboff.png") 
    pic.src = "./bulbon.png"
})

// //Button OFF:-

btnOff.addEventListener("click", ()=>{
     console.log("clcik")
     console.log(pic.src);
     pic.src = "./bulboff.png"
})
