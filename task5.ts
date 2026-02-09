/* eslint-disable @typescript-eslint/no-unused-vars */
// Написать функцию, которая разворачивает вложенные массивы в один

const array = [1, [2, 3], [4], 5, [6, 7, 8]];
function simpleArray(arr: any[]) {
  const newArray = [];
  for (const value of arr) {
    if (Array.isArray(value)) {
      for (const subvalue of value) {
        newArray.push(subvalue);
      }
    } else {
      newArray.push(value);
    }
  }
  return newArray;
}
console.log(simpleArray(array));

//const result = [1, 2, 3, 4, 5, 6, 7, 8];
