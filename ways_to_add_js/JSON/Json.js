
//! Javascript object Notation

// let userInfo = {
//     "first_name":"somu",
//     "last_name":"raj",
//     "height":"189",
//     "age":"29",
//     "flag":"false"
// }
// console.log(typeof userInfo);


let userInfo = {
    first_name:"somu",
    last_name:'raj',
    height:189,
    age:29,
    flag:false
}

//! JSON.stringify() --> which helps us to convert javascript object to JSON data

let JSONData = JSON.stringify(userInfo)
console.log(JSONData);  //{"first_name":"somu","last_name":"raj","height":189,"age":29,"flag":false}
console.log(typeof JSONData);  //string
console.log(JSONData.first_name);  //undefined


//! JSON.parse()-->which hepls us to convert JSON Data to javascript object

let ConvertedData = JSON.parse(JSONData)
console.log(ConvertedData);
console.log(ConvertedData.first_name);




