// arrays
// let h = ["sharuk khan","ranbir kapoor","aniket gupta"];
// console.log(h);

// const arrowsum = (a,b) => {
//     console.log(a+b);
// }
// let your_grades = prompt("what is your marks: ");

// if(your_grades >=80 && your_grades <= 100 ){
//     console.log(your_grades,"A");

// }
// else if (your_grades >=70 && your_grades <= 79 ){
//     console.log(your_grades,"B");
// }

// else if (your_grades >60 && your_grades <= 69){
//     console.log(your_grades,"c");
// } 
// else if (your_grades >=50 && your_grades <= 59){
//     console.log(your_grades,"d");
// } 
// else if (your_grades >=0 && your_grades <= 49){
//     console.log(your_grades,"f");
// } 
// else {
//     console.log("0 se 100 tek bs");
//for each function
// let num = [1,2,3,4,5,6,7];
// num.forEach((num) =>{
//     console.log(num**2);
// });
// let arr =[1,2,3,4,5,6,7,8];
// let evenarr =arr.filter((num)=> {
//     return num % 2===0;
// });
// console.log(evenarr);


// const array1 =[1,2,3,4];
// // const sum = array1.reduce((accumulator, currentvalue) => {
// //     return accumulator + currentvalue;
// // });
// const sum = array1.reduce((accumulator, currentvalue) => {
//     return accumulator > currentvalue ? accumulator : currentvalue;
// });
// console.log(sum);  
// let n = prompt("enter your number");

// let arr = [];

// for (let i = 1 ; i <=n ;i++){
//     arr[i-1] = i; 
// };
// console.log(arr);

// let sum = arr.reduce((res, curr)=>{
//     return res + curr;
// });
// console.log(sum);
// loop example

// let x = 0;
// let z = 0;
// labelCancelLoops: while (true) {
//   console.log("Outer loops:", x);
//   x += 1;
//   z = 1;
//   while (true) {
//     console.log("Inner loops:", z);
//     z += 1;
//     if (z === 10 && x === 10) {
//       break labelCancelLoops;
//     } else if (z === 10) {
//       break;
//     }
//   }
// }