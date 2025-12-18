Array :- 
-> Array is huge block of memory which is used to store the multiple values of different type.
-> Arrays in javascript are heterogenous, You can store the different type of data/element/value.
-> e.g. var arr = [2,'Hello',123.5,true]

to create an array :- 
we can create an array in two ways:- 

i) Using the array literals
ii) Using the new keyword

i) Using the literals
Syntax :- 

let/var/const identifier = [v1,v2,v3,v4];


ii) Using the new keyword 
Syntax :- 

let arr1 = new Array();

==================================

if you want to access the element from the array

Syntax :- 

array_obj_ref[index]

==============================


Methods of Array :- 
1. push
2. pop
3. shift
4. unshift 
5. indexOf
6. include 
7. splice
8. slice
9. find
10. findIndex


Iteration Methods :-
1. forEach
2. for of 
3. for in
4. map
5. reduce
6. filter
7. some 
8. every


1. Sum of all numbers

Prompt the user to enter n numbers (ask for n first), store them in an array, then output the sum of all elements.

<!-- let arr =[1,2,3,4,5];
let sum=0;
for(let i=0; i<arr.length; i++){
  sum= sum+ arr[i];
}
console.log(sum); -->

2. Count even & odd

Ask the user to input n numbers into an array. Then output how many of them are even and how many are odd.

<!-- function countEandO(arr){
let even =0;
let odd =0;
    for(let i=0; i<arr.length; i++){
        if(arr[i]%2 ===0){
            even++;
        }
        else{
            odd++;
        }
    }
      return { evenCount: even, oddCount: odd };
}
let arr =[1,2,3,4,5,6,7];
 console.log(countEandO(arr)); -->

3. Find maximum & minimum

Take an array of numbers from user input. Then output the maximum and minimum values in that array.

<!-- function MaxMin(arr){
    if (arr.length === 0) {
        // optional: handle empty array case
        return { max: undefined, min: undefined };
    }
    let max = arr[0];
    let min = arr[0];
    for(let i = 1; i < arr.length; i++){
        if(arr[i] > max){
            max = arr[i];
        }
        if(arr[i] < min){
            min = arr[i];
        }
    }
    return { max: max, min: min };
}

let arr = [200, 300, 400, 1, 3, 4];
console.log(MaxMin(arr));  // { max: 400, min: 1 }
 -->

4. Filter positive numbers, Filter negative numbers

User inputs n numbers into an array. Then create and output a new array containing only the positive numbers.
5. Filter negative numbers

Similar to #4 but output a new array of only the negative numbers.

<!--  function PositiveNegative(arr){
    const Negative =[];
    const Positive =[];

   for(let i=1; i<arr.length; i++){
    let val =arr[i];
    if(val>=0){
    Positive.push(val);
    }else if(val<0){
      Negative.push(val);
    }
   }
   return {Positive , Negative};
}

let arr=[200, 300, -400, -1, 3, 4, -9,-8];
let result =PositiveNegative(arr); -->
console.log("Positives:", result.Positive);
console.log("Negative:", result.Negative); -->


6. Replace negatives with zero

User enters numbers into array. Then transform the array so that every negative value becomes 0, and output the transformed array.

<!-- function replaceWithZero(arr){
    return arr.map((num)=> num<0 ? 0:num);
}
let arr= [1,2,-3,-4,5,6,-8,-10];
let result =replaceWithZero(arr);
console.log(result); -->


7. Sum of elements at even indices

User inputs numbers into an array. Then compute the sum of elements that are at even indices (0, 2, 4, …) and output it.

<!-- function sumEvenIndex(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 0) {
      sum += arr[i];
    }
  }
  return sum;
}

let arr = [2, 3, 3, 5, 6, 7, 9, 10];
let result = sumEvenIndex(arr);
console.log(result);   -->


8. Sum of elements at odd indices

<!-- function sumEvenIndex(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (i % 2 !== 0) {
      sum += arr[i];
    }
  }
  return sum;
}
let arr = [2, 3, 3, 5, 6, 7, 9, 10];
let result = sumEvenIndex(arr);
console.log(result);   -->


9. Check if array is sorted (ascending)

After user input of numbers, check whether the array is sorted in ascending order. Output “yes” or “no”.

<!-- function isAscending(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return "no";
    }
  }
  return "yes";
}

// Example usage:
console.log(isAscending([1, 2, 3, 4, 5]));  // → "yes"
console.log(isAscending([1, 2, 2, 3, 1]));  // → "no" -->

