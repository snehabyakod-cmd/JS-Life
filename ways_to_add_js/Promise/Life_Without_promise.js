//! cafe

function orderfood(callback){
    setTimeout(() => {
        console.log("food is ordered");
        callback()
    },2000);
}

function preparefood(callback){
    setTimeout(() => {
        console.log("food is prepared");
        callback()
    },2000);
}

function takeAway(callback){
    setTimeout(() => {
        console.log("food is ready to takeaway");
        callback()
    },2000);
}

function payment(callback){
    setTimeout(() =>{
        console.log("Payment is done👍");
        callback()
        
    })
}


orderfood(()=>{
    preparefood(()=>{
        takeAway(()=>{
            payment(()=>{
            console.log("Enjoy your food😍");
            })
        })

    })
})