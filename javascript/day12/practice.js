// JavaScript String Methods – Intermediate Level Questions
// 1. Take a string input from the user and convert only the first and last character 
// to uppercase using string methods.

// let str = "debugshala";
// let first = str.charAt(0).toUpperCase();
// let last = str.charAt(str.length -1).toUpperCase();
// let middle = str.slice(1,-1);
// console.log(first + middle +last);

// 2. Given a sentence, check whether it starts with 'The' and ends with a period ('.').
// let str = "The name is chingum.";
// let first = str.startsWith("The");
// let end = str.endsWith(".");
// console.log(`it start from The ${first}+" " and end from ".+${end}`);

// 3. Write a program to count how many times the word 'JavaScript' appears in a given paragraph
//  using includes() and split().

// let str = "javascript indore javascript rewa javascript";
// let convert = str.split(" ");
// let count =0;
// for(let change of convert){
//     if(change.includes('javascript'))
//         count++;
// }
// console.log(count);

// 4. Extract the last 4 characters of any string using slice().
// let str ="pradeep";
// let len = str.length;
// let result = str.slice(-4,len);
// console.log(result);

// 5. Replace all occurrences of the word 'bug' with 'fix' in the string 'debug 
// debug debug'.

// let s7 ='debug debug debug'
// console.log(s7.replaceAll("bug", "fix"));

// 6. Given the string 'HelloWorld', split it into two equal halves and print both parts.

// let str = "HelloWorld";
// let mid = Math.floor(str.length / 2);  // find middle index
// let firstHalf = str.substring(0, mid);
// let secondHalf = str.substring(mid);

// console.log(firstHalf);   // “Hello”
// console.log(secondHalf);  // “World”

// 7. Use charCodeAt() to find the ASCII value of every character in the word 'Skill'.
// let word = "Skill";
// for (let i = 0; i < word.length; i++) {
//   console.log(word[i] + " → " + word.charCodeAt(i));
// }


// 8. Take a string '   JavaScript   ' and remove extra spaces using trim() before
//  converting it to uppercase.
// let str = '   JavaScript   ';
// let trim1 = str.trim();
// let result = trim1.toUpperCase();
// console.log(result);  

// 9. Create a program that checks if a given word is a palindrome.
// let str = "madam";
// let rev = str.split('').reverse().join('');
// console.log(str === rev ? "Palindrome" : "Not Palindrome");

// 10. Extract the domain name from an email address (e.g., 'user@gmail.com' → 'gmail.com') using substring() or slice().
    // let email ="user@gmail.com"
    // let domain = email.substring(email.indexOf("@")+1);
    // console.log(domain);
    
// 11. Replace the first occurrence of 'debug' with 'learn' in the sentence 'debug debug debug shala'.
// let str ='debug debug debug shala'
// console.log(str.replace("debug", "learn"));

// 12. Find the middle character of a string using length and charAt().

// let str = "HelloWorld";
// let mid = Math.floor(str.length / 2); 
// let result= str.charAt(mid);
// console.log(result);

// 13. Convert a multiline template string into an array of individual lines using split().
// let text = `my name is pradeep
// i am from rewa
// i live in indore`;
// let lines = text.split('\n');  // Split by newline character
// console.log("Array of lines:", lines);

// 14. Combine two strings in lowercase and uppercase alternately (first lowercase, second uppercase).
// let str1 = "pradeep";
// let str2 = "singh"
// let result = str1.toLowerCase() + " " + str2.toUpperCase();
// console.log(result);



// 15.Sort digits in ascending order
// let num = prompt("Enter a number:");
// let sorted = num.split('').sort().join('');
// console.log("Sorted digits:", sorted);

// 16.Count the number of uppercase letters in a string.
// let str = "Pradeep Singh";
// let count = 0;
// for (let ch of str) if (ch >= 'A' && ch <= 'Z') count++;
// console.log("Uppercase letters:", count); //2


// 17.Sum of digits in a number
// let num = "1234554";
// let sum = 0;
// for (let d of num) sum += +d;
// console.log("Sum of digits:", sum);

//18. Find largest digit

