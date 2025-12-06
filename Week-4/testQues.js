//Q.1. what will be the output of below given code:-
// const x = 017;
// if (x === 17) {
//   console.log("yes");
// } else {
//   console.log("no");
//}//output:-"no".

//Q.2.we have an aaray of numbers.write script to group the numbers into even or odd.example:input:[1,2,3,4,5];output:{"even":[2,4],"odd":[1,2,5]}.
// let a = { even: [], odd: [] };
// let arr = [1, 2, 3, 4, 5, 6];
// arr.map((v) => {
//   if (v% 2 === 0) {
//     a.even.push(v);
//   } else {
//     v % 2 !== 0;
//     a.odd.push(v);
//   }
// });
// console.log(a);

//Q.3.create a function that will take two numbers as arguments and will return the greatest common divisor of these two numbers.
// function GCD(x, y) {
//   let GCD = 0;
//   let min;
//   let max;
//   if (x > 0 && y > 0) {
//     if (x < y) {
//       min = x;
//       max = y;
//     } else {
//       min = y;
//       max = x;
//     }
//   } else GCD = -1;

//   for (let i = 1; i <= min; i++) {
//     if (min % i === 0) {
//       if (max % i === 0) {
//         GCD = i;
//       }
//     }
//   }
//   return GCD;
// }

// let c = GCD(6, -8);
// console.log(c);

//Object is:-
const Employees = [
  {
    userId: "88-052-8576",
    jobTitleName: "Social Worker",
    firstName: "Mavis",
    lastName: "Hilldrop",
    dataofjoining: "20/09/2010",
    contactinfo: {
      city: "Dallas",
      phone: "972-454-9822",
      emailAddress: "mhilldrop0@google.ca",
      state: "TX",
      zipcode: "75241",
    },
    Children: ["Evaleen", "Coletta", "Leonelle"],
    salary: 203000,
  },
  {
    userId: "88-052-8576",
    jobTitleName: "Social Worker",
    firstName: "Mavis",
    lastName: "Hilldrop",
    dataofjoining: "20/09/2019",
    contactinfo: {
      city: "Mohali",
      phone: "972-454-9822",
      emailAddress: "mhilldrop0@google.ca",
      state: "TX",
      zipcode: "75241",
    },
    Children: ["Evaleen", "Coletta", "Leonelle"],
    salary: 13000,
  },
  {
    userId: "88-052-8576",
    jobTitleName: "Social Worker",
    firstName: "Mavis",
    lastName: "Hilldrop",
    dataofjoining: "20/09/2021",
    contactinfo: {
      city: "Mohali",
      phone: "972-454-9822",
      emailAddress: "mhilldrop0@google.ca",
      state: "TX",
      zipcode: "75241",
    },
    Children: ["Evaleen", "Coletta", "Leonelle"],
    salary: 3000,
  },
  {
    userId: "88-052-8576",
    jobTitleName: "Social Worker",
    firstName: "Mavis",
    lastName: "Hilldrop",
    dataofjoining: "20/09/2020",
    contactinfo: {
      city: "Delhi",
      phone: "972-454-9822",
      emailAddress: "mhilldrop0@google.ca",
      state: "TX",
      zipcode: "75241",
    },
    Children: ["Evaleen", "Coletta", "Leonelle"],
    salary: 10000,
  },
];

//Q.4.list all the employees whose city is "Mohali";
// let a = Employees.filter((b) => b.contactinfo.city == "Mohali");
// console.log(a);

//Q.5.list all the employees whose salary is greater than 20000.
// let b = Employees.filter((a) => a.salary > 20000);
// console.log(b);

//Q.6.list all the employees whose joining date is after 2020.
// let c = Employees.filter((a) => a.dataofjoining < "31/12/2020");
// console.log(c);

//Q.7.group employees by jobTitleName.
// let jobTitleGroup = [];
// Employees.forEach((v) => {
//   const key = v.jobTitleName;
//   if (!jobTitleGroup[key]) {
//     jobTitleGroup[key] = [];
//   }
//   jobTitleGroup[key].push(v);
// });
// console.log(jobTitleGroup);

//Q.8.find the emmployees whose salary is third largest.
// const uniqueSalaries = [...new Set(Employees.map((e) => e.salary))].sort(
//   (a, b) => b - a
// );
// if (uniqueSalaries.length >= 3) {
//   const third = uniqueSalaries[2];
//   const result = Employees.filter((e) => e.salary === third);
//   console.log(result);
// } else {
//   console.log("three salary");
// }
