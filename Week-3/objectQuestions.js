//object:-
user = {
  full_name: "Shilpa",
  middle_name: "",
  last_name: "Sankhyan",
  age: 20,
  marks: {
    english: 68,
    maths: 69,
    economics: 88,
    geography: 90,
    physical: 94,
  },
  degree: {
    "10th": 88,
    "12th": 81,
    BCA: 73,
  },
};

//Q.1:-print full name full_name+middle_name+last_name
// console.log(user.full_name + " " + user.middle_name + " " + user.last_name);

//Q.2:-find if the user age is greater than 18 then print "can vote" else"can't vote".
// if (user.age >= 18) {
//   console.log("can vote");
// } else {
//   console.log("Can't vote");
// }

//Q.3:-find the degree in which the percentage is maximum:-
// const { degree } = 0;
// maths.max(88, 81, 73);
// console.log(degree);

//Q.4:-print all degree value in percentage form e.g. 71=71%:-
// const degree = {
//   "10th": 88,
//   "12th": 81,
//   BCA: 73,
// };
// for (let key in degree) {
//   if (degree[key] >= 0) {
//     console.log(key + " " + degree[key] + "%");
//   } else {
//     console.log(key + ":invalid numbers");
//   }
// }

//Q.5:-calculate the sum of marks obtained in all subjects:-
// const marks = {
//   english: 68,
//   maths: 69,
//   economics: 88,
//   geography: 90,
//   physical: 94,
// };
// let total = 0;
// for (let subjects in marks) {
//   if (marks.hasOwnProperty(subjects)) {
//     total += marks[subjects];
//   }
// }
// console.log("total marks:", total);

//Q.6:-calculate grade of total marks obtained:400<=500->A,300<400->B,200<300->C,100<200->D,0<100->E.
// let marks = user.marks;
// let total = 0;
// for (let subjects in marks) {
//   total += marks[subjects];
// }
// console.log("total marks:", total);
//or
// let grade;
// if (total >= 400 && total <= 500) {
//   grade = "A";
// } else if (total >= 300 && total < 400) {
//   grade = "B";
// } else if (total >= 200 && total < 300) {
//   grade = "C";
// }else if (total >= 100 && total < 200) {
//   grade = "D";
// } else {
//   grade = "E";
// }
// console.log("Grade:", grade);

//Q.create an object with properties name,age,and isAdmin,then print the values:-
// const user1 = {
//   name: "Shilpa",
//   age: 20,
//   isAdmin: true,
// };
// console.log(user1.name);
// console.log(user1.age);
// console.log(user1.isAdmin);

//Q.access and modify properties of a given object(change,add,and read properties):-
// const product = { name: "mobile", price: 15000 };
// console.log(product.price); //read
// product.price = 14500;
// console.log(product.price); //modify
// product.stock = 30;
// console.log(product.stock); //add