// let num = "12345678";
// let num1= num.split('')
// let max = 0;
// for (let d of num1) 
//     if (d > max) 
//         max = d;
// console.log("Largest digit:", max);

// 19.reverse the string and another que is check palindeone 
// let str="pradeep singh";
// let rev=" ";
// for(let i=0; i<str.length; i++){
// rev = str.charAt(i) + rev;
// }
// console.log(rev)
// console.log((rev===str) ? "palindrone" : "not palindrone");

//20. reverse the word 
// let str="pradeep hello debugshala";
// let str2= str.split(' ').reverse().join(" ");
// console.log(str2);

//21.reverse all letters 
// function reverseString(str) {
//   let res = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     res += str[i];
//   }
//   return res;
// }

// let str="pradeep hello debugshala";
// console.log(reverseString(str));



// 22. find the index of the ravi
// let arr = [
//   { name: "pradeep", age: 21, address: "indore" },
//   { name: "ravi",    age: 22, address: "rewa"   },
//   { name: "piyush",  age: 23, address: "delhi"  }
// ];

// 23. Use findIndex to locate the index based on the name property
// const indexOfRavi = arr.findIndex(person => person.name === "ravi");

// console.log(indexOfRavi);  // this will log: 1


//24:- write the program find the unique char from the string
// function uniqueChars(str) {
//   const result = [];
//   for (let i = 0; i < str.length; i++) {
//     const ch = str[i];
//     if (ch === " ") continue;                              // skip space if you want
//     if (str.indexOf(ch) === str.lastIndexOf(ch)) {
//       result.push(ch);
//     }
//   }
//   return result;
// }
// console.log(uniqueChars("swiss")); // ["w","i"] 
// console.log(uniqueChars("banana")); // ["b","n"]


// 25.) Remove all duplicate characters from a string and print one time
// function removeDuplicates(str) {
//   let result = "";
//   const seen = {};
//   for (let i = 0; i < str.length; i++) {
//     const ch = str[i];
//     if (!seen[ch]) {
//       seen[ch] = true;
//       result += ch;
//     }
//   }
//   return result;
// }

// // Example:
// console.log(removeDuplicates("banana")); // “ban”
// console.log(removeDuplicates("aabbcc")); // “abc”



// 26.count vowels in a string  ex:- "javascript" ->3
// let str=  "javascript";
// let count = 0;
// for (let ch of str) {
//   if ("aeiou".includes(ch)) {
//    count++;
//   }
// }
// console.log( count);


//que:- print the vowel character in a string;
// let str=  "jaaei ouu";
// for (let ch of str) {
//   if ("aeiou".includes(ch)) {
//     console.log(ch)
//    ch++;
//   }
// }

//27. Convert number to string and count vowels (numerical string mix)
// let input ="1c423ebbiou";
// // Convert to string (in case user enters a number)
// let str = input.toString();
// let str2=str.toLowerCase();
// let count = 0;
// for (let ch of str2) {
//   if ("aeiou".includes(ch)) count++;
// }
// console.log("Vowel count:", count);

//28. count words in a sentence 
// let str1=  "javascript is high level language";
// let str2 = str1.split(' ')
// let count =0;
// for(let i=0; i<str2.length; i++){
//    count++;
// }
// console.log(count)



//29:- write the program occurance of each character from the string
// let str = "pradeep is a good boy";
// let arr = str.split('');
// let freq = {};

// for (let i = 0; i < arr.length; i++) {
//   let ch = arr[i];
//   if (ch === " ") {
//     continue;
//   } else {
//     // if this character already counted, increment, else set to 1
//     if (freq[ch]) {
//       freq[ch]++;
//     } else {
//       freq[ch] = 1;
//     }
//   }
// }
// console.log(freq);

//30:- write the program occurance of each character from the string
// let str = "pradeep is a good boy";
// let arr = str.split('');
// for(let i=0; i<arr.length; i++){
//   let count =0;
//   for(let j=0;j<arr.length; j++){
//     if(arr[i]==arr[j] && i>j){
//       break;
//     }
//      if (arr[i] === " ") {
//     continue;
//   } 
//     if(arr[i]==arr[j]){
//       count++;
//     }
//   }
//   if(count>0){
//     console.log( arr[i], count);
//   }
// }

