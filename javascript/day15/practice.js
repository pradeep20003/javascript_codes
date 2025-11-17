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
// }4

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
function uniqueChars(str) {
  const counts = {};
  // count occurrences
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    counts[ch] = (counts[ch] || 0) + 1;
  }
  // collect characters whose count is 1
  const result = [];
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (counts[ch] === 1) {
      result.push(ch);
    }
  }
  return result;
}

// Example:
console.log(uniqueChars("swiss")); // ["w","i"]
console.log(uniqueChars("banana")); // ["b","n"]

//que:- write the program occurance of each character from the string
function charOccurrences(str) {
  const counts = {};
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    counts[ch] = (counts[ch] || 0) + 1;
  }
  // return the counts object
  return counts;
}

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




