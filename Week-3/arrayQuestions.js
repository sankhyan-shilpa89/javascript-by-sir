//1.reverse an array without using .reverse():-
// function reverse(arr) {
//   const out = [];
//   for (let i = arr.length - 1; i >= 0; i--) {
//     out.push(arr[i]);
//   }
//   return out;
// }
// console.log(reverse([1, 1, 2, 3, 4]));

//2.Find max and min:-
// function minMax(arr) {
//   return arr.reduce(
//     (acc, v) => ({
//       min: v < acc.min ? v : acc.min,
//       max: v > acc.max ? v : acc.max,
//     }),
//     { min: arr[0], max: arr[0] }
//   );
// }
// console.log(minMax([998, 67, 2, 34]));

//3.remove duplicates:-
// function unique(arr) {
//   return Array.from(new Set(arr));
// }
// console.log(unique([1, 3, 4, 5, 6, 7, 8, 5, 6]));

//4.check if array is sorted(ascending):-
// function isSorted(arr) {
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[i - 1]) return false;
//   }
//   return true;
// }
// console.log(isSorted([1, 2, 3]));
// console.log(isSorted([1, 3, 2]));

//5.sum of all elements using .reduce():-
// const sum = [1, 2, 3, 4].reduce((a, c) => a + c, 0);
// console.log(sum);

//6.flatten a nested array:-
// function flatten(arr) {
//   return arr.flat(Infinity);
// }
// console.log(flatten([1, [2, [3, 4]], 5]));

//7.chunk array into parts of given size:-
// function chunk(arr, size) {
//   const res = [];
//   for (let i = 0; i < arr.length; i += size) {
//     res.push(arr.slice(i, i + size));
//   }
//   return res;
// }
// console.log(chunk([1, 2, 3, 4, 5], 2));

//8.rotate array to the rigth by k steps:-
// function rotate(arr, k) {
//   k = k % arr.length;
//   return arr.slice(-k).concat(arr.slice(0, -k));
// }
// console.log(rotate([1, 2, 3, 4], 1));

//9.indices of all occurences of a value:-
// function findAllIndices(arr, val) {
//   const res = [];
//   arr.forEach((v, i) => v === val && res.push(i));
//   return res;
// }
// console.log(findAllIndices([1, 2, 3, 2, 4], 2));

//10.common elements between two arrays:-
// function common(a, b) {
//   const setB = new Set(b);
//   return [...new Set(a.filter((v) => setB.has(v)))];
// }
// console.log(common([1, 2, 3], [2, 3, 4]));
