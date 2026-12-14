// let btn =  document.getElementsByTagName('button')[0]
// function handlingClick(){
//     console.log("Hello");

// }

//! Event object --> pointer object

// btn.addEventListener('click',function(e){
//     console.log(e.target.innerText);

// })
// btn.addEventListener('click',handlingClick)


//* handling form


let inputField = document.getElementById("input");

inputField.addEventListener("change", handlingInput);

let inputValue = "";

function handlingInput(e) {
    inputValue = e.target.value;
}

let btn = document.getElementsByTagName("button")[0];

btn.addEventListener("click", handlingClick);

function handlingClick(e) {
    e.preventDefault();


    //! create new image element


    let img = document.createElement("img");

    img.setAttribute("src", inputValue);
    img.setAttribute("alt", "PandaImage");

    // Styling Image
    img.style.width = "100px";
    img.style.height = "100px";
    img.style.borderRadius = "50%";

    console.log("hi");

    document.body.append(img);
}



