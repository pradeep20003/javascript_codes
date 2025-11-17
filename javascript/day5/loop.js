// wap to print 1 to 20.

// for(let i=1; i<=20; i++){
//     console.log(i);
// }

// wap to print the table of 9

// let num =9;
// for(let i=1; i<=10; i++){
//     console.log(num*i);
// }

// ---------- for loop Question ------------------

// 1. Print all even numbers from 1 to 50 using a for loop.

//  for(let i=1; i<=50; i++){
//     if (i%2 ===0){
//         console.log(i);
//     }
//  }

// 2. Print the multiplication table of a number m using a for loop, where m is provided by the user.
//  let num = parseInt(prompt("enter the number"));
// for(let i=1; i<=10; i++){
//     document.writeln(num*i);
// }
// 3. Print All odd Number from 1 to 100 using the for loop.
//  for(let i=1; i<=100; i++){
//     if (i%2 !==0){
//         console.log(i);
//     }
//  }
// 4. Print the sum of all even number from 1 to 20.
// let sum =0;
//  for(let i=1; i<=20; i++){
//     if (i%2 ===0){
//      sum +=i;
//     }
//  }
//  console.log(sum);
// 5. print the sum of all odd number from 1 to 50.
// let sum =0;
//  for(let i=1; i<=50; i++){
//     if (i%2 !==0){
//      sum +=i;
//     }
//  }
//  console.log(sum);

// 6. Print the multiply of, all number who divisible by and 2 & 4. in a loop 1 to 20;
// let mul =1;
// for(let i=1; i<=20; i++){
//     if(i%2 ===0 && i%4===0){
//         mul*=i
//     }
// }
// console.log(mul);


// 7. check number 6 is perfect number or not using the for loop .
//    let num =6;
//    let sum=0;
//    for(let i=1; i<num; i++){
//     if(num%i === 0){
//         sum+=i;
//     }
//    }
//    if(sum===num){
//     console.log("perfect number");
//    }else{
//     console.log(" not perfect number");
//    }
// 8. Print the sum of square of all even number from 1 to 20.
// let sum =0;
//  for(let i=1; i<=20; i++){
//     if (i%2 ===0){
//     sum = sum + (i*i);
//     }
//  }
//  console.log(sum);

// 9. Check if 7 number is prime or not using a for loop.
// let n= parseInt(prompt("enter the number "))
// let count =0;
// for(let i=2; i<n; i++){
//   if(n%i ===0){
//     count++
//   }
// }
//   if(count===0){
//         document.writeln("it is a prime number")
//     }
//     else{
//         document.writeln("it is not a prime number")
//     }

// 10.factorial find using for loop

// let num = 5;
// let fact = 1;
// for (let i = 1; i <= num; i++) {
//   fact = fact * i;
// }
// console.log(fact);



// PATTERN QUESTONS   // LOOPS:


// 1.
// *
// * *
// * * *
// * * * *
// * * * * *

// for(let i=1; i<=5; i++){
//     for(let j=1; j<=i; j++){
//         document.writeln("*");  
//     }
//    document.writeln("<br/>");  
// }

// 2.
// * * * * *
// * * * *
// * * *
// * *
// *
// for(let i=1; i<=5; i++){
//     for(let j=5; j>=i; j--){
//         document.writeln("*");   
//     }
//      document.writeln("<br/>");  
// }


// 3.
// * * * * *
//   * * * *
//     * * *
//       * *
//         *


// for (let row = 5; row >= 1; row--) {
//   // print leading spaces..............
//   let line = '';
//   for (let space = 0; space < (5 - row); space++) {
//     line += '  ';
//   }
//   // print stars separated by space............
//   for (let star = 0; star < row; star++) {
//     line += '* ';
//   }
//   console.log(line);
// }

// 4. 

//      *
//     **
//    ***
//   ****
//  *****

// let rows = 5;
// for (let i = 1; i <= rows; i++) {
//   let line = "";
//   for (let j = 1; j <= rows - i; j++) {
//     line += " ";
//   }
//   for (let k = 1; k <= i; k++) {
//     line += "*";
//   }
//   console.log(line);
// }


// 5.
//        *
//      *   *
//    *   *   *
// *    *    *   *

//  let star =0;
// let space =4;
// for(let i=0; i<4; i++){
//     star++;
//     space--;
//     let line = '';
//     for(let i=0; i<space; i++){
//         line = line + " ";
//     }
//     for(let i=0; i<star; i++){
//         line = line +"* ";
//     }
//     console.log(line);
    
// }

// 6.
// 1 
// 2 3
// 4 5 6
// 7 8 9 10

// let num =1;
// for(let i=1; i<=4; i++){
//     let line = '';
//     for(let j=1; j<=i; j++){
//         line= line + num + " ";
//         num++
//     }
//     console.log(line);
// }


// 7.
// a
// b c
// d e f
// g h i j

// let charco =97;
// for(let i=1; i<=4; i++){
//     let line = '';
//     for(let j=1; j<=i; j++){
//         line= line + String.fromCharCode(charco) + " ";
//         charco++
//     }
//     console.log(line);
// }

// 8.  
// 1
// 2 a
// 3 b 4
// 5 c 6 d

// let num =1;
// let charCo =97;
// for(let i= 1; i<=4; i++){
//     let line = "  ";
//     for( let j=1; j<=i; j++){
//         if(j%2 !== 0){
//             line = line + num + " ";
//             num++;
//         }
//         else{
//         line= line + String.fromCharCode(charCo) + " ";
//         charCo++
//         }
//     }
//     console.log(line);
// }


// 9.  
// 1
// 1 2
// 1 2 3
// 1 2 3 4 
// 1 2 3 4 5

// for(let i=1; i<=5; i++){
//        let line = " "
//     for(let j=1; j<=i; j++){
//      line = line + j + " "
//     }
//     console.log(line);
// }

// 10 . 

    //    *
    //   ***
    //  *****
    // *******
//     let star =-1;
// let space =4;
// for(let i=0; i<4; i++){
//     star+=2; //1
//     space--;  //3
//     let line = '';
//     for(let i=0; i<space; i++){
//         line = line + " ";
//     }
//       for(let i=0; i<star; i++){
//         line = line +"* ";
//     }
//     console.log(line);

// 11.    
//         *
//        ***
//       *****
//        ***
//         *

// let star =-1;
// let space=3;
// for(let i=0; i<5; i++){
//     if(i<3){
//  star+=2;
//  space--;
// }else{
//  star -=2;
//  space++;
// }
// let line =' ';
//      for(let i=0; i<space; i++){
//         line = line +" ";
//     }
//  for(let i=0; i<star; i++){
//         line = line +"*";
//     }
   
//     console.log(line);
//      }


