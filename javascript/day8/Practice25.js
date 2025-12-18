// JavaScript Function Types – Practice Questions
// 1. Function Declaration
// • Write a function named addNumbers that takes two parameters and returns their sum.
// function addNumber(x,y){
//     let sum = x+y;
//     console.log (sum);
// }
// addNumber(3,4);
// • Create a function checkEvenOdd that checks if a number is even or odd.

// function checkEvenOdd(n){
//     for(i=1; i<n; i++){
//          if(i%2 ===0){
//         console.log(`${i} is even`)
//     }else{
//         console.log(`${i} is odd`)
//     }
// }
// }
// checkEvenOdd(10);

// • Write a function findMax that accepts three numbers and returns the largest.
//  function Max(a,b,c){
//     let largest =0;
//     if(a>b) return a;
//      else if(b>c) return b;
//     else if(c>largest) return c;
//  }
//  console.log(Max(4,5,6));

// • Define a function factorial that calculates the factorial of a number using a loop.
// function Factorial(n){
// let fact= 1;
// while(n>0){
//     fact= fact*n;
//     n--
// }
// return fact;
// }
// console.log(Factorial(5));

// 2. Function Expression

// • Write a function expression multiply that multiplies two numbers and returns the result.
//  let Multiply = function(n,m){
//     let mul = n*m;
//     return mul;
//  }
// console.log(Multiply(10,2));
// function Multiply(num1, num2){
//     let mul = num1*num2;
//     return mul;
// }
// let num1= parseInt(prompt("enter the first number"));
// let num2= parseInt(prompt("enter the second number number"));
// document.writeln(Multiply(num1, num2));

// • Create a function expression reverseString that reverses a given string.
// • Define a function expression isPalindrome that checks if a given string is palindrome or not.
// • Write a function expression calculateArea that finds the area of a rectangle.

// 3. Arrow Function [ES6]

// • Write an arrow function square that returns the square of a number.
    //  let square = (num)=>{
    //     for(i=1; i<=num; i++){
    //   let result = i*i;
    //   console.log(result);
    //     }
    //  }
    //  square(20);
// • Create an arrow function greet that takes a name and returns “Hello, <name>!”.

// let Greet = (name)=>{
//     let Str= `Hello , ${name} !`;
//     console.log(Str);
// }
// Greet("Pradeep");

// • Write an arrow function findOddNumbers that filters odd numbers from an array. 
// let CheckOdd = (n) =>{
//    for(let i=1; i<=n; i++){
//     if(i%2 !==0){
//         console.log(`${i} odd`)
//     }
//      else{
//         console.log(`${i} even`)
//     }
//    }
// }
// CheckOdd(15);

// let checkOdd =arr => arr.filter(x=>x%2 !==0).length;
// console.log(checkOdd([1,2,3,4,5,6,7]));

// • Define an arrow function sumArray that returns the total sum of all numbers in an array.

// let arr = [1,2,3,4,5];
// let sum = arr.reduce((a,b)=> a+b ,0);
// console.log(sum);

// 4. IIFE (Immediately Invoked Function Expression)

// • Write an IIFE that prints “Welcome to JavaScript!”.
// • Create an IIFE that takes two numbers and logs their product.
// • Write an IIFE that checks if a number is positive or negative.
// • Create an IIFE that initializes and displays a counter starting from 1 to 5.

// 5. Nested Function

// • Write a function outer() that defines and calls an inner function inner() inside it.
// • Create a function calculate() that contains an inner function add() which adds two numbers.
// function calculate(Sum){
//     function Add(a,b){
//         let result =a+b;
//         console.log(result);
//     }
// Add(5,4)
// }
// calculate();
// • Write a nested function example to display a message from both outer and inner functions.

// function Main(){
//     console.log("Pradeep Singh");
//     let inner = function(){
//         console.log("Rewa");
//     }
//     inner();
// }
// Main();
// • Define a function greetUser() that has an inner function sayHello() returning a greeting message.

// function greetUser(inner){
//     console.log("welcome sir");

//     function  sayHello(name){
//          console.log(`how may i assit you ${name}`);
//     }
//     sayHello("Pradeep sir");
// }
// greetUser();
// 6. HOF (Higher Order Function)

// • Write a higher-order function operate(a, b, operation) that takes another function as an argument for performing addition or multiplication.

// function calculate( a,b, Add,Mul){
//     function Add(a,b){
//         let result =a+b;
//         console.log(result);
//     }
// Add(a,b);

//  function Mul(a,b){
//         let result =a*b;
//         console.log(result);
//     }
// Mul(a,b)
// }
// calculate(4,5);
// • Create a higher-order function repeatTask(task, times) that executes a given function multiple times.
// • Write a HOF filterEvenNumbers that filters even numbers using another function.
// • Define a HOF applyDiscount(prices, discountFunction) that applies a discount to all prices.

// 7. CBF (Callback Function)

// • Write a function greetUser(name, callback) where callback prints a custom greeting.
// • Create a function fetchData(callback) that simulates data fetching and executes the callback after completion.
// • Write a function calculate(a, b, callback) that performs an operation (like add or subtract) using the callback.
// • Define a function processArray(arr, callback) that applies the callback function to each element of the array.



