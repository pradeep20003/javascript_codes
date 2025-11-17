// // let a; 

// // Function:-
// // 1. function decleration 
// // 2. function expression
// // 3.arrow function [ES6]
// // 4. IIFE(Immediate invoke function expression)
// // 5.Nested Function
// // 6.HOF (higher order function)
// // 7.CBF(call Back Function)

// //1. function declaration:- we can write the function with keyword and name of the function.

// // implicit and explicit
// //let bData
// //syntax:-

// // implicit function declaration
// function Demo(){
// console.log("hy debugshala")
// }
// Demo();

// //explicite function declaration

// function Demo1(){
// return("hy debugshala")
// }
// console.log(Demo1());


// //airthmetic operation using the function declaration

// function Add(a,b){
//     let c=a+b;
//     console.log(c);
// }
// Add(10,20);

// function Subtract(a,b){
//     let c=b-a;
//     console.log(c);
// }
// Subtract(10,20);


// function Mul(a,b){
//     let c=a*b;
//     console.log(c);
// }
// Mul(10,20);
// function Div(a,b){
//     let c=b/a;
//     console.log(c);
// }
// Div(10,20);

// function Modulo(a,b){
//     let c=b%a;
//     console.log(c);
// }
// Modulo(10,20);


//function expression :-

// let a= 10;

// let Demo2 = function(){
//     console.log("hy i am function expression"); 
// // }
// Demo2();

//print the number from 1to 50
//  let Num=function(n,m){
//     for(let i=n; i<=m; i++){
//         console.log(i);
//     }
// }
// Num(1,50);

// let Num = function(n){
// let sum=0;
// for(let i=0; i<=n; i++){
//     if(i%2 ===0){
//         sum= sum +i;
//     }
// }
// console.log(sum);
// }
// Num(10);

//check the number it is perfect or not from 1 to 60

// let Perfect = function(n){
//       let sum =0;
//     for(i=1; i<n; i++){
//         if(n%i ===0){
//             sum= sum +i;
//         }
//     }
//     if(sum ===n){
//     console.log("perfect ")
// }else{
//     console.log("not perfect");
// }
// }
// Perfect(6)



//  function Perfect(num){
//     for(let i=1;i<=num;i++){
//          let sum =0;
//         for(let j=1;j<i;j++){
//             if(i%j==0){
//                 sum = sum + j;
//             }
//         }
//         if(sum==i){
//             console.log(`${i} is perfect`);
//         }else{
//             console.log(`${i} is not perfect`);
//         }
        
//     }
// }
// Perfect(60)

//1.  print the multiplication of the three numbers.
// function Mul(a,b,c){
//     console.log(a*b*c);
// }
// Mul(1,2,3);


//2.  print the number from 1 to 50.
// function Numbers(num){
//     for(let i=1; i<=num; i++){
//         console.log(i)
//     }

// }
// let num= 50;
// Numbers(num);

//3.  print the sum of the even number from 1 to 20.
// function sumEven(n) {
//   let sum = 0;
//   for (let i = 1; i <= n; i++) {
//     if (i % 2 === 0) {
//       sum += i;
//     }
//   }
//   return sum;
// }
// const result = sumEven(20);
// console.log(result);

//4.  check the number it is perfect or not from 1 to 60.

//  function Perfect(num){
//     for(let i=1;i<=num;i++){
//          let sum =0;
//         for(let j=1;j<i;j++){
//             if(i%j==0){
//                 sum = sum + j;
//             }
//         }
//         if(sum==i){
//             console.log(`${i} is perfect`);
//         }else{
//             console.log(`${i} is not perfect`);
//         }
        
//     }
// }
// Perfect(60)

//5.  find the factorial of the number where number is 10.

// function Fact(num){
//     let fact =1;
//     for(i=1; i<=num; i++){
//         fact = fact*i
//     }
//     return fact;
// }

// console.log(Fact(5));

//another method
//  function Fact(n){
//   if(n==0){
//     return 1;
//   }else{
//       return n* Fact(n-1);
//   }
//  }
//  console.log(Fact(5))
 

//6.  check the number it is strong or not from 100 to 150.

// for(let i=100; i<=150; i++){
//     let sum = 0;
//     let num=i;
//     let num1=num;
//     while(num1>0){
//         let digit = num1%10;
//         sum = sum+ isFact(digit);
//         num1 = Math.floor(num1/10);
//     }
//     if(sum ==num){
//         console.log(`${num} is strong number`)
//     }
//     else{
//         console.log(`${num} is not strong number`)
//     }
// }

// function isFact(n){
//     let fact = 1;
//    while(n>0){
//     fact= fact*n;
//     n--;
//    }
//    return fact;
// }

//7.  check the number it is neon  number or not from 5 to 20.
 
// function Neon(n,m ){
//     for(i=n; i<=m; i++){
//       let num= i*i;
//       let num1= i;
//       let sum= 0;
//        while(num>0){
//         let digit = num%10;
//         sum= sum +digit;
//         num= Math.floor(num/10);
//        }
//        if(sum===num1){
//         console.log(`${num1}number is neon`)
//     }else{
//          console.log(`${num1}number is not neon`)
//     }
// }
// }
// Neon(5,20);

//8. check the number 1t020 which is prime or not;
// let Prime= function(n){
// for(let i=2; i<=n; i++){
//     let count =0;
//     for(let j=2; j<i; j++){
//         if(i%j===0){
//             count++
//         }
//     }
//       if(count===0){
//         console.log(`${i} is a prime number`)
//     }
//     else{
//         console.log(`${i} is not a prime number`)
//     }
// }
// }
// Prime(20);

