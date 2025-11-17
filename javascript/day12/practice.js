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

// 10. Repeat a user-given string N times using repeat(), where N is also taken from user input.
// 11. Extract the domain name from an email address (e.g., 'user@gmail.com' → 'gmail.com') using substring() or slice().
    // let email ="user@gmail.com"
    // let domain = email.substring(email.indexOf("@")+1);
    // console.log(domain);
    
// 12. Replace the first occurrence of 'debug' with 'learn' in the sentence 'debug debug debug shala'.
// let str ='debug debug debug shala'
// console.log(str.replace("debug", "learn"));

// 13. Find the middle character of a string using length and charAt().

// let str = "HelloWorld";
// let mid = Math.floor(str.length / 2); 
// let result= str.charAt(mid);
// console.log(result);

// 14. Convert a multiline template string into an array of individual lines using split().
// let text = `my name is pradeep
// i am from rewa
// i live in indore`;
// let lines = text.split('\n');  // Split by newline character
// console.log("Array of lines:", lines);

// 15. Combine two strings in lowercase and uppercase alternately (first lowercase, second uppercase).
// let str1 = "pradeep";
// let str2 = "singh"
// let result = str1.toLowerCase() + " " + str2.toUpperCase();
// console.log(result);
