//! Synchronous code execution

// console.log("program started");

// console.log("program mid");
// for (let i = 0; i < 10234; i++) {
//     console.log("loading....");
// }
// console.log("Dealing with impData");

// console.log("program ended");


//! Asynchronous code execution

// console.log("program started");
// console.log("program mid");
// function handlingData()
// {
//     // for(let i=0;i<102;i++)
//     // {
//     //     console.log("LOADING...");
        
//     // }
//     console.log("done with program");
    
// }
// setTimeout(handlingData,5000)

// console.log("Dealing with impDta");
// console.log("Program ended");


// Set interval

// console.log("program started");
// console.log("program mid");
// function handlingData()
// {
//     // for(let i=0;i<102;i++)
//     // {
//     //     console.log("LOADING...");
        
//     // }
//     console.log("done with program");
    
// }
// // setTimeout(handlingData,5000)

//  setInterval (handlingData,2000)
// console.log("Dealing with impDta");
// console.log("Program ended");

//! cleartimeout

// console.log("program started");
// console.log("program mid");
// function handlingData()
// {
//     // for(let i=0;i<102;i++)
//     // {
//     //     console.log("LOADING...");
        
//     // }
//     console.log("done with program");
    
// }
// clearTimeout(handlingData)
// setTimeout(handlingData,5000)

// //  setInterval (handlingData,2000)
// console.log("Dealing with impDta");
// console.log("Program ended");

//! clearInterval

console.log("program started");
console.log("program mid");
function handlingData()
{
    // for(let i=0;i<102;i++)
    // {
    //     console.log("LOADING...");
        
    // }
    console.log("done with program");
    
}
// clearTimeout(handlingData)
// setTimeout(handlingData,5000)

//  setInterval (handlingData,2000)

let interval = setInterval(()=>{
    console.log("program...");
    
},1000)

setTimeout(()=>{
    clearInterval(interval)
},5000)
console.log("Dealing with impData");
console.log("Program ended");
