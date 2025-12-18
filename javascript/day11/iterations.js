// Iteration Methods :-
// 1. forEach
// 2. for of 
// 3. for in
// 4. map
// 5. reduce
// 6. filter
// 7. some 
// 8. every


//Iterations Methods 

//1. forEach : iterartion on each element , executes (values, index, array)

// let arr11 =[1,2,3,4,5,1,1,2,4];

// let result = arr11.forEach((value,index,array)=>{
//     console.log(value);
//     console.log(index);
//     console.log(array); 
// })

//for of and for in 

//for of :- returns only value ( arrays, string, map)
// for in :- returns keys/index , array ,object

// let arr12 = [1,2,3,4,5,1,1,2,8];

// for(let values of arr12){
//     console.log(values);
// }

// let s1 = "pradeep";

// for(let value1 of s1){
//     console.log(value1);
// }

// let map1 = new Map ([["name", "debugsghal"], ["id", 1] ,["address", "indore"]]);

// for(let values2 of map1){
//     console.log(values2)
// }

//for in :- it will return only indexs.

// let arr1= [1,2,3,4,5]
// for(let m in arr1){
//     console.log(m);
// }

// in object for in method

// let person ={
//     name:"Pradeep",
//     id:1,
//     address:"indore"
// }

// for(let m1 in person){
//     console.log(m1);
// }






//in depth concept of for in and for of
// const obj = { a: 10, b: 20 };
// for (let key in obj) {
//   console.log(key, obj[key]);
// }


// const arr = [3, 5, 7];                              /////////////important concept
// arr.foo = "hello";

// for (let i in arr) {
//   console.log(i); // logs “0”, “1”, “2”, “foo”  — keys
// }

// for (let v of arr) {
//   console.log(v); // logs “3”, “5”, “7” — values (ignores “foo”)
// }


// map , filter , reduce , some and every

//map:- it will iterate on each and every element, 
// we can perform any type of operation on the elemnts.  it give  A new array &copy of the array

// let arr12 =[1,2,3,4,5,6];
// let map1 = arr12.map((num)=>{
//     return num*num;
// })
// console.log(map1);


//filter :- it will filter the element based on the condition.  it give  A new array

let arr12 =[1,2,3,4,5,6];
let filter1 = arr12.filter((num)=>{
    return num%2===0;
})
console.log(filter1);

//reduce :- it will give the result in the single value.

// let arr14 = [1,2,3,4,4,5,6,7,8];
// let red1= arr14.reduce((num,total)=> num*total ,1)
// console.log(red1);

// some :- it will check the condition, and who element reach the condition 
// if 1 conditon is true the return the output true.

// let arr15= [1,2,3,4,5];
// let some1= arr15.some((value)=>{
// return value%2 ===0;
// })
// console.log(some1);


//every:- it will check the condition on every element, and who element reach the condition.

// let arr15= [1,2,3,4,5];
// let every1= arr15.every((value)=>{
// return value%2 !==0;
// })
// console.log(every1);




// JavaScript Array Methods Practice Questions
// 2️⃣ Element Manipulation (push, pop, shift, unshift)

// • Create an array [10, 20, 30] and add 40 and 50 at the end using push().
// let arr1= [10,20,30];
// arr1.push(40,50);
// console.log(arr1);

// • Remove the last element using pop() and print the removed element.
// let arr1= [10,20,30];
// arr1.pop();
// console.log(arr1);

// • Add 'start' and 'begin' at the beginning using unshift().
// let arr1= [10,20,30];
// arr1.unshift(40,50);
// console.log(arr1);

// • Remove the first element using shift() and print the remaining array.
// let arr1= [10,20,30];
// arr1.shift();
// console.log(arr1);

// 3️⃣ Searching (indexOf, includes)

// • Given let fruits = ['apple','banana','mango','orange','banana']
// • Find the index of 'banana' starting from position 2.
 let fruits = ['apple','banana','mango','orange','banana'];
 let find = fruits.indexOf('banana',2);
 console.log(find);

// • Check if 'grapes' exists in the array using includes().
//  let fruits = ['apple','banana','mango','orange','banana'];
//  let find = fruits.includes('grapes');
//  console.log(find);

// 4️⃣ Extracting and Modifying (slice, splice)
// • Using slice(), extract the middle 3 elements from [1,2,3,4,5,6,7].
    // let arr = [1,2,3,4,5,6,7];
    // let middle =arr.slice(2,5);
    // console.log(middle);
    
