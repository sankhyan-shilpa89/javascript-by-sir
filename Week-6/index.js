const fs = require("fs");
// //file write synchronous
// fs.writeFileSync('app.js','var a=90;');
// console.log('file write done');

//file write asynchronous
// fs.writeFile("app.js", "this is a file system", function (err) {
//   if (err) {
//     console.log("error occured", err);
//   }
//   console.log("file created successfully!");
// });
// console.log("after file write");
//or
// let data=fs.writeFile("./app.js", "Hello javascript!", err);
// console.log(data);
//file read synchronous:-
// let data=fs.readFileSync('app.js');
// console.log('Data of file is:',data.toString());
//or:-
// const result=fs.readFileSync("./app.js","utf-8");
// console.log(result);

//file read asynchronous:-
// fs.readFile("app.js", function (err, data) {
//   if (err) {
//     console.log("error occured", err);
//     return;
//   }
//   console.log("content of file is:", data.toString());
// });

//file append synchronous:-
//fs.appendFileSync("./app.js",`${Date.now()}Hey....`);

//file copy:-
//fs.cpSync("./app.js","./copy.txt");

//stat:-
// console.log(fs.statSync("./app.js"));

//make folder:-
let a=fs.mkdirSync("my-docs");
console.log(a);