10. Reverse the array

User enters numbers. Then output the array reversed (not modifying original or you may modify, but output reversed).

<!-- function reverseArr(arr){
    let rev =[];
    for(let i=arr.length -1; i>=0; i--){
       rev.push(arr[i]);
    }
    return rev;
}

let arr = [1,2,3,4,5,1,1,2,8];
let result = reverseArr(arr);
console.log(result); -->

11. Remove duplicates

User inputs numbers. Then output a new array where duplicates are removed (only unique values remain).

12. Count duplicates

User inputs numbers. Then output how many duplicate elements there are (for example, count how many values repeat).

<!-- const arr = [1, 2, 3, 1, 2, 4, 5, 1, 2];

// Function to count occurrences
function countOccurrences(array) {
  const counts = {};
  
  array.forEach(value => {
    // If the value key already exists, increment; else start at 1
    counts[value] = (counts[value] || 0) + 1;
  });
  
  return counts;
}

// Use it:
const result = countOccurrences(arr);
console.log(result);
// Output will be something like: { '1': 3, '2': 3, '3': 1, '4': 1, '5': 1 } -->


13. Find second largest

User inputs numbers. Then output the second largest number in the array.
  <!-- function SecondLargest(arr){
    let max =0;
    let secondMax=0;
    for(let i=0; i<arr.length; i++){
        if(arr[i]>max){
            max=arr[i];
        }
    }
        for(let i=0; i<arr.length; i++){
            if(arr[i]>secondMax && arr[i]!=max){
            secondMax =arr[i];
            }
        }
           return secondMax;
  }

let arr =[2,5,8,3,8,9,4,2];
let result =SecondLargest(arr);
console.log(result); -->

                       OR ||||||||||||||||||||||||||||||||                 

<!-- let arr = [1,2,3,4,5,1,1,2,8];
const arrsort = arr.sort((a,b)=> b-a);
let result = arr[1];
console.log(result); -->


14. Move zeros to end

User inputs numbers. Then modify the array so that all zeros are moved to the end, while the order of non-zero elements remains the same. Output the result.
<!-- 
function moveZerosToEnd(arr) {
  let nonZeroPos = 0;                // position to place next non-zero
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      // swap element at i with element at nonZeroPos
      [arr[nonZeroPos], arr[i]] = [arr[i], arr[nonZeroPos]];
      nonZeroPos++;
    }
  }
  return arr;
}

// Example usage:
let arr = [1, 0, 2, 0, 3, 0, 4];
console.log(moveZerosToEnd(arr));  // [1, 2, 3, 4, 0, 0, 0] -->


//////////////////////OR///////////////////////////////
<!-- function replaceWithZeroAndMoveZeros(arr) {
  // First pass: replace negatives with 0
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
      arr[i] = 0;
    }
  }

  // Second pass: move all zeros to the end (in-place)
  let nonZeroPos = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      // swap arr[i] and arr[nonZeroPos]
      [ arr[nonZeroPos,arr[i]] = [ arr[i], arr[nonZeroPos]];
      nonZeroPos++;
    }
  }

  return arr;
}

let arr = [1,2,-3,0,-4,5,0,0,6,-8,-10];
let result = replaceWithZeroAndMoveZeros(arr);
console.log(result);
// Expected output: [1,2,5,6,0,0,0,0,0,0,0] -->



15. Rotate array right by k

User inputs numbers and also inputs a value k. Then rotate the array to the right by k positions and output the rotated array.

16. Sum of two largest
User inputs numbers. Then find and output the sum of the two largest numbers in that array.

<!-- let arr = [1,2,3,4,5,1,1,2,8];
const arrsort = arr.sort((a,b)=> b-a);
let result = arr[0] + arr[1];
console.log(result); -->

17. Remove a given value

User inputs numbers into array, then prompts for a value v. Remove all occurrences of v from the array and output the resulting array.

18. Unique values that appear once

User inputs numbers. Then output only those numbers which appear exactly once in the array.

19. Count prime numbers

User inputs numbers. Then count how many are prime numbers and output the count.

<!-- function isPrime(n) {
  if (n <= 1) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

// main function to count primes in an array
function countPrimesInArray(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];
    if ( isPrime(value)) {
      count++;
    }
  }
  return count;
}

// example usage
const arr = [2, 5, 8, 3, 8, 9, 4, 2];
const result = countPrimesInArray(arr);
console.log(result);  // expected output: 4 (2,5,3,2) -->

