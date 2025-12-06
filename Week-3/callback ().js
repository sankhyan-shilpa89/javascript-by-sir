//Q.Write a function called greet that accepts a name and a callback function that logs "Hello, [name]".
//Q. Create a function sum(a, b, callback) that returns the sum of a and b to a callback.
function sum(a, b, callback) {
  const result = a + b;
  callback(result);
}
sum(2, 3, function (total) {
  console.log("sum is:", total);
});

//Q. Write a function processUserInput(callback) that asks the user for their name and then runs the callback with the name.
//Q.Write a function calculate(num1, num2, operation) that takes two numbers and a callback to perform addition, subtraction, or multiplication:-
function calculate(num1, num2, operation) {
  return operation(num1, num2);
}
function add(a, b) {
  return a + b;
}
function subtract(a, b) {
  return a - b;
}
function multiply(a, b) {
  return a * b;
}
console.log(calculate(90, 89, add));
console.log(calculate(90, 89, subtract));
console.log(calculate(90, 89, multiply));

//Q.Create a function delayedMessage(message, callback) that waits for 2 seconds and then runs the callback with the message:-
function delayedMessage(message, callback) {
  setTimeout(() => {
    callback(message);
  }, 2000);
}
delayedMessage("hello after 2 seconds!", function (msg) {
  console.log(msg);
});
