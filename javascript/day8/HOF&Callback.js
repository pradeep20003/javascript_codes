//HOF :- Higher Order Function 

//higher order function is a function which accept function as a parameter.
//call back Function := cbf is a function who passed as an argument.

// example :-1
// function Debug(fun){
// console.log("hy");
// fun();
// }
// function Class(){ //cbf
// console.log("hy i amm class ")
// }
// Debug(Class)

// example :-2
// function MultipleGreet(n,fun){
// for(let i=1; i<=10; i++){
// fun();
// }
// }

// function Greet(){ //cbf
// console.log("Good morning.........")
// }
// MultipleGreet(10, Greet);



//example 
// function MultipleCheck(limit, isPrime){
//     for(let i=2; i<=limit; i++){
//         if(isPrime(i)){
//             console.log(i + "is prime number");
//         }
//     }
// }
// function isPrime(num){
//     if (num<2) return false;
//     for(let i=2; i<=Math.sqrt(num); i++){
//         if(num%i ===0){
//             return false;
//         }
//     }
//     return true;
// }
// MultipleCheck(25, isPrime); 