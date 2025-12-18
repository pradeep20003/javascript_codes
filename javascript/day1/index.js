console.log(5+5+"5" )

console.log(5-"5") 
console.log(5*"5")
console.log(5/"5")
console.log(3>2>1) 

// write a program print the even number from 10 to 1 
// write the program of reverse the string str ="hello world" = drlow olleh

let str = "hello world";
let rev ='';
for(let i= str.length-1; i>=0; i--){
  rev = rev+ str[i]
}
console.log(rev)

// let str = "hello world";
// let rev ='';
// for(let i=0; i<str.length; i++){
//   rev = str[i]+ rev
// }
// console.log(rev)


let result = str.split('').reverse().join('')
console.log(result)

//write a program print the even number from 10 to 1 
for(let i= 10; i>0; i--){
   if(i%2 ===0){
      console.log(i)
   }
}

// write the program number is prime or not 

function isPrime(n){
   if(n<=1) return false;
   // if(n===2) return true;
   if(n%2 ===0) return false;
   for(let i=2; i<Math.sqrt(n); i+=2){
      if(n%i===0){
         return false
      }
   }
   return true;
}
console.log(isPrime(2))




let n = 1
let count = 0
for (let i = 2; i <= Math.sqrt(n); i++) {
  if (n % i === 0) {
    count++
  }
}

if (count > 0 || n < 2) {
  console.log("number is not prime")
} else {
  console.log("prime")
}

