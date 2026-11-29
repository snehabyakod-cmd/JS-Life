// let myPromise=new Promise((resolve,reject)=>{
//     console.log("I am inside executor function");
//     // resolve("Data is received")
//     reject("Data is not received😄")
// })
// console.log(myPromise);

//! Handling promise
//! we have two ways to handle promise

//1.Traditional Way(.then() and .catch()

// myPromise.then((data)=>{
//     console.log(data);
    
// }).catch((err)=>{
//     console.log(err);
    
// })


//!Creating promise

// let myPromise = new Promise((resolve, reject) => {
//     console.log("I am inside executor function");
//     // resolve("Data is received")
//     reject("Data is not received")
// })
// // console.log(myPromise);
// //!Handling promise
// //!we have two ways to handle promise


// //!1.Tradition way(.then() and .catch())
// // myPromise.then((data)=>{
// //     console.log(data);

// // }).catch((err)=>{
// //     console.log(err);

// // })

// //!Modern way(async and await)
// //! to handle success and failure state we use try and catch()
// async function HandlingMyownPromise() {
//     // console.log(myPromise);
//     // let result= await myPromise
//     // console.log(result);
//     try {
//         let result = await myPromise
//         console.log(result);
//     } catch (err) {
//         console.log(err);
//     }
// }
// HandlingMyownPromise()
// let Thumb=true;
// let myPromise= new Promise((resolve,reject)=>{

//     console.log("Thumb is created");
//     if(Thumb==true){
//     resolve("Thumb is true")}
//     else{
//     reject("Thumb is false")
//     }
// })
// async function checkThumb() {
//     console.log(myPromise);
//     try{
//     let result= await myPromise
//     console.log(result);
//     }catch(err){
//         console.log(err);

//     }
// }
// checkThumb()


//!!cafe


// function orderfood(calback) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Food is Ordered");
//             resolve()
//         }, 2000)
//     })
// }

// function preparefood(calback) {
//     return new Promise((resolve) => {

//         setTimeout(() => {
//             console.log("Food is prepared");
//             resolve()
//         }, 2000)
//     })
// }


// function payment(calback) {
//     return new Promise((resolve) => {

//         setTimeout(() => {
//             console.log("Payment is done👍");
//             resolve()
//         }, 2000)
//     })
// }

// function takeAway(calback) {
//     return new Promise((resolve) => {

//         setTimeout(() => {
//             console.log("Food is ready to Takeaway");
//             resolve()
//         }, 2000)
//     })
// }


//!callback
// orderfood(() => {
//     preparefood(() => {
//         takeAway(() => {
//             payment(() => {
//                 console.log("Enjoy your food😍");
//             })
//         })
//     })
// })

//!Traditional way to handle callback hell  

// orderfood().then(()=>{
//     return preparefood()
// }).then(()=>{
//     return takeAway()
// }).then(()=>{
//     console.log("Enjoy");

// })

//!Modern way to handle callback hell  

async function Handlingdata() {
    await orderfood()
    await preparefood()
    await takeAway()

    console.log("Enjoy your food");
    
}
Handlingdata()