// • Use splice() to remove 2 elements from index 3 in [10,20,30,40,50,60].
//  let arr= [10,20,30,40,50,60];
//  let remove= arr.splice(3,2);
//  console.log(arr);

 
// • Use splice() to replace elements ['red','green','blue'] → replace 'green' with 'yellow'.
// let arr =['red','green','blue'];
// let replace= arr.splice(1,1,'yellow')
// console.log(arr);

// 5️⃣ Finding Values (find, findIndex)
// • Find the first number greater than 50 in [10,20,70,40,90].

// let arr = [10,20,70,40,90];
// let result = arr.find((num)=>{
//  return num>50;
// })
// console.log(result);

// • Find the index of the first even number in [3,5,6,7,9].

// let arr = [3,5,6,7,9];
// let result = arr.findIndex((num)=>{
//  return num%2 ===0;
// })
// console.log(result);

// 6️⃣ Iteration Methods (forEach, for of, for in)
// • Print all elements of [2,4,6,8] using forEach().
//  let elem= [2,4,6,8];
//  let print = elem.forEach((num)=>{
//     console.log(num);
//  })

// • Print only the values of [100,200,300] using for…of.
// let num =  [100,200,300];
//  for(let value of num){
//     console.log(value);
//  }
// • Print only the indexes of [1,5,9] using for…in.

// let num =  [100,200,300];
//  for(let value in num){
//     console.log(value);
//  }

// 7️⃣ Transformation and Filtering (map, filter, reduce)
// • Square every number in [1,2,3,4,5] using map().
// let arr12 =[1,2,3,4,5];
// let map1 = arr12.map((num)=>{
//     return num*num;
// })
// console.log(map1);


// • Filter out all odd numbers from [1,2,3,4,5,6,7,8].

// let arr12 =[1,2,3,4,5,6];
// let filter1 = arr12.filter((num)=>{
//     return num%2 !==0;
// })
// console.log(filter1);

// • Find the sum of all numbers in [10,20,30,40] using reduce().
//  let arr12 =[1,2,3,4,5,6];
// let reduce1 = arr12.reduce((num , total)=>{
//     return (num + total);
// },0)
// console.log(reduce1);

// 8️⃣ Condition Checking (some, every)
// • Check if any number is divisible by 5 in [2,4,10,12] using some().
//  let arr2= [2,4,10,12];
//  let result = arr2.some((num)=>{
//     return num%5===0;
//  })
//  console.log(result);
 
// • Check if all elements are positive in [1,2,3,4,5] using every().
//  let arr2= [2,4,10,12];
//  let result = arr2.every((num)=>{
//     return num>=0;
//  })
//  console.log(result);

// 9️⃣ Real-World Logical Questions
// • Given let marks = [45, 67, 89, 23, 90, 55], use filter() to find students who scored above 60.

// let arr1 = [45, 67, 89, 23, 90, 55];
// let Student = arr1.filter((num)=> num>60);
// console.log(Student);

// • Given let names = ['Rahul','Simran','Amit','Raj'], use find() to get the first name starting with 'R'.

// let arr2= ['Rahul','Simran','Amit','Raj'];
// let find1 =arr2.find((str)=>{
//      return str.startsWith('R')
     
// })
// console.log(find1);


// • Create an array of numbers and use reduce() to find the product of all numbers.

// let marks = [45, 67, 89, 23, 90, 55];
// let Mul = marks.reduce((num, Multi)=> num*Multi,1)
// console.log(Mul);

// 🔟 Bonus Challenge
// • Write a program that takes [1,2,3,4,5,6,7,8,9]
// • Removes even numbers using filter()
// let arr1 =[1,2,3,4,5,6,7,8,9];
// let removeEven= arr1.filter((num)=>{
// return num%2 !==0;
// })
// console.log(removeEven);

// • Squares the remaining numbers using map()
// let arr1 =[1,2,3,4,5,6,7,8,9];
// let square= arr1.map((num)=>{
// return num*num;
// })
// console.log(square);

// • Finds their sum using reduce()
// let arr1 =[1,2,3,4,5,6,7,8,9];
// let sum= arr1.reduce((num , total)=> num + total ,0);
// console.log(sum);
]