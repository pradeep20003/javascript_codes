//1.  Extract the digits from the number 6789.
// let num = 6789;
// let res = ' ';
// while(num!=0){
//     let digit = num%10;
//     res = res + digit;
//     num= Math.floor(num/10);
// }
// console.log(res);

//2. sum of all the digits where number is 34567.
// let num = 34567;
// let sum =0;
// while(num>0){
//     let digit = num%10;
//     sum += digit;
//     num = Math.floor(num/10);
// }
// console.log(sum);

//3. square of all the digits and sum this and display the number. 
// let num = 34567; 
// let sum =0;
// while(num>0){
//     let digit = num%10;
//     sum = sum + digit*digit;
//     num = Math.floor(num/10);
// }
// console.log(sum);
-
//4. Find the largest digit in a given number using a while loop.  input number =  45732
// let num =45732;
// let largest=0;
// while(num>0){
//     let digit = num%10;
//     if(digit>largest){
//         largest = digit;
//     }
//     num= Math.floor(num/10);
// }
// console.log(largest);

//5. Count the number of digits in a number using a while loop. input number = 34543
//  let num = 34543;
//  let count ='';
// while(num>0){
//    let digit = num%10;
//     count++;
//   num= Math.floor(num/10);
//  }
// console.log(count);  

//6. Calculate the factorial of a number using a while loop. input number = 10
// let num= 5;
// let fact= 1;
// let i =1;
// while(i<=num){
//     fact = fact*i;
//     i++;
// }
// console.log(fact);

// 8. WAP to print the reverse a number. where number is 9856.
// let num = 1234;
// let rev= 0;
// while(num> 0){
//     let digit = num%10;
//     rev = (rev*10) + digit;
//     num= Math.floor(num/10);
// }
// console.log(rev);

// 9. WAP to check number is palindrome or not.
// let num = 121;
// let temp= num;
// let rev= 0;
// while(num> 0){
//     let digit = num%10;
//     rev = (rev*10) + digit;
//     num= Math.floor(num/10);
// }
//   if(temp === rev){
//         console.log("palindrone");
//     }
//     else{
//         console.log(" not palindrone")
//     }

// 7. WAP to check number is armStrong or not. where number is 153.
//   let num = 153;
//   let num1= num;
//   let sum =0;
//   while(num>0){
//     let digit = num%10;
//     sum = sum + (digit * digit *digit);
//     num= Math.floor(num/10);
//   }
//   if(sum === num1){
//     console.log("arm")
//   }else{
//     console.log("not arm");
//   }
    
  
// 10. WAP to check it is neon  number or not.

// num= 9;       
// num1= 9*9 = 81; 

// let num = 9;
// let square = num*num;
// let sum=0;
// while(square>0){
//      let digit = square%10; //9 
//     sum = sum +digit ; //81
//     square= Math.floor(square/10);
// }
// if(num ===sum){
//     console.log("neon")
// }else{
//     console.log(" not neon")
// }

// 11.// wap to convert decimal into binary 
// let decimal =10;
// let binary ='';
// while(decimal>0){
//    binary = (decimal%2) + binary;
//     decimal = Math.floor(decimal/2);
// }
// console.log(binary);

// 12. WAP to check it is Strong number or not.
// 145 -> 1!, 4!, 5! = 120 + 24+1 =145;  

// let num = 145;
// let num1= num;
// let sum=0;

// while(num>0){
//     let digit = num%10; 
//     sum = sum + isfact(digit);
//     num=Math.floor(num/10);
// }

// function isfact(n){
//     let fact = 1;
//    while(n>0){
//     fact= fact*n;
//     n--;
//    }
//    return fact;
// }

// if (sum===num1){
//     console.log(`num is strong number`)
// }else{
//      console.log(`num is  not strong number`)
// }
