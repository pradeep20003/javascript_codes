// let arr =[ 1,2,3,4,4,5,6,2,3,4,5,]
// for(let i=0; i<arr.length; i++){
// let count = 0;
//     for(let j=0; j<arr.length; j++){
//         if(arr[i]==arr[j] && i>j){
//             break;
//         }
//         if(arr[i]==arr[j]){
//         count++
//         }
//     }
//     if(count>0){
//     console.log(arr[i] + "appears" + count);
// }
// }

// let arr =[ 1,2,3,4,4,5,6,2,3,4,5,]
// for(let i=0; i<arr.length; i++){
//     let count = 0;
//     for(let j=0; j<arr.length; j++){
//         if(arr[i]==arr[j] && i>j){
//             break;
//         }
//         if(arr[i]==arr[j]){
//         count++;
//         }
//     }
//     if(count>1){
//     console.log(arr[i] + "appears" + count);
// }
// }

// sort array by the using method sort 
// let arr =[1,4,5,29, 5,0,7];
// let res=arr.sort((a,b)=> b-a);
// console.log(res);

// let str="pradeep ";
// let rev=" ";
// for(let i=0; i<str.length; i++){
// rev = str.charAt(i) + rev;
// }
// console.log((rev===str) ? "palindrone" : "not palindrone");

// let str="pradeep hello debugshala";
// let str2= str.split(' ').reverse().join(" ");
// console.log(str2);

// function reverseString(str) {
//   let res = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     res += str[i];
//   }
//   return res;
// }
// let str="pradeep hello debugshala";
// console.log(reverseString(str));



// que:- find the index of the ravi
// let arr = [
//   { name: "pradeep", age: 21, address: "indore" },
//   { name: "ravi",    age: 22, address: "rewa"   },
//   { name: "piyush",  age: 23, address: "delhi"  }
// ];

// // Use findIndex to locate the index based on the name property
// const indexOfRavi = arr.findIndex(person => person.name === "ravi");

// console.log(indexOfRavi);  // this will log: 1


//que:- write the program find the unique char from the string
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


// 1) Remove all duplicate characters from a string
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



// 1.count vowels in a string  ex:- "javascript" ->3
//2. count words in a sentence 
//3.multiply by 5 of each number and return the array using the map method 

// let str=  "javascript";
// let count = 0;
// for (let ch of str) {
//   if ("aeiou".includes(ch)) {
//    count++;
//   }
// }
// console.log( count);


// let str1=  "javascript is high level language";
// let str2 = str1.split(' ')
// let count =0;
// for(let i=0; i<str2.length; i++){
//    count++;
// }
// console.log(count)



//que:- write the program occurance of each character from the string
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

//que:- write the program occurance of each character from the string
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
