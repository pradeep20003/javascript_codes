// let s= 'pradeep'
// console.log(s);

// let s1= "I' am software developer";
// console.log(s1);

// let s3= `name
// debugshala 
// pradeep`
// console.log(s3);


// Methods of String  -> variables and methods
// 1. toUppperCase()
// let s1 = "praDEep";
// console.log(s1.toUpperCase());

// 2. toLowerCase()
// let s1 = "praDEep";
// console.log(s1.toLowerCase());

// 3. startsWith()
// let s3 ="my name is debugshala";
// console.log(s3.startsWith("My"));

// 4. endsWith()

// let s3 ="my name is debugshala";
// console.log(s3.endsWith("debugshala"));

// // 5. includes()
// let s5= "debugshala to bizfy"
// console.log(s5.includes('to'));

// // 6. split()
// let s6="Pradeep Singh"
// console.log(s6.split(''));

// 7. charCodeAt()
// let s7 ='pradeep'
// console.log(s7.charCodeAt(2));

// 8. subString() // it not take negative value
let s7 ='pradeep'
// console.log(s7.substring(2,4));
// console.log(s7.substring(-2,-4));

// 9. slice()
// let s12 ="debugshala";
 // let slice1 =s12.slice(2,5);
// let slice1 =s12.slice(-2,-5);
// console.log(slice1);

// 10. length
// let s7 ='pradeep'
// console.log(s7.length);


// 11. trim()
// let s14 = "      pradeep";
// console.log(s14.trim());

// 12. charAt()
// let s13 ="debugshala";
// let char2=s13.charAt(4);
// console.log(char2);


// 13. repeat()
// let s7 ='pradeep '
// console.log(s7.repeat(3));

// 14. replace()
// let s7 ='indore to ujjain'
// console.log(s7.replace("ujjain", "rewa"));

// 15.replaceAll
// let s7 ='debug debug debug'
// console.log(s7.replaceAll("bug", "fix"));


// 20. Capitalize the first letter of each word
// let str = "hello world from javascript";
// let result = str
//   .split(" ")
//   .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//   .join(" ");
// console.log(result); // "Hello World From Javascript"

// 25. Find the longest word in a sentence
// let str = "I love JavaScript programming";
// let words = str.split(" ");
// let longest = words.reduce((a, b) => (a.length > b.length ? a : b));
// console.log(longest); // "programming"


// 28. Sort characters alphabetically
let str = "javascript";
console.log(str.split("").sort().join("")); // "aacijprstv"

// let str = "Javascript";
// let sorted = str.toLowerCase().split("").sort().join("");
// console.log(sorted); // "aacijprstv"

// 29. Check if two strings are anagrams
// let str1 = "listen";
// let str2 = "silent";
// let isAnagram =
//   str1.split("").sort().join("") === str2.split("").sort().join("");
// console.log(isAnagram); // true

// 19. Remove all non-alphabet characters
let str2 = "He!@#123llo";
console.log(str2.replace(/[^a-zA-Z]/g, "")); // "Hello"

// Sum of digits in a number
// let num = prompt("Enter a number:");
// let sum = 0;
// for (let d of num) sum += +d;
// console.log("Sum of digits:", sum);


// Reverse digits of a number

// Check palindrome number

// Count even and odd digits

// Find largest digit
// let num = "12345678";
// let num1= num.split('')
// let max = 0;
// for (let d of num1) 
//     if (d > max) 
//         max = d;
// console.log("Largest digit:", max);

////////////////////////or///////////////////////
// let num = "12345678";
// let max = Math.max(...num.split('').map(Number));
// console.log("Largest digit:", max);

// Find smallest digit

// Check Armstrong number

// Check strong number (sum of factorials of digits)

// Check neon number (sum of digits of square equals number)

// Count digits in number

// Sum of even digits

// Sum of odd digits

// Check if digits are ascending

// Find frequency of each digit //////////////////////////////////////////////

// Remove duplicate digits

// Count prime digits

// Replace zeros with ones/////////////////////////////////////////////

// Find sum of squares of digits

// Find difference between sum of even and odd digits

// Check if number is perfect

// Convert number to string and count vowels (numerical string mix)
// let input ="1c423ebbiou";
// // Convert to string (in case user enters a number)
// let str = input.toString();
// let str2=str.toLowerCase();
// let count = 0;
// for (let ch of str2) {
//   if ("aeiou".includes(ch)) count++;
// }
// console.log("Vowel count:", count);

// Check if string contains only digits////////////////////////

// Extract digits from a string///////////////////////////

// Sum of digits in an alphanumeric string/////////////////////////

// Find frequency of characters (including digits)//////////////////////////

// Check if string is numeric palindrome (numbers only)

// Count alphabets, digits, and symbols//////////////////////////////

// Count repeated digits//////////////////////////////////////

// Sort digits in ascending order
// let num = prompt("Enter a number:");
// let sorted = num.split('').sort().join('');
// console.log("Sorted digits:", sorted);


////////////////////////////or/////////////////////////
// Count the number of characters in a string.

// Convert a string to uppercase.

// Convert a string to lowercase.

// Count the number of vowels in a string.

// Reverse a string.

// Check if a string is a palindrome.

// Count the number of words in a sentence.

// Replace all spaces in a string with hyphens.

// Find the first character of a string.

// Find the last character of a string.

// Count the occurrences of a specific character in a string.

// Check if a string contains a given substring.

// Concatenate two strings.

// Extract a substring from a given string.

// Check if a string starts with a given word.

// Check if a string ends with a given word.

// Remove all spaces from a string.

// Count the number of digits in a string.
// let str = prompt("Enter a string:");
// let count = 0;
// for (let ch of str) if (!isNaN(ch) && ch !== " ") count++;
// console.log("Digits:", count);


// Count the number of uppercase letters in a string.
// let str = prompt("Enter a string:");
// let count = 0;
// for (let ch of str) if (ch >= 'A' && ch <= 'Z') count++;
// console.log("Uppercase letters:", count);


// Count the number of lowercase letters in a string.

// Count the number of special characters in a string.

// Remove all vowels from a string.
// let str = prompt("Enter a string:");
// console.log(str.replace(/[aeiouAEIOU]/g, ""));


// Replace a specific character in a string with another character.
// let str = prompt("Enter a string:");
// let oldCh = prompt("Character to replace:");
// let newCh = prompt("Replace with:");
// console.log(str.replaceAll(oldCh, newCh));


// Count the number of consonants in a string.

// Print the ASCII value of each character in a string.

// Check if all characters in a string are digits.

// Remove duplicate characters from a string.

// Find the longest word in a sentence.

// let sentence = prompt("Enter a sentence:");
// let words = sentence.split(" ");
// let longest = "";

// for (let word of words) {
//   if (word.length > longest.length) {
//     longest = word;
//   }
// }

// console.log("The longest word is:", longest);
