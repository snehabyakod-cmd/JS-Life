//!BOM Methods

// 1.window.alert()

// window.alert("Logged in successfully")
// alert("hello")


// 2.window.confirm()

// let userinput=window.confirm("are you sure")
// console.log(userinput);

// 3.window.prompt()

// let data=window.prompt("Enter your name")
// console.log(data);

// 4.window.open()

// function handleClick(){
//     if(true){
//     window.open(
//         'https://www.google.com' ,
//         '_blank',
//         "width:400px,height:500px"
//     )
// }
// }

// 5.window.close()

// function handleClick(){
//     if(true){
//         window.close()
//     }
// }

 
//! location object

// console.log(location.href);
// console.log(location.pathname);
// console.log(location.host);
// console.log(location.hostname);
// console.log(location.port);

//  location.assign("https://www.google.com")

// function handleload(){
//     location.reload
// }


// ! History object

// function handleClick(){
//     console.log("hi");
//     // window.history.forward()
//     // history.go(2)
//     history.go(0)
    
// }


//! storage object

// 1.local storage

// let email = 'somu@gmail.com'
// let password = "dr5678u"
// localStorage.setItem(email,password)
// let gettingDatafromBrowser = localStorage.getItem('somu@gmail.com')
// console.log(localStorage.key(0));

// console.log(gettingDatafromBrowser);


// 2.session storage
localStorage.clear()
let email = 'somu@gmail.com'
 let password = "dr5678u"
 sessionStorage.setItem(email,password)
 let gettingDatafromBrowser = sessionStorage.getItem('somu@gmail.com')
 console.log(sessionStorage.key(0));

 console.log(gettingDatafromBrowser);
