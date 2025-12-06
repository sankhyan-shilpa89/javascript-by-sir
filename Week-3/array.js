//Array:-
// const apps=["WhatsApp","YouTube","LinkedIn","Phone"];
// console.log(apps[0]);

//Create an array:-
// let arr1=[];
// let arr2=new Array(1,2,3);
// let arr3=["a","b","c"];
// console.log(arr3);

//Read an array:-
// const apps = ["WhatsApp", "YouTube", "LinkedIn", "Phone"];
// console.log(apps[3]);
// apps.forEach(apps=>console.log(apps));

//Update an array:-
// let list1 = ["A", "B", "C"];
// const list2=list1.map((item,i)=>i===1?"B updated":item);

//Delete an array:-
// let list1 = ["A", "B", "C"];
// const list3=list1.filter((_,i)=>i!==1);

//Array Function or methods:-
//1. Array length():-
// let mobile = ["vivo", "techno", "iphone", "poco"];
// console.log(mobile.length);

//2.Array toString:-
// let vegetable = ["potato", "tomato", "beans"];
// const str1 = [vegetable.toString];
// console.log(vegetable);

// let arr = ["a", "b", "c", "d", "e"];
// console.log([arr.toString()]);

//3.Array.at:-
// const fruits = ["Apple", "Mango", "Graps", "Pears"];
// console.log(fruits.at(0));
// fruits.push("Orange");
// console.log(fruits);
// console.log(fruits.at(-1));

//4.Array.join:-
// let name = ["shilpa", "sankhyan"];
// console.log(name.join());

// let sentence = ["This"," ", "is"," ", "my"," ", "laptop"];
// console.log(sentence.join(""));

//5.Array.pop:-
// const fruits = ["Apple", "Mango", "Graps", "Pears"];
// console.log(fruits.pop());

// let arr = [1, 2, 3, 4, 5];
// let popped = arr.pop();
// console.log(arr.pop());
// console.log(arr);
// console.log(popped);

//6.Array.push:-
// const fruits = ["Apple", "Mango", "Graps", "Pears"];
// const fruits1 = fruits.push("Banana");
// console.log(fruits.push());
// console.log(fruits);

// let number = [1, 2, 3, 4];
// number.push(4, 5, 6, 7);
// console.log(number);
// console.log(number.push);//[Function:push]

//7.Array.shift:-
// const fruits = ["Apple", "Mango", "Graps", "Pears"];
// const arr = fruits.shift();
// console.log(arr);
// console.log(fruits);

// let arr = [1,2,3];
// console.log(arr.shift());
// console.log(arr);

//8.Array.unshift:-
// const fruits = ["Apple", "Mango", "Graps", "Pears"];
// const arr = fruits.unshift(["banana"]);
// console.log(arr);
// console.log(fruits);

//9.Array.delete:-
// const fruits = ["Apple", "Mango", "Graps", "Pears"];
// delete fruits[2];
// console.log(fruits);
// console.log(fruits.length);

//10.Array.concat:-
// let words = ["S", "h", "i", "l", "p", "a"];
// let words1 = ["D", "i", "n", "e", "s", "h"];
// let c = words.concat(words1);
// console.log(c);
// console.log(words);
// console.log(words1);

//11.Array.copyWithin:-
//let arr = ["a", "b", "c", "d"];
// arr.copyWithin(0, 2, 3);
// console.log(arr);

// let b = [1, 2, 3, 4, 5];
// b.copyWithin(2);
// console.log(b);

// let a = [5, 6, 7, 8, 9];
// a.copyWithin(3);
// console.log(a);

//12.Array.flat:-
// const a = [1, 2, 3, 4, [5, 6]];
// console.log(a.flat());

// const b = [1, 2, 3, 4, [5, 6, [7, 9, 0]]];
// console.log(b.flat());

// const nested = [1, 2, 3, 4, [5, 6, [6, 8], [9]]];
// console.log(nested.flat(Infinity));

//13.Array.slice:-
// const fruits = ["banana", "mango", "apple", "graps"];
// const abc = fruits.slice(1, 3);
// console.log(abc);
// console.log(fruits);

// let arr1 = [1, 2, 3, 4, 5];
// let arr2 = arr1.slice(1, 4);
// console.log(arr1);
// console.log(arr2);

//14.Array.splice:-
// const fruits = ["banana", "mango", "apple", "graps"];
// const removed = fruits.splice(1, 3);
// console.log(fruits);
// console.log(removed);

// let arr = ["jan", "march", "april"];
// arr.splice(1, 0, "feb");
// console.log(arr);

//15.Array.spliced:-
// const months = ["jan", "march", "april", "may"];
// //insert at index 1:-
// const m2 = months.toSpliced(1, 0, "feb");
// //remove two elements from index 2:-
// const m3 = m2.toSpliced(2, 2);
// //replace element at index 1 with two new ones:-
// const m4 = m3.toSpliced(1, 1, "feb", "march");
// //original array remains unchanged:-
// console.log(months);

//16.Array.find:-
// const numbers = [1, 2, 3, 4, 5, 78];
// const found = numbers.find(n => n > 10);
// console.log(found);

//17.Array.findIndex:-
// const arr1 = [1, 2, 3, 4, 5];
// const isLargerNumber = (element) => element > 13;
// console.log(arr1.findIndex(isLargerNumber));

//18.Array.includes:-
// const nums = [1, 2, 3, 4, 5];
// console.log(nums.includes(6));
// console.log(nums.includes(1));
// //starting at a specific index:-
// console.log(nums.includes(2, 2));
// const arr = [1, 2, NaN];
// console.log(arr.includes(NaN));

