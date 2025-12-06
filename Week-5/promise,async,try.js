//Synchronous:-the code runs in a particular sequence of instructions given in the program.each instruction waits for the previous instruction to complete its execution.
// console.log("one");
// console.log("two");
// console.log("three");

//Asynchronous:-due to synchronous programming,sometimes imp instructions get blocked due to some previous instructions,which caused a delay in the UI.Asynchronous code execution allows to execute next instructions immediately and does't block the flow.
// function hello(){
//     console.log("hello");
// }
// setTimeout(hello,5000);
//Or:-
// setTimeout(() => {
//   console.log("hello");
// }, 2000);

// console.log("one");
// console.log("two");
// setTimeout(() => {
//   console.log("hello");
// }, 2000);
// console.log("three");
// console.log("four");

//Callbacks:-is a function passed as an argument to another function.
// function sum(a, b) {
//   console.log(a + b);
// }
// function calculator(a, b, sumCallback) {
//   sumCallback(a, b);
// }
// calculator(89, 78, sum);

// const hello=()=>{
//     console.log("hello");
// }
// setTimeout(hello,6000);

//Callback Hell:-nested callbacks stacked below one another forming a pyramid structure.(pyramid of Doom).this style of programming becomes difficult to understand and manage.
// function getData(dataId, getNextDats) {
//   setTimeout(() => {
//     console.log("data", dataId);
//     if (getNextDats) {
//       getNextDats();
//     }
//   }, 2000);
// }
// getData(1, () => {
//   getData(2, () => {
//     getData(3);
//   });
// });

//Promises:-is for "eventual" completion of task.it is an object in JS.It is a solution to callback hell.
//1)Pending:-the result is undefined.
//2)Resolved:-the result is a value(fulfilled).
//3)Rejected:-the result is an error object.
// let promise = new Promise((resolve, reject) => {
//   console.log("hello");
//   resolve("success");
//   reject("some error");
// });

// function getData(dataId, getNextDats) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       resolve("success");
//       if (getNextDats) {
//         getNextDats();
//       }
//     }, 5000);
//   });
// }

//.then():-used for fullfilled or resolved.
// const getPromise = () => {
//   return new Promise((resolve, reject) => {
//     console.log("it is a promise");
//     resolve("123");
//   });
// };
// let promise = getPromise();
// promise.then(() => {
//   console.log("promise fulfilled",res);
// });

//.catch():-used to rejected or error.
// const getPromise = () => {
//   return new Promise((resolve, reject) => {
//     console.log("it is a promise");
//     reject("error");
//   });
// };
// let promise = getPromise();
// promise.catch(() => {
//   console.log("rejected",err);
// });

// function asyncFunc1() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data1");
//       resolve("success ");
//     }, 3000);
//   });
// }
// function asyncFunc2() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data2");
//       resolve("success ");
//     }, 5000);
//   });
// }
// console.log("fetching data1....");
// asyncFunc1().then((res) => {
//   console.log(res);
// });
// console.log("fetching data2....");
// asyncFunc2().then((res) => {
//   console.log(res);
// });

//Promise Chain:-
// function getData(dataId, getNextDats) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       resolve("success");
//       if (getNextDats) {
//         getNextDats();
//       }
//     }, 5000);
//   });
// }
// getData(1).then((res) => {
//   console.log(res);
//   getData(2).then((res) => {
//     console.log(res);
//   });
// });
//Or:-
// getData(1)
//   .then((res) => {
//     return getData(2);
//   })
//   .then((res) => {
//     console.log(res);
//   });

//Async-Await:-async function always returns a promise.await pauses the execution of its surrounding async function until the promise is settled.
// async function hello() {
//   console.log("hello");
// }

// function api() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("weather data");
//       resolve(200);
//     }, 2000);
//   });
// }
// async function getWeatherData() {
//   await api(); //1st
//   await api(); //2nd
// }

//Async-await:-
// function getData(dataId) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       resolve("success");
//     }, 2000);
//   });
// }
// async function getAllData() {
//   console.log("getting data1....");
//   await getAllData(1);
//   console.log("getting data2....");
//   await getAllData(2);
//   console.log("getting data3....");
//   await getAllData(3);
// }

//IIFE:-immediately invoked function expression.it is a function that is called immediately as soon as it is defined.
// async function getAllData() {
//   console.log("getting data1....");
//   await getAllData(1);
//   console.log("getting data2....");
//   await getAllData(2);
//   console.log("getting data3....");
//   await getAllData(3);
// }

// (async function () {
//   console.log("getting data1....");
//   await getAllData(1);
//   console.log("getting data2....");
//   await getAllData(2);
//   console.log("getting data3....");
//   await getAllData(3);
// })();
