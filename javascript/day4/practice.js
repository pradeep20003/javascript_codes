// Conditional Statements / Ternary Operator:- 


// 1. Get user input using prompt(“Enter your age:”). If user is 18 or older , give feedback:'You are old enough to drive' but if not 18 give another feedback stating to wait for the number of years he needs to turn 18.
// example :-
// Enter your age: 30
// You are old enough to drive.


// let person = parseInt(prompt("Enter your age :-"));
// if(person >= 18){
//     document.writeln("You are old enough to drive");
// }
// else{
//     document.writeln(" wait for the number of years he needs to turn 18.")
// }

// Enter your age:15
// You are left with 3 years to drive.



// 2. Compare the values of myAge and yourAge using if … else. Based on the comparison and log the result to page using document.write() stating who is older (me or you). Use prompt(“Enter your age:”) to get the age as input.

// Enter your age using prompt() : 30
// You are 5 years older than me.

//  let a =parseInt(prompt("enter your age a:-"));
//  let b =parseInt(prompt("enter your age b:-"));
//  if(a>b){
//   document.writeln(`a is ${a-b} years older than b `)
//  }
//   if(a<b){
//   document.writeln(`b is ${b-a} years older than a `)
//  }


// 3. using if else
// ternary operator.
//   let a = 4
//   let b = 3
//   4 is greater than 3
//  let a =parseInt(prompt("enter your age a:-"));
//  let b =parseInt(prompt("enter your age b:-"));
//  let result = (a>b) ? "a is greater than b" : "b is greater than a";
//  document.writeln(result);

// 4.Even numbers are divisible by 2 and the remainder is zero. How do you check, if a number is even or not using JavaScript?

// Enter a number: 2
// 2 is an even number

// Enter a number: 9
// 9 is is an odd number.

// let num = parseInt(prompt("Enter a number :-"));
// let ans = (num %2 === 0) ? `${num} is an even number` : `${num} is an odd number`;
// document.writeln(ans);

// 5. Write a code which can give grades to students according to theirs scores in two ways using if else if ladder and switch case as well:
// 80-100, A
// 70-80, B
// 60-69, C
// 50-59, D
// 0-49, F

// let num = parseInt(prompt("enter your percentage to know your grade :-"));
// if(num >=80 && num <=100){
//     document.writeln("A");
// }
// else if(num >=70 && num <80){
//     document.writeln("B");
// }
// else if(num >=60 && num <70){
//     document.writeln("C");
// }
//     else if(num >=50 && num <60){
//     document.writeln("D");
// }
// else if(num >=0 && num<50){
//     document.writeln("F");
// }




// 6. Check if the season is Autumn, Winter, Spring or Summer. If the user input is :using switch case 
// September, October or November, the season is Autumn.
// December, January or February, the season is Winter.
// March, April or May, the season is Spring
// June, July or August, the season is Summer

// let month = prompt("enter the month name  :-");
// switch (month) {
//     case "September":
//       case "October":
//         case "November":
//       document.writeln(`the season is autumn`)
//         break;
//         case "December":
//       case "January":
//         case "February":
//       document.writeln(`the season is winter`)
//         break;
//         case "March":
//       case "April":
//         case "May":
//       document.writeln(`the season is Spring`)
//         break;
//         case "June":
//       case "July":
//         case "August":
//       document.writeln(`the seas on is Summer`)
//         break;
//     default:
//         document.writeln(`please enter a month only`)
//         break;
// }



// 7. Check if a day is weekend day or a working day. Your script will take day as an input.using switch case and if else if ladder
//     What is the day  today? Saturday
//     Saturday is a weekend.

//     What is the day today? saturDaY
//     Saturday is a weekend.

//     What is the day today? Friday
//     Friday is a working day.

//     What is the day today? FrIDAy
//     Friday is a working day.
// let day = prompt("what is the day today :-");
// switch (day) {
//     case "sunday":
//       document.writeln(`${day} is a weekend`)
//         break;
//          case "saturday":
//       document.writeln(`${day} is a weekend`)
//         break;
//         case "friday":
//         document.writeln(`${day} is a working day`)
//         break;
//     default:
//         document.writeln(`${day} is a working day`)
//         break;
// }


// 8. Write a program which tells the number of days in a month.
//   Enter a month: January
//   January has 31 days.

//   Enter a month: JANUARY
//   January has 31 day

//   Enter a month: February
//   February has 28 days.

//   Enter a month: FEbruary
//   February has 28 days.

// let month = prompt("Enter a month :-");
// switch (month) {
//     case "january":
//       document.writeln(`${month} has 31 days `)
//         break;
//         case "february":
//       document.writeln(`${month} has 28 days `)
//         break;
//         case "april":
//       document.writeln(`${month} has 30 days `)
//         break;
//          case "june":
//       document.writeln(`${month} has 30 days `)
//         break;
//          case "september":
//       document.writeln(`${month} has 30 days `)
//         break;
//          case "november":
//       document.writeln(`${month} has 30 days `)
//         break;
//     default:
//         document.writeln(`${month} has 31 days `)
//         break;
// }


// 9. Write a program which tells the number of days in a month, now consider leap year.


// 10.take two input from prompt and find area of rectangle and result shown in page.

// let val1 = Number(prompt("write the length of rectangle "));
// let val2 = Number(prompt("write the breadth of rectangle "));
// let result = val1 * val2;
// document.writeln(result);

// 11.Write a JavaScript program that take two number from prompt and find largest integer among two integers and print them.
//  let num1 = parseInt(prompt("Enter a first integer"));
// let num2 = parseInt(prompt("Enter a second integer"));
// let res = (num1 > num2) ? `${num1} is largest integer than ${num2}` : `${num2} is largest integer than ${num1}`
// document.writeln(res);

// 12.Write a JavaScript program that take input marks using prompt then find the corresponding grade.
// like :- user typed |
// The grades are computed as follows :

// Range	Grade
// <60	F
// <70	D
// <80	C
// <90	B
// <100	A

// let num = parseInt(prompt("enter your percentage to know your grade :-"));
// if(num >=0 && num<60){
//     document.writeln("F");
// }
// else if(num>=60 && num<70){
//     document.writeln("D");
// }
// else if(num>=70 && num <80){
//     document.writeln("C");
// }
//     else if(num>=80 && num <90){
//     document.writeln("B");
// }
// else if((num>=90 && num <=100)){
//     document.writeln("A");
// }


// 13.Write a Code to find a branch name Based on the student’s marks, this switch statement assigns a specific engineering branch to the variable Branch. The output displays the student’s branch name,
// 90 > above  CS Branch
// 80 > above Mechanical Branch
// 70 > above Chemical engineering
// 50 > Civil Engineering
// default Bio technology/

// let num = Number(prompt("enter your percentage :-"));
// switch (true) {
//   case (num>90 && num<=100):
//     document.writeln("CS branch student")
//     break;
//      case (num>80 && num<=90):
//     document.writeln("ME branch student")
//     break;
//      case (num>70 && num<=80):
//     document.writeln("CHEMICAL branch student")
//     break;
//      case (num>50 && num<=70):
//     document.writeln("CIVIL branch student")
//     break;
//   default:
//      document.writeln("Bio branch student")
//     break;
// }

// 14.Write a code the outer if statement checks the weather variable. If it’s “sunny,” it further checks the temperature variable to determine the type of day it is (hot, warm, or cool). Depending on the values of weather and temperature, different messages will be logged to the html page .

// 15.Check your birthdate and take input from user as birthdate and print the exact age of user .

// ==============================================================

// IF-ELSE:
// 1)WAP TO CHECK LARGEST OF TWO NUMBERS ?  
// let num1 = Number(prompt("Enter the first number:"));
// let num2 = Number(prompt("Enter the second number:"));

// if (num1 > num2) {
//   document.writeln(num1 + " is the larger number.");
// } else if (num2 > num1) {
//   document.writeln(num2 + " is the larger number.");
// } else {
//   document.writeln("Both numbers are equal.");
// }

// 2)WAP TO CHECK SMALLEST OF TWO NUMBERS ?

// let num1 = Number(prompt("Enter the first number:"));
// let num2 = Number(prompt("Enter the second number:"));

// if (num1 > num2) {
//   document.writeln(num2 + " is the smallest number.");
// } else if (num2 > num1) {
//   document.writeln(num1 + " is the smallest number.");
// } else {
//   document.writeln("Both numbers are equal.");
// }