//19.Array.map():-
// const nums = [1, 2, 3, 4];
// const doubled = nums.map((n) => n * 8);
// console.log(doubled);

// const arr = [2, 3, 4, 5, 6];
// const keyVals = arr.map((val, idx) => ({ key: idx, value: val * val }));
// console.log(keyVals);

//print a number using map():-
// a = [1, 2, 3, 4, 5, 6];
// c=a.map((v)=>(a));
// console.log(a);

//print square root of an array:-
// a = [1,4,9,16,25,625];
// c = a.map((v) => Math.sqrt(v));
//console.log(c);

//print even number of an array:-
// a = [1, 2, 3, 4, 5, 6];
// let evenNumbers = a.map(function (a) {
//   return a % 2 === 0;
// });
// console.log(evenNumbers);

//Q.print an array  to numbers,square,evenNumbers,isPrime,isNegative,divisible by 5,square-root:-
// let a = [1, 2, 3, 4, 5, 6];
// c = a.map((v) => {
//   let isPrime = true;
//   if (v <= 1) isPrime = false;
//   else {
//     for (let i = 2; i <= Math.sqrt(v); i++) {
//       if (v % i === 0) {
//         isPrime = false;
//         break;
//       }
//     }
//   }
//   return {
//     Number: v,
//     sruare: v ** 2,
//     isEven: v % 2 === 0,
//     isPrime: isPrime,
//     isNegative: v < 0,
//     divisibleBy5: v % 5 === 0,
//   };
// });
// console.log(c);
//Or
// let n = [1, 2, 3, 4, 5];
// const isPrime = (v) => {
//   if (v <= 1) return false;
//   for (let i = 2; i * i <= v; i++) {
//     if (v % i === 0) return false;
//   }
//   return true;
// };
// c = n.map((v) => {
//   return {
//     numbers: `${v}`,
//     square: `${v ** 2}`,
//     isEven: `${v % 2 === 0}`,
//     isNegative: `${v < 0 ? true : false}`,
//     isDivisibleBy5: `${v % 5 === 0 ? true : false}`,
//     squareRoot: `${Math.sqrt(v)}`,
//     isPrime: `${isPrime(v)}`,
//   };
// });
// console.log(c);

// //20.Array.filter():-
// // let numbers=[1,2,3,4,5];
// // let evenNumbers=numbers.filter(function(num){
// //     return num%2===0;
// // });
// // console.log(evenNumbers);
//Or
// // let numbers = [1, 2, 3, 4, 5];
// // let oddNumbers = numbers.filter((num) => num % 2 !== 0);
// console.log(oddNumbers);
//Or
// let people = [
//   { name: "Shilpa", age: 20 },
//   { name: "Dinesh", age: 20 },
//   { name: "Raman", age: 17 },
// ];
// let adults = people.filter((person) => person.age >= 18);
// console.log(adults);

//Q.print prime no. of an array:-
// let c = [23, 45, 67, 12, 21, 13];
// function isPrime(num1) {
//   if (num1 <= 1) return false;
//   for (let i = 2, lim = Math.sqrt(num1); i <= lim; i++) {
//     if (num1 % i === 0) return false;
//   }
//   return true;
// }
// const prime1 = c.filter(isPrime);
// console.log(prime1);

// //Q.print iligibility of persons which age is greater tha 21:-
// let person = [
//   { name: "Shilpa", age: 20 },
//   { name: "Dinesh", age: 21 },
//   { name: "Raman", age: 17 },
//   { name: "RAjesh", age: 22 },
//   { name: "Abhishek", age: 24 },
//   { name: "Punit", age: 11 },
// ];
// let elders = person.filter((person) => person.age >= 21);
// console.log(elders);

//21.Array.reduce():-
// const numbers = [1, 2, 3, 4, 5, 5, 6];
// const sum = numbers.reduce((acc, curr) => acc + curr, 0);
// console.log(sum);

// const numbers = [1, 2, 3, 4, 5, 5, 6];
// const product = numbers.reduce((acc, curr) => acc * curr, 1);
// console.log(product);

//square root :-
// a=[1,2,3,4,5,6];
// c= a.reduce((acc,v)=>{
// if(Array.isArray(acc)){
//     acc.push(v**2);
//    return acc;
//    }
// else
//     return[acc,v];

// });
// console.log(c);

//Q.sorting the array of numbers using reduce():-
// let a = [6, 8, 4, 5, 4, 1, 3, 2];
// for (let i = 0; i < a.length; i++) {
//   for (let j = i + 1; j < a.length; j++) {
//     const d = a[j];
//     const c = a[i];
//     if (d < c) {
//       a[i] = d;
//       a[j] = c;
//     }
//   }
// }
// console.log("sorted array in ascending order", a);

//Q.remove the duplicate elements & print of unique elements:-
// let a = [1, 2, 3, 4, 3, 5, 6, 5, 7, 8, 6];
// for (let i = 0; i < a.length; i++) {
//   for (let j = i + 1; j < a.length; j++) {
//     const d = a[j];
//     const c = a[i];
//     if (a[i] == a[j]) {
//       b = a.splice(j, 1);
//     }
//   }
// }
// console.log(a);

//Q.sorting the array of number is descending order:-
// let a = [6, 8, 4, 5, 4, 1, 3, 2];
// for (let i = 0; i < a.length; i++) {
//   for (let j = i + 1; j < a.length; j++) {
//     const d = a[j];
//     const c = a[i];
//     if (d > c) {
//       a[i] = d;
//       a[j] = c;
//     }
//   }
// }
// console.log("sorted array in decending order", a);

