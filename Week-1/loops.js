/*-----------------------------------for loop-----------------------------------*/
// for (; i < 0; ) {
//   console.log(i);
//   i--;
// }
// var i;

// Write a for loop to print numbers from 1 to 10:-
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// write a program to print even numbers from 2 to 20:-
// for (let i = 2; i <= 20; i += 2) {
//   console.log(i);
// }

//write a program tp print multiplication of table of 5:-
// for (i = 5; i <= 50; i += 5) {
//   console.log(i);
// }

//write a program to print elements of an array:-
// let arr = ["Apple", "Mango", "Graps"];
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

//write a program to print factorial no.(e.g.=5):-
// let n = 5;
// let fact = 1;
// for (let i = 1; i <= n; i++) {
//   fact *= i;
// }
// console.log(fact);

//write a program to for loop to find the largest number in an array:-
// const arr = [1, 2, 3, 4, 5];
// let max = arr[0];
// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] > max) {
//     max = arr[i];
//   }
// }
// console.log(max);

//write a program for loop to count vowels in a string:-
// const str = "this is my code";
// let count = 0;
// const vowels = "aeiouAEIOU";
// for (let i = 0; i < str.length; i++) {
//   if (vowels.indexOf(str[i]) !== -1) {
//     count++;
//   }
// }
// console.log(count);

//Write a program to print Fibonacci series up to n terms:-
// const n = 7;
// const fib = [];
// for (let i = 0; i < n; i++) {
//   if (i < 2) fib.push(i);
//   else fib.push(fib[i - 1] + fib[i - 2]);
// }
// console.log(fib);

//Write a program of nested for loop to print a pyramid pattern of stars:-
// const rows = 5;
// for (let i = 1; i <= rows; i++) {
//   let line = "";
//   for (let j = 0; j < rows - i; j++) {
//     line += "";
//   }
//   for (let k = 0; k < 2 * i - 1; k++) {
//     line += "*";
//   }
//   console.log(line);
// }

//write a program to for loop to create a new array with squares of original elements:-
// const arr2 = [1, 2, 3, 4];
// const squares = [];
// for (let i = 0; i < arr2.length; i++) {
//   squares.push(arr2[i] ** 2);
// }
// console.log(squares);
/*------------------------------------------while loop------------------------------------*/
// print 1 to 5 with while loop:-
// let i = 0;
// while (i <= 5) {
//   console.log(i);
//   i++;
// }

//While loop (print prime numbers 1 to 10):-
// let a = 2;
// count = 0;
// while (count <= 10) {
//   let flag = false;
//   let b = 2;
//   while (b < a) {
//     if (a % b === 0) {
//       flag = true;
//     }
//     b++;
//   }
//   if (!flag) console.log("num:", a);
//   count++;
//   a++;
// }

//print 10 to 1:-
// let num = 10;
// while (num >= 1) {
//   console.log(num);
//   num--;
// }

// print odd numbers from 1 to 15:-
// let num = 1;
// while (num <= 15) {
//   if (num % 2 !== 0) {
//     console.log(num);
//   }
//   num++;
// }

//print sums numbers from 1 to 100:
// let i = 1;
// let sum = 0;
// while (i <= 100) {
//   sum += i;
//   i++;
// }
// console.log(sum);

//Write a program to calculate the natural number:-
// let i = 1;
// while (i <= 10) {
//   console.log(i);
//   i++;
// }

//Use a while loop to reverse an elements in an array:-
// let arr = [1, 2, 3, 4, 5];
// let reversedArr = [];
// let i = arr.length - 1;
// while (i >= 0) {
//   reversedArr.push(arr[i]);
//   i--;
// }
// console.log("original array", arr);
// console.log("reversed Array", reversedArr);

//Print a table of 11:-
// const number = 11;
// let i = 1;
// while (i <= 10) {
//   console.log(number * i);
//   i++;
// }

//Print iterate an array:-
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// let index = 0;
// while (index < arr.length) {
//   console.log(arr[index]);
//   index++;
// }

//while loop to remove duplicate from an array:-
// const input = [1, 2, 3, 3, 4, 4, 5, 5];
// const unique = [];
// let i = 0;
// while (i < input.length) {
//   if (unique.indexOf(input[i]) === -1) {
//     unique.push(input[i]);
//   }
//   i++;
// }
// console.log(unique);

//while loop to find the GCD of two numbers:-
// let a = 45,
//   b = 18;
// while (b !== 0) {
//   const temp = b;
//   b = a % b;
//   a = temp;
// }
// console.log(a);

//while loop to reverse a string:-
// const s = "javascript";
// let rev = "";
// let j = s.length - 1;
// while (j >= 0) {
//   rev += s[j];
//   j--;
// }
// console.log(rev);

//while loop to check if a number is prime:-
// const n = 29;
// let isPrime = true;
// if (n <= 1) isPrime = false;
// let divisor = 2;
// while (divisor * divisor <= n && isPrime) {
//   if (n % divisor === 0) {
//     isPrime = false;
//   }
//   divisor++;
// }
// console.log(isPrime);
/*---------------------------------------do-while loop----------------------------*/
//prime numbers:-
// let a = 2;
// count = 0;
// do {
//   let flag = false;
//   for (let b = 2; b < a; b++) {
//     if (a % b === 0) {
//       flag = true;
//       break;
//     }
//   }
//   if (!flag) {
//     console.log("num", a);
//   }
//   count++;
//   a++;
// } while (count <= 10);

//Print 1-10 numbers
// let i = 1;
// do {
//   console.log(i);
//   i++;
// } while (i <= 10);

// // Countdown 10-1
// let count = 10;
// do {
//   console.log(count);
//   count--;
// } while (count >= 1);

// //Print a message once
// let x = 0;
// do {
//   console.log("Hello,World!");
// } while (x > 1);

//Factorial :-
// let n = 5,
//   fact = 1;
// do {
//   fact *= n;
//   n--;
// } while (n > 0);
// console.log(fact);

//Generate Fibonacci sequence:-
// let a = 0,
//   b = 1,
//   next;
// let count = 0;
// do {
//   console.log(a);
//   next = a + b;
//   a = b;
//   b = next;
//   count++;
// } while (count < 7);

//Print odd no.from 1 to 100:-
// let i = 1;
// do {
//   if (i % 2 === 1) {
//     console.log(i);
//   }
//   i++;
// } while (i <= 100);

//Print even no. from 1 to 100:-
// let i = 0;
// do {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
//   i++;
// } while (i <= 100);

// let i = 2;
// do {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
//   i++;
// } while (i <= 50);
//Print prime no.from 1 to 100:-
// let num = 2;
// let count = 0;
// do {
//   let isPrime = true;
//   for (let i = 2; i < num; i++) {
//     if (num % i === 0) {
//       isPrime = false;
//       break;
//     }
//   }
//   if (num > 1 && isPrime) {
//     console.log(num);
//   }
//   num++;
//   count++;
// } while (num <= 100);

// print n natural numbers:-
// const n = 100;
// let i = 1;
// do {
//   console.log(i);
//   i++;
// } while (i <= n);


// for(let i=1;i<=15;i++){
//     console.log(i);
// }

// for(let i=0;i<=100;i+=2){
//     console.log(i);
// }

for(let i=1;i<=50;i++){
    if(i%5===0){
        console.log(i);
    }
}

// let i=0;
// while(i<=100){
//     console.log(i);
//     i++;
// }
