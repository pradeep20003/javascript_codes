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


// Check if one string is a substring of another string (without built‐in methods)

function isSubstring(s, t) {
  if (t.length > s.length) return false;
  for (let i = 0; i <= s.length - t.length; i++) {
    let j = 0;
    while (j < t.length && s[i + j] === t[j]) {
      j++;
    }
    if (j === t.length) return true;
  }
  return false;
}
console.log(isSubstring("hello world", "world"))

// write the code of the longest palindromic substring 
function longestPalindrome(s) {
  let max = "";
  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j <= s.length; j++) {
      let sub = s.slice(i, j);
      if (sub === sub.split('').reverse().join('') && sub.length > max.length) {
        max = sub;
      }
    }
  }
  return max;
}

// Example usage:
console.log(longestPalindrome("babad")); // Outputs "bab" or "aba"
console.log(longestPalindrome("cbbd"));  // Outputs "bb"


// 19. Remove all non-alphabet characters

// Reverse digits of a number

// Check palindrome number

// Count even and odd digits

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


// Check if string contains only digits////////////////////////

// Extract digits from a string///////////////////////////

// Sum of digits in an alphanumeric string/////////////////////////

// Find frequency of characters (including digits)//////////////////////////

// Check if string is numeric palindrome (numbers only)

// Count alphabets, digits, and symbols//////////////////////////////

// Count repeated digits//////////////////////////////////////
// Count the number of digits in a string.////////////////////////////



////////////////////////////or/////////////////////////   saste que 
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

// Count the number of lowercase letters in a string.


// Count the number of special characters in a string.


// Count the number of consonants in a string.

// Print the ASCII value of each character in a string.

// Check if all characters in a string are digits.



// let num = "123489";
// let sum = 0;
// for (let d of num) if (d % 2 == 0) sum += +d;
// console.log("Sum of even digits:", sum);