// 31. Capitalize the first letter of each word
// let str = "hello world from javascript";
// let result = str
//   .split(" ")
//   .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//   .join(" ");
// console.log(result); // "Hello World From Javascript"

// 32. Find the longest word in a sentence
// let str = "I love JavaScript programming";
// let words = str.split(" ");
// let longest = words.reduce((a, b) => (a.length > b.length ? a : b));
// console.log(longest); // "programming"

//////////////////////////OR////////////////////////
// let sentence = "Enter a sentence:";
// let words = sentence.split(" ");
// let longest = "";

// for (let word of words) {
//   if (word.length > longest.length) {
//     longest = word;
//   }
// }

// console.log("The longest word is:", longest);


// 33. Sort characters alphabetically
// let str = "javascript";
// console.log(str.split("").sort().join("")); // "aacijprstv"

// let str = "Javascript";
// let sorted = str.toLowerCase().split("").sort().join("");
// console.log(sorted); // "aacijprstv"

// 34. Check if two strings are anagrams
// let str1 = "listen";
// let str2 = "silent";
// let isAnagram =
//   str1.split("").sort().join("") === str2.split("").sort().join("");
// console.log(isAnagram); // true


// 35.Check if a given string is a palindrome

// function isPalindrome(str) {
//   let i = 0, j = str.length - 1;
//   while (i < j) {
//     if (str[i] !== str[j]) {
//       return false;
//     }
//     i++;
//     j--;
//   }
//   return true;
// }


//36.Count the number of vowels in a string

// function countVowels(str) {
//   const vowels = { a:1,e:1,i:1,o:1,u:1,
//                    A:1,E:1,I:1,O:1,U:1 };
//   let count = 0;
//   for (let i = 0; i < str.length; i++) {
//     if (vowels[str[i]]) count++;
//   }
//   return count;
// }
// let str ="aaeeiouuu";
// console.log(countVowels(str))

//37. Count the number of consonants in a string

// function countConsonants(str) {
//   const vowels = { a:1,e:1,i:1,o:1,u:1,
//                    A:1,E:1,I:1,O:1,U:1 };
//   let count = 0;
//   for (let i = 0; i < str.length; i++) {
//     const ch = str[i];
//     if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z')) {
//       if (!vowels[ch]) count++;
//     }
//   }
//   return count;
// }
// str="pradeep"
// console.log(countConsonants(str))

//38. Remove all vowels from a string.
// let str = prompt("Enter a string:");
// console.log(str.replace(/[aeiouAEIOU]/g, ""));

// 39. Count uppercase letters
// let str = prompt("Enter a string:");
// let count = 0;
// for (let ch of str) if (ch >= 'A' && ch <= 'Z') count++;
// console.log("Uppercase letters:", count);  

//40. Check if one string is a substring of another string (without built‐in methods)
// function isSubstring(s, t) {
//   if (t.length > s.length) return false;
//   for (let i = 0; i <= s.length - t.length; i++) {
//     let j = 0;
//     while (j < t.length && s[i + j] === t[j]) {
//       j++;
//     }
//     if (j === t.length) return true;
//   }
//   return false;
// }
// console.log(isSubstring("hello world", "world"))

///////////////////////OR//////////////////////////////

// function isSubstring(s, t) {
//   return s.includes(t);
// }
// console.log(isSubstring("hello world", "world")); // true

// //41. write the code of the longest palindromic substring 

// function longestPalindrome(s) {
//   let max = "";
//   for (let i = 0; i < s.length; i++) {
//     for (let j = i + 1; j <= s.length; j++) {
//       let sub = s.slice(i, j);
//       if (sub === sub.split('').reverse().join('') && sub.length > max.length) {
//         max = sub;
//       }
//     }
//   }
//   return max;
// }

// // Example usage:
// console.log(longestPalindrome("babad")); // Outputs "bab" or "aba"
// console.log(longestPalindrome("cbbd"));  // Outputs "bb"


