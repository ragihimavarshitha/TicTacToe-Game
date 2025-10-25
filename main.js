// // console.log("Hii");
// // let name = prompt();
// // console.log(name);
// console.log("for of loop(strings): ")
// let str = "Apna College";
// for(let s of str) {
//     console.log(s);
// }
// console.log("for in loop(strings): ")
// for(let s in str) {
//     console.log(s); // gets only indices.
// }
// console.log("for in loop(strings): ")
// for(let s in str) {
//     console.log(str[s]);
// }
// arr1 = [1, 2, 3, 4, 5, 6];
// console.log("for in loop:");
// for(let val of arr1) {
//     console.log(val);
// }
// console.log("forEach loop:"); // forEach if a higher-order function, because it can take other function as parameter.
//                               // Higher-order function: a function which either takes another function as a parameter inside them, or they return another function as their output.
// arr1.forEach(function printVal(val) { // when a function is called inside a forEach loop, it is termed as "callback function"
//     console.log(val); 
// })
// arr2 = ["Bangalore","Pune", "Delhi", 'Hyderabad', "Chennai"];
// arr2.forEach((val_) => {
//     console.log(val_);
// });
// arr2.forEach((val, index) => { // 3 can be passed as parameters in forEach loop callback function. They are: value, index and the array itself. 
//     console.log(val.toUpperCase(), index);
// })
// // calculate square of each element in an array using forEach loop:
// arr3 = [1, 2, 3, 4, 5, 6];
// let square = (num) => {
//     console.log(num * num);
// }
// console.log("square of each num in arr3: ")
// arr3.forEach(square);

// // Very important array methods used in daily web-development:
// /* 
// 1. map(): It creates a new array using return stateme t
// syntax: arr.map(callBackFunc(value, index, array) => {
//         return xyz;
//     });
// 2. filter(): Creates a new array that give true for a condition / filter.
// syntax: let newArr = arr.filter((val) => {
//         return xyz;
//     });
// 3. reduce(): performs some operations and reduces the array into a single value. It returns that single value.
// syntax: arr.reduce((accumulator, currentValue) => {
//         return xyz;
//     });
//     ex:
//     console.log(arr3.reduce((prev, curr) => {
//             return prev > curr ? prev : curr;
//         }))
// */
// // console.log(arr3.filter((val) => {
// //     return val%2 === 0;
// // }));

// console.dir(document); // it gives the whole information about document
// console.dir(alert); // use dir to print any object


//  //                     DOM - Document Object Model

// let heading = document.getElementById("heading");
// console.dir(heading);
//  let selectFirstEle = document.querySelector("p"); // only for selecting first element
//  console.dir(selectFirstEle);
//  let selectAllEle = document.querySelectorAll("p"); // for selecting all elements
//  console.dir(selectAllEle);
//  // to select an / all element(s) with query selector, put '.' if it is a class, '#' if it is an ID.
// //  et selectFirstEle = document.querySelector(".p"); // for class
// //  console.dir(selectFirstEle);

let h2 = document.querySelector("h2");
console.dir(h2);
console.dir(h2.innerText);
h2.innerText = h2.innerText + " from Apna College students";
console.dir(h2.innerText);

let divs = document.querySelectorAll(".box");
for(let i=0; i<3; i++){
    divs[i].innerText = "new unique value " + (i+1); 
}
/* 
index = 1;
for(div of divs) {
    div.innerText = `new unique value ${index}`;
    index++;
} */
let div = document.querySelector("#third");
console.log(div);
div.style.backgroundColor = "beige";

// to insert element(s).
let btn = document.createElement("button");
console.log(btn);
btn.innerText = "Click";
div.append(btn); // adds at last of the "#third".
div.prepend(btn); // adds at starting of "#third".
div.before(btn); // to add button just before div "#third" starts/
div.after(btn); // to add button just after div ends "#third" ends;

let newHeading = document.createElement("h1");
newHeading.innerHTML = "<i>Hii, this is h1 heading</i>";
document.querySelector("body").prepend(newHeading);
// tto delete element(s).
btn.remove();
// Q). create a new button element. Give it a text "click me", backgroundColour of red and text color of white.
let newBtn = document.createElement("button");
newBtn.innerText = "click me";
newBtn.style.backgroundColor = "red";
newBtn.style.color = "white";
document.querySelector("body").prepend(newBtn);

// Events
div.onmouseover = () => {
    console.log("clicked"); // eventt handling
}
div.onmouseover = (e) => { // event object (e).
    console.log(e);
    console.log(e.type);
    console.log(e.target);
}
// event listeners
let div2 = document.querySelector("#first");
div2.addEventListener("click", () => {
    console.log("clicked");
})
let div3 = document.querySelector("#second");
div3.addEventListener("mouseover", (e) => {
    console.log("Mouse hovered");
})
const handler = () => {
    console.log("mouse hovered");
}
div3.addEventListener("mouseover", handler);
div3.removeEventListener("mouseover", handler); // to remove an event listener, first we need to store that function in any variable, then remove it (in future if necessary).

// Q). create a toggle. button that changes the screen to dark-mode when clicked & light-mode when clicked again.
let modeBtn = document.querySelector("#mode");
let currMode = "light";
let body = document.querySelector("body");
modeBtn.addEventListener("click", () => {
    if(currMode === "light") {
        currMode = "dark";
        body.classList.add("dark"); // by styling in CSS and accessing using classList in JS
        body.classList.remove("light");
    } else {
        currMode = "light";
        // document.querySelector("body").style.backgroundColor = "white";
        // document.querySelector("body").style.color = "black";
        body.classList.add("light");
        body.classList.remove("dark");
    }
})