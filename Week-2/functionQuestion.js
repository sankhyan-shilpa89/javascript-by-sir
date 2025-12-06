//Q.1:-write a function thst returns the sum of two numbers:-
// function sum(a, b) {
//   return a + b;
// }
// console.log(sum(9, 8));

//Q.2:-write a function that checks whether a number is odd or even:-
// function isOdd(num) {
//   return num % 2 === 1 ? "odd" : "even";
// }
// console.log(isOdd(8));

//Q.3:-write a function that converts a string to lowercase:-
// function toLower(str) {
//   return str.toLowerCase();
// }
// console.log(toLower("Laptop"));

//Q.4:-write a function that takes an array and returns the first element:-
// function firstElement(arr) {
//   return arr[0];
// }
// console.log(firstElement([12, 13, 14]));

//Q.5:-write a function that reverse a string:-
// function reverseString(str) {
//   return str.split("").reverse().join("");
// }
// console.log(reverseString("Javascript"));

//Q.6:-write a function that returns the largest of two numbers:-
// function maxOfTwo(a, b) {
//   return a > b ? a :b;
// }
// console.log(maxOfTwo(89,12));

//Q.7:-write a function that calculates the area of a rectangle:-
// function rectangleArea(length, width) {
//   return length * width;
// }
// console.log(rectangleArea(3, 4));

//Q.8:-write a function that returns the factorial of a given number:-
// function factorial(n) {
//   let result = 1;
//   for (let i = 2; i <= n; i++) {
//     result *= i;
//   }
//   return result;
// }
// console.log(factorial(7));

// //Q.9:-write a function that counts the number of vowels in a string:-
// function constVowels(str) {
//   const vowels = "aeiouAEIOU";
//   let count = 0;
//   for (let char of str) {
//     if (vowels.includes(char)) count++;
//   }
//   return count;
// }
// console.log(constVowels("Javascript"));

//Q.10:-write a function that checks if a string is a palindrome:-
// function isPalidrome(str) {
//   str = str.toLowerCase();
//   let str1 = str.split("").reverse().join("");
//   if (str1 == str) {
//     console.log(str, " is a palidrone");
//   } else {
//     console.log(str, " is not palidrone");
//   }
// }
// isPalidrome("line");

//Q.11:-write a program to check a function in a string character to simalar string:-
// function check(str1, str2) {
//   if (str1.length !== str2.length) return false;
//   let newStr2 = str2;
//   for (let i = 0; i < str1.length; i++) {
//     const char = str1[i];
//     for (let j = 0; j < newStr2.length; j++) {
//       const char2 = newStr2[j];
//       if (char === char2) {
//         newStr2 = newStr2.replace(char,'');
//         break;
//       }
//     }
//   }
//   if (newStr2.length===0) return true;
//   return false;
// }
// const isEqual = check("koob", "book");
// console.log("Is Equal:", isEqual);

//Q.12:-check if a function is even or odd:-
// function isEvenOrOdd(num) {
//   return num % 2 === 0 ? "even" : "odd";
// }
// console.log(isEvenOrOdd(9));

//Q.13:-function expression to find the maximum of three numbers:-
// let maxOfThree = function (a, b, c) {
//   return Math.max(a, b, c);
// };
// console.log(maxOfThree(80, 89, 89));

//Q.14:-recursive function to calculate factorial:-
// function factorial(n) {
//   if (n === 0) return 1;
//   return n * factorial(n - 1);
// }
// console.log(factorial(7));

//Q.15:-arrow function to filter out all odd numbers:-
// let filterEven = (arr) => arr.filter((num) => num % 2 === 0);
// console.log(filterEven([5, 6, 7, 8, 9, 0]));

//Q.16:-arrow function to find minimum in an array:-
// let findMin = (arr) => Math.min(...arr);
// console.log(findMin([4, 8, 9, 56]));

//Q.17:-arrow function to count vowels in a string:-
// const counVowels = (str) => (str.match(/[aeiou]/gi) || []).length;//g:-global flag,i:-ignore case
// console.log(counVowels("Hello World"));

//Q.18:-arrow function to reverse elements of an array:-
// let reverseArray = (arr) => arr.slice().reverse();
// console.log(reverseArray([8, 9, 0]));

//Q.19:-recursive function to sum first n natural numbers:-
// function sumNatural(n) {
//   if (n === 0) return 0;
//   return n + sumNatural(n - 1);
// }
// console.log(sumNatural(14));

//Q.20:-recursive function to find nth fibonacci number:-
// function fibonacci(n) {
//   if (n <= 1) return n;
//   return fibonacci(n - 1) + fibonacci(n - 2);
// }
// function printFibonacciSeries(n) {
//   for (let i = 0; i < n; i++) {
//     console.log(fibonacci(i));
//   }
// }
// printFibonacciSeries(10);

//Q.21:-recursive function to sum all even numbers in an array:-
// function sumEven(arr, i = 0) {
//   if (i >= arr.length) return 0;
//   return (arr[i] % 2 === 0 ? arr[i] : 0) + sumEven(arr, i + 1);//ternary operator
// }
// console.log(sumEven([1, 2, 3, 4, 5, 6, 9, 0]));

//Q.22:-Recursive function to check if a string is a palindrome:-
// function isPalidrome(str) {
//   if (str.length <= 1) return true;
//   if (str[0] !== str[str.length - 1]) return false;
//   return isPalidrome(str.slice(1, -1));
// }
// console.log(isPalidrome("madam"));

//Q.23:-Recursive function to flatten a nested array:-
