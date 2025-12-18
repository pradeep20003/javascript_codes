// using the literals 

// let arr =[10, 'hello', 'by', true];
// console.log(arr);

// //using the new keyword 

// let arr1 = new Array(10,20,30);
// console.log(arr1);

// let arr = Array.of(2,3,4)
// console.log(arr);

// //acess the element from the array

// let hobbies =['reading', 'writing', 'playing cricket'];

// for(let i=0; i<hobbies.length; i++){
//     console.log(hobbies[i])
// }

// add the element by skratch method
// let a =[1,2,3];
// a[a.length] =40;
// console.log(a);

//methods of array :-

// 1.push
// 2.pop
// 3.shift
// 4.unshift
// 5.indexof kya aur kaha se
// 6.includes 
// 7.splice
// 8.slice
// 9.find 
// 10.findIndex

//Iteration Methods
// 1.forEach
// 2.for Of
// 3.for in
// 4.map
// 5.reduce
// 6.filter
// 7.some
// 8.every

//1. push:- push the element from the last.

// let arr1 =[1,2,3,4,5];
// arr1.push(100,200);
// console.log(arr1);

//2. pop:- remove  the element from the last.
// let arr2 =[1,2,3,4,5];
// let removeEle= arr2.pop();
// console.log(removeEle);
// arr2.push(100,200);
// console.log(arr2);

//3.shift:- remove the element from the beginning.
// let arr3 =[1,2,3,4,5];
// let removeEle= arr3.shift();
// console.log(removeEle);
// console.log(removeEle);
// console.log(arr3);


//4. unshift :- add the element from the begining
// let arr4 =[1,2,3,4,5];
// let removeEle= arr4.unshift(0,100, 200);
// console.log(removeEle);


//5.indexOf :- it will return the index of the element,

// let arr5 =[1,2,3,4,5,1,1,2,8];
// console.log(arr5.indexOf(1,2));  // kya chahiye aur kaha se 2yaha index number hai 

//6.include :- it check the data exist or not || boolean :- true of false

// let arr6 =['mern', 'java', 'python'];
// console.log(arr6.includes('mern')); 

//7.slice:- by using this we can extract the part of the array.
//Syntax :- slice(start index, end index) || end index- exclude

// let arr7 =[1,2,3,4,5,1,1,2,8];
// let slice1 =arr7.slice(4);  //without end index 
// let slice2 =arr7.slice(4,6); //with the end index // 6 means 6 tak nai jayega index
// console.log(slice1);
// console.log(slice2);

//8.splice :-by using this methods we can delete the element and in space of
//  deleting element and changing/adding.

//syntax:- splice(start index , deleteCount , item1, item2...........)

// let arr7 =[1,2,3,4,5,1,1,2,8];
// let splice1 =arr7.splice(3,4,100 ,200); // 4yaha pe hai kitne element app delete kar rahe hai
// console.log(arr7);
// console.log(arr7.length); //7
// console.log(splice1);

// 9.find :- based on the condition give the result (only one index result provide )
// find return only one value if condition is true if condition is not met then it give undefined

// let arr9 = [1,2,3,5,4,1,1,2,8];
// let returnElement = arr9.find((value)=>{
// return value>4;
// })
// console.log(returnElement)


// 10.findIndex :- based on the condition give the result as index



// function checkPalindrome(arr) {
//   let start = 0;
//   let end = arr.length - 1;

//   while (start < end) {
//     if (arr[start] === arr[end]) {
//       console.log("yes");
//       return;
//     }
//     start++;
//     end--;
//   }
//   console.log("no");
// }

// // Examples:
// checkPalindrome([1, 2, 3, 2, 1]);  // Yes
// checkPalindrome([1, 2, 3, 4, 5]);  // No





