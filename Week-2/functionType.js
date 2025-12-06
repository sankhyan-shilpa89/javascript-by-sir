// 1. Function declaration
// 2. Function Expression
// 3. Arrow Function
// 4. IIFE Function
// 5. Async Function
// 6. Generator Function
// 7. Async Generator Function

//  Function Expression
// const sum = function (a, b) {
//   return a + b;
// };

// const c = sum(5, 6);
// console.log(c);

// let divide = function (a, b) {
//   return a / b;
// };
// const result = divide(78, 5);
// console.log(result);

//Arrow function:-
// let sayHello = (name) => "Hello" + name;
// console.log(sayHello("js"));

//function expression
// let sayHello = function (name) {
//   return "hello" + name;
// };
// console.log(sayHello("js"));

// Arrow Function

// const sum= (a,b)=>{
//     return a+b;
// }
// const c = sum(5,69)

// IIFE Function

// const c = (function (a, b) {
//   return a + b;
// })(5, 6);
// const c = ((a, b) =>{
//   return a + b;
// })(5, 6);
// console.log(c);

//Rest operator(...):-
// function test(a,b,...c){
//     console.log(a,b,c);
// }
// test(2,3,4,6,89,90);

// function test(...c){
// console.log(c);
// }
// test(4,5,6,7,89);

//callback function:-
// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }
// calculator(1,2,(a,b)=>{
//     console.log(a+b);
// });

//example (use of setTimeOut):-
// const hello=()=>{
//     console.log("hello");
// }
// setTimeout(hello,5000);

//hoisting:-
// console.log(a);
// greet();
// function greet() {
//   console.log("js");
// }
// var a=9;//declaration hoisted to the top but initailization is not
// console.log(a);

//Closure:-
// msg = "Notebook";
// function hello() {
//   let msg = "Mobile";
//   {
//     let msg = "Laptop";
//     console.log("hello:" + msg);
//   }
//   let a=function hello2(){
//     console.log("this is a"+msg);
//   }
//   return a;
// }
// let a = hello2();
// a();

// function init(){
//     var name="Dinesh";//name is a local variable created by init
//     function displayName(){//displayName is the inner function,a closure
//         console.log(name);//use variable declared in the parent function
//     }
//     return displayName;
// }
// let c=init();
// c();

// function returnFunc() {
//   const x = () => {
//     // let a = 1;
//     console.log(a);
//     const y = () => {
//     //    let a = 7;
//       console.log(a);
//       const z = () => {
//         //  let a = 9;
//         console.log(a);
//       };
//       z();
//     }
//     a=99999999
//     y();
//   };
//   return x;
// }
// let a = returnFunc();
// a();

//this():-
// const user = {
//   username: "dinesh",
//   price: 900,
//   welcomeMessage: function () {
//     console.log(`${this.username},welcome to my website`);
//     console.log(this);
//   },
// };
// // user.welcomeMessage();
// // user.username = "shilpa";
// // user.welcomeMessage();
// console.log(this);

// function coffee() {
//   let username = "shilpa";
//   console.log(this.username);
// }
// coffee();

// const coffee = function () {
//   let username = "shilpa";
//   console.log(this.username);
// };
// coffee();