// 3)WAP TO CHECK WHETHER A CHARACTER IS ALPHABET OR NOT ?
  //  let str = String(prompt("enter a char"));
  //  if(str === '' || str === "" || str ===``){
  //   document.writeln("It is a alphabet")
  //  }else{
  //     document.writeln("It is not a alphabet")
  //  }

// 4)WAP TO CHECK WHETHER A GIVEN CHARACTER IS A SPECIAL CHARACTER OR NOT ?
// 5)WAP TO CHECK WHETHER THE ASCII VALUE OF CHARACTER IS EVEN OR ODD ? 

// let ch = prompt("enter any charecter");
// let ascii = ch.charCodeAt(0);
// if(ascii%2==0){
//   document.writeln(`it is ascii value ${ascii}`);
// }else{
//     document.write(`it is not  ascii value ${ascii}`);
// }

// SWITCH:
// 1)WAP TO CHECK GIVEN CHARACTER VOWEL OR NOT ? 

// let vow = prompt('enter a alphabet');
// switch (vow) {
//   case ( "A" ||  "a" || "E" ||  "e"||  "I" ||  "i" ||"O" || "o"||  "U" ||  "u" ):
//     document.writeln("Its is vowel ");
//     break;
//   default:
//     document.writeln("Its is not a  vowel");
//     break;
// }

// let vow = prompt('enter a alphabet');
// switch (vow) {
//   case 'a':
//   case 'e':
//   case 'i':
//   case 'o':
//   case 'u':
//     document.writeln(`${vow}  is a vowel`)
//     break;
//   default:
//     document.writeln(`${vow}  is not a vowel`)
//     break;
// }

// 2)WAP TO PRINT DAY NAME BY READING THE NUMBER OF THE DAY ?
// EX : I/P=>3  O/P=>TUESDAY    I/P=>7   O/P=>SATURDAY  I/P=>5   O/P=>THURSDAY 

// let num = parseInt(prompt('enter a number to know day'));
// switch (num) {
//   case 1:
//     document.writeln("Sunday");
//     break;
//      case 2:
//     document.writeln("Monday");
//     break;
//      case 3:
//     document.writeln("Tuesday");
//     break;
//      case 4:
//     document.writeln("Wednesday");
//     break;
//      case 5:
//     document.writeln("Thursday");
//     break;
//      case 6:
//     document.writeln("Friday");
//     break;
//      case 7:
//     document.writeln("Saturday");
//     break;

//   default:
//     document.writeln("please write only number between 1-7")
//     break;
// }
// 3)WAP TO PRINT NUMBER OF THE DAY BY READING THE NAME OF THE DAY ?
// EX : I/P=>TUESDAY O/P=>3      I/P=>SATURDAY O/P=>7 

// let str = String(prompt('enter a day to know number'));
// switch (str) {
//   case "Sunday":
//     document.writeln(1);
//     break;
//      case "Monday":
//     document.writeln(2);
//     break;
//      case "Tuesday":
//     document.writeln(3);
//     break;
//      case "Wednesday":
//     document.writeln(4);
//     break;
//      case "Thursday":
//     document.writeln(5);
//     break;
//      case "Friday":
//     document.writeln(6);
//     break;
//      case "Saturday":
//     document.writeln(7);
//     break;

//   default:
//     document.writeln("please write only day to know number of day")
//     break;

// 4)WAP TO PRINT THE DAY IS WORKING DAY OR NOT BY READING NUMBER OF THE DAY?
// EX: I/P=>03 O/P=>TUESDAY IS A WORKING DAY  I/P=>01   O/P=>SUNDAY IS NOT A WORKING DAY 


//  5)WAP TO PRINT NUMBER OF DAYS IN A MONTH BY READING MONTH NUMBER ?  EX: I/P=>4  O/P=>30, DAYS I/P=>11   
//  O/P=>30 DAYS , I/P=>3  O/P=>31 DAYS

// let monthNum = parseInt(prompt("Enter the month number(1-12) to know how many days in the month"));

// switch (monthNum) {
//   case 1:
//   case 3:
//   case 5:
//   case 7: 
//   case 8:
//   case 10:
//  case 12: 
//     document.writeln(" 31 days");
//     break;
//   case 4:
//   case 6:
//   case 9:
//   case 11: 
//    document.writeln(" 30 days");
//     break;
//   case 2:
//      document.writeln(" 28 days");
//     break;
//   default:
//     document.writeln("Enter only integer number 1-12")
//     break;
// }