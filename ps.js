

// let numbers = []; // empty array

// let count = prompt("How many numbers do you want to add?");
// count = parseInt(count); // convert string to number
// if (count > 20){
//     alert("cannot take more then 20");
// }
// else{
// for (let i = 0; i < count; i++) {
//   let num = prompt(`Enter number ${i +1}:`);
//   numbers.push(Number(num)); // convert input to number and add to array
// }

// console.log("Final array of numbers:", numbers);
// }
// factorial calculation

let arr = [1,2,3,4,5,6];

let fact = arr.reduce((a, b) => {
    return a * b;
});
console.log(fact);


