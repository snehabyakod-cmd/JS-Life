//! Spread and Rest

//& (...)

//! array,object,function

//! copy the data

// let array = ['somu','rani','ramu','raju']
// let CoppiedArray = [...array]
// CoppiedArray.push('XYZ')
// console.log(CoppiedArray);
// console.log(array);


// let array = ['somu','rani','ramu','raju']
// let CoppiedArray = array
// console.log("Before adding");
// console.log(CoppiedArray);
// console.log(array);
// CoppiedArray.push('sneha')
// console.log("After adding");
// console.log(CoppiedArray);
// console.log(array);


//! Combine multiple array

// let arr1 = ["rani","sonu"]
// let arr2 = ["raja","ramu"]
// let NewMergedArray = [...arr1,...arr2]
// console.log(NewMergedArray);

//! updating array

// let arr1 = ["rani","raja"]
// let updArray = [...arr1,...'flag']
// console.log(updArray);


//! min and max

// let array =[1,2,3,4,5]
// console.log(Math.min(...array));


//~ using spread with object

// let Info1 = {
//     name:"somu",
//     age:80,
// }
// let Info2 = {
//     name:"rani",
//     age:30,
// }
// let newObj = {...Info1,...Info2}
// console.log(newObj);


//! spread with function

// function addition(a,b,c,d,e){
//     let result = a+b+c+d+e
//     console.log(result);
    
// }
// let marks = [20,50,80,90,68]
// addition(marks[0],marks[1],marks[2],marks[3],marks[4])
// addition(...marks)


//! spread with string

// let str ='javascript'
// console.log(...str);
// console.log([...str]);


//! Rest -->

// function addition(name,L_name,...marks){
    
//     console.log(name);
//     console.log(L_name);
//     console.log(marks);   
// }
// let marks = [20,50,80,90,68]
// addition("somu",'NA',80,90,20)


//! rest in array

// let array = [1,2,3,3,4,5885,3883,30]
// let [num1,num2,...others] = array
// console.log(...others);


//! rest in object

// let array = ["somu","rani","raja","ramu"]
// let [num1,num2,...others] = array
// console.log(...others);