20. Segregate even & odd (in array)

User inputs numbers. Then output an array where all even numbers come first, followed by all odd numbers (relative order within evens/odds maintained).

<!-- function evenOdd(arr){
  let even =[];
  let odd =[];
  for(let i= 0; i<arr.length; i++){
    if(arr[i]%2 ===0){
    even.push(arr[i]);
    }
    else {
      odd.push(arr[i]);
    }
  }
  return{even, odd};
}

let arr= [0,4,5,2,7,9,0,10 ,5,1];

let result =evenOdd(arr);
console.log(result.even);
console.log(result.odd); -->

21. Cumulative sum array

User enters numbers. Then produce a new array where each element at index i is the sum of all numbers from index 0 to i of the original array. Output that new array.

<!-- function cumulativeSum(arr) {
  const result = [];
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    result.push(sum);
  }
  return result;
}

// Example usage:
const arr = [2, 7, 9, 4, 3];
console.log(cumulativeSum(arr)); // [2, 9, 18, 22, 25] -->

22. Check palindrome array

User enters numbers. Check if the array is a palindrome (reads same forwards and backwards). Output “yes” or “no”.
<!-- function checkPalindrome(arr) {
  let start = 0;
  let end = arr.length - 1;

  while (start < end) {
    if (arr[start] === arr[end]) {
      console.log("yes");
      return;
    }
    start++;
    end--;
  }
  console.log("no");
}

// Examples:
checkPalindrome([1, 2, 3, 2, 1]);  // Yes
checkPalindrome([1, 2, 3, 4, 5]);  // No -->


23. Find missing number in 1-N

If user enters numbers from 1 to N but one number is missing, find the missing one. (You can ask for N then for N-1 numbers.) Output the missing number. 

<!-- let arr= [1,2,3,4,5,7,9,11];
let MaxNum = Math.max(...arr);
let missingNumber =[];
for(let i=0; i<=MaxNum; i++){ //0<11
  if(!arr.includes(i)){
    missingNumber.push(i);
  }
}
console.log(missingNumber); -->

/////////////////////////////OR////////////////////////////////////

<!-- let arr = [1,2,3,4,-5,7,9,11];
let minNum = Math.min(...arr);
let maxNum = Math.max(...arr);
let missingNumbers = [];
for (let i = minNum; i <= maxNum; i++) {
  if (!arr.includes(i)) {
    missingNumbers.push(i);
  }
}
console.log(missingNumbers); -->


24. Pair sum equals target

User inputs numbers into array, then inputs a target sum T. Output yes if there is any pair of distinct elements in the array whose sum equals T; otherwise output “no”.

25. Subarray with max sum (Kadane’s)

User enters numbers (can be negative too). Then find the maximum subarray sum (contiguous) and output that sum.

26. Count inversions (basic)

User enters numbers into array. Then count how many inversions (i < j but a[i] > a[j]) there are. Output the count.

27. Merge two sorted arrays
Ask user to input size and numbers of first sorted array, then of second sorted array. Then output the merged sorted array.

<!-- let arr1 =[ 2,5,-6,7,-1,9];
let arr2 = [3,9,0,1,4,2];
let combine = [...arr1, ...arr2];
let result =combine.sort((a,b)=>a-b);
console.log(result); -->

28. Find duplicates & their counts   // dairy me 26que

User inputs numbers. Then output each unique number which appears more than once along with how many times it appears.

29. Sort array by frequency 

User inputs numbers. Then sort the array by frequency of each element (lowest frequency elements first). Output the sorted result (ties can be broken arbitrarily or by value).

30. Balance array sums

User inputs numbers. Then find an index where the sum of numbers to the left equals the sum of numbers to the right (excluding the index). Output that index if exists, else output “none”.




<!-- que:- compare two array equal or not -->
<!-- function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

// Usage:
const arr1 = [1, 2, 3];
const arr2 = [1, 2, 3];
console.log(arraysEqual(arr1, arr2)); // true

const arr3 = [1, 3, 2];
console.log(arraysEqual(arr1, arr3)); // false -->



<!-- or=============================
 -->
<!-- const isEqual = JSON.stringify(arr1) === JSON.stringify(arr2); -->


<!-- intersection of two array  -->
<!-- function intersect(arr1, arr2) {
  return arr1.filter(item => arr2.includes(item));
}

// Example:
const a = [1, 2, 3, 4, 5];
const b = [3, 4, 5, 6, 7];
console.log(intersect(a, b)); // [3, 4, 5] -->

