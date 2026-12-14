// console.log("Hello Events");

//! Handling Events

//1.inline event handling
// function handlingClick(){
//     console.log("I am your boss");
    
// }

//~ 2.Assinging event property

// let btn = document.getElementById('btn')
// btn.onclick = function print(){
//     console.log("Hello js");
    
// }

//~ 3.AddEventListern

let btn = document.getElementById('btn')
// btn.addEventListener(eventName,ActionToBeTaken(function))
btn.addEventListener("mouseenter",function(){
    console.log("Mouse entered");
    
})