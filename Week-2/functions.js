////Function syntax:-
//function fun-name(argument){
//block code
//}

//Function declaration:-
// function square(x) {
//   return x * x;
// }
// console.log(square(10));

//Type of function:-
//1.Regular functionn:-
// function greeting(name) {
//   return `Hello,${name}!`;
// }
// console.log(greeting("Dinesh"));

//2.Arrow function:-
// const greeting = (name) => `Hello,${name}!`;
// console.log(greeting("Dinesh"));

//3.Anonymous function:-
// function greeting() {
//   setTimeout(function () {
//     console.log("this is a function!");
//   }, 100);
// }
// greeting();

// //Global variable:-
// let globalVar = "This is a global variable";
// function showGlobalVar() {
//   console.log(globalVar);
// }
// showGlobalVar();

//Parameters:-
// function showMessage(from, text) {
//   //arguments:from,text
//   console.log(from + ":" + text);
// }
// showMessage("hey!", "What's up");
// showMessage("listen", "how are you?");

//ternary operator & deafult parameters:-
// function showMessage(text) {
//   if (text === undefined) {
//     text = "empty message";
//   }
//   console.log(text);
// }
// showMessage();
// function showMessage(text) {
//   text = text || "empty";
// }

//Can you implement multiple occurrences of the return statement in a single function?
// function checkAge(age) {
//   if (age >= 18) {
//     return true;
//   } else {
//     return confirm("do you have permission from your parents?");
//   }
// }
// let age = prompt("how old are you", 20);
// if (checkAge(age)) {
//   console.log("access granted");
// } else {
//   console.log("access denied");
// }

//return statement with an empty value output:-Undefined;
// function doNothing() {
//   /*empty*/
// }
// console.log(doNothing() === undefined);
// function doNothing() {
//   return;
// }
// console.log(doNothing() === undefined);

//show prime numbers using a label(no seperation):-
// function showPrimes(n) {
//   nextPrime: for (let i = 2; i < n; i++) {
//     for (let j = 2; j < i; j++) {
//       if (i % j == 0) continue nextPrime;
//     }
//     console.log(i);
//   }
// }

//callback function:-
// function greeting(name) {
//   console.log(`hello,${name}!`);
// }
// function processUserInput(callback) {
//   let name = prompt("please enter your name.");
//   callback(name);
// }
// processUserInput(greeting);

//highn order function:-
// A higher-order function 'operate' that takes a function as an argument
// function operate(a, b, operation) {
//     return operation(a, b);
// }

// // Functions that can be passed as arguments
// function add(a, b) {
//     return a + b;
// }

// function multiply(a, b) {
//     return a * b;
// }

// console.log(operate(5, 3, add)); // Outputs: 8
// console.log(operate(5, 3, multiply)); // Outputs: 15

// //closure function:-
// function outerFunction(outerVariable) {
//     return function innerFunction(innerVariable) {
//         console.log('outerVariable:', outerVariable);
//         console.log('innerVariable:', innerVariable);
//     }
// }

// const newFunction = outerFunction('outside');
// newFunction('inside'); // Outputs: outerVariable: outside, innerVariable: inside

//"This" keyword:-
// Define an object
// const person = {
//   name: "John",
//   age: 30,
//   greet: function() {
//     console.log("Hello, my name is " + this.name + " and I am " + this.age + " years old.");
//   }
// };

// // Call the greet method
// person.greet();
/*--------------------------------------------------------------------------------------------------------------------*/
//Right-angled triangle:-
// let n = 7;
// for (let i = 1; i <= n; i++) {
//   console.log("*".repeat(i));
// }

//inverted right-angled triangle:-
// let n = 5;
// for (let i = n; i >= 1; i--) {
//   console.log("*".repeat(i));
// }

//sruare pattern:-
// let n = 5;
// for (let i = 0; i <  n; i++) {
//   console.log("*".repeat(n));
// }

//left-aligned triangle:-
// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row += "*";
//   }
//   console.log(row);
// }

//pyramid pattern:-
// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let row = "";
//   //print spaces brfore stars
//   for (let j = 1; j <= n; j++) {
//     row += "";
//   }
//   //print stars
//   for (let k = 1; k <= 2 * i - 1; k++) {
//     row += "*";
//   }
//   console.log(row);
// }

//inverted pyramid:-
// let n = 5;
// for (let i = n; i >= 1; i--) {
//   let spaces = ''.repeat(n - 1);
//   let stars = '*'.repeat(2 * i - 1);
//   console.log(spaces + stars);
// }

//diamond pattern:-
// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let spaces = "".repeat(n - i);
//   let stars = "*".repeat(2 * i - 1);
//   console.log(spaces + stars);
// } //upper part
// for (let i = n - 1; i >= 1; i--) {
//   let spaces = "".repeat(n - i);
//   let stars = "*".repeat(2 * i - 1);
//   console.log(spaces + stars);
// } //lower part

//hollow square:-
// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let row = "";
//   for (let j = 1; j <= n; j++) {
//     if (i === 1 || i === n || j === 1 || j === n) {
//       row += "*";
//     } else {
//       row += "";
//     }
//     }
//     console.log(row);
//   }

//hollow right-angled triangle:-
// let n = 5;
// for (let i = 1; i <= n; i++) {
//   if (i === 1 || i === n) {
//     console.log("*".repeat(i));
//   } else {
//     console.log("*" + "".repeat(i - 2) + "*");
//   }
// }

//hollow pyramid:-
// function hollowPyramid(n) {
//   for (let i = 1; i <= n; i++) {
//     let row = "";
//     for (let j = 1; j <= n - i; j++) {
//       row += "";
//     }
//     for (let k = 1; k <= 2 * i - 1; k++) {
//       if (k === 1 || k === 2 * i - 1 || i === n) {
//         row += "*";
//       } else {
//         row += "";
//       }
//     }
//     console.log(row);
//   }
// }
// hollowPyramid(5);

//butterfly pattern:-
// let n = 4;
// //upper part
// for (let i = 1; i <= n; i++) {
//   let stars = "*".repeat(i);
//   let spaces = "".repeat(2 * (n - i));
//   console.log(stars + spaces + stars);
// }
// //lower part
// for (let i = n; i >= 1; i--) {
//   let stars = "*".repeat(i);
//   let spaces = "".repeat(2 * (n - i));
//   console.log(stars + spaces + stars);
// }

//number pyramid :-
// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let spaces = "".repeat(n - i);
//   let ascending = "";
//   for (let j = 1; j <= i; j++) {
//     ascending += j;
//   }
//   let descending = "";
//   for (let j = i - 1; j >= 1; j--) {
//     descending += j;
//   }
//   console.log(spaces + ascending + descending);
// }

// test();
// function test() {
//   console.log("dinesh");
// }
// test();
// const test=()=>{
//     }

// function test(){
//     function test2(){
//         console.log(x);
//     }
//     return test2;
//     y=test();
//     y();
// }
// console.log(y)

