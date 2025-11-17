
1. Remove duplicates.

User inputs numbers. Then output a new array where duplicates are removed (only unique values remain).
<!-- let arr= [3,5,2,7,8,9,5,2,7,8,3];
let b=[];
let index =0;
for(let i=0; i<arr.length; i++){
  for(let j=0; j<arr.length; j++){
    if(arr[i]==arr[j] && i>j){
      break;
    }
    if(arr[i]==arr[j] && i==j){
      b[index]= arr[i];
      index++;
      break;
    }
  }
}

for(let b1 of b){
  console.log(b1);
} -->

2. Count duplicates.

User inputs numbers. Then output how many duplicate elements there are (for example, count how many values repeat).

<!-- let arr= [3,5,2,7,8,9,3,5,8,6,1,0];
let count1=0;
for(let i=0; i<arr.length; i++){
  let count =0;
  for(let j=0;j<arr.length; j++){
    if(arr[i]==arr[j] && i>j){
      break;
    }
    if(arr[i]==arr[j]){
      count++;
    }
  }
  if(count>1){
    count1++;
  }
}
console.log(count1); -->


3. Rotate array right by k.

User inputs numbers and also inputs a value k. Then rotate the array to the right by k positions and output the rotated array.
<!-- function rotateRight(arr, k) {
  const n = arr.length;
  if (n === 0) return arr;
  k = k % n;         // handle k > n
  const result = new Array(n);
  for (let i = 0; i < n; i++) {
    // the element at i will go to position (i + k) % n
    const newPos = (i + k) % n;
    result[newPos] = arr[i];
  }
  return result;
}

// Example:
console.log(rotateRight([1,2,3,4,5,6,7], 3));  // [5,6,7,1,2,3,4]
console.log(rotateRight([1,2,3,4,5], 2));      // [4,5,1,2,3]

Explanation:
Compute n = length of array.

Simplify k by doing k = k % n so that if k is larger than n, you only rotate by the remainder.

Create a new array result of the same length.

For each original index i, compute where it will go after rotation: (i + k) % n, and place arr[i] there.

Return the new rotated array.

Time complexity: O(n). Space complexity: O(n) (because of the extra array). -->
4. Remove a given value.

User inputs numbers into array, then prompts for a value v. Remove all occurrences of v from the array and output the resulting array.

5. Unique values that appear once

User inputs numbers. Then output only those numbers which appear exactly once in the array.

<!-- let arr= [3,5,2,7,8,9,3,5,8,6,1,0];
for(let i=0; i<arr.length; i++){
  let count =0;
  for(let j=0;j<arr.length; j++){
    if(arr[i]==arr[j] && i>j){
      break;
    }
    if(arr[i]==arr[j]){
      count++;
    }
  }
  if(count==1){
   console.log(arr[i] + " appears" + count);
   
  }
} -->

6. Pair sum equals target

User inputs numbers into array, then inputs a target sum T. Output yes if there is any pair of distinct elements in the array whose sum equals T; otherwise output “no”.
<!-- function pairSumBrute(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [i, j];      // or return [arr[i], arr[j]] if you want values
      }
    }
  }
  return null;
}

// Example:
console.log(pairSumBrute([2, 7, 11, 15], 9));  // [0,1]
console.log(pairSumBrute([3, 1, 5, 7, 5, 9], 10)); // maybe [0,3] -->


7. Subarray with max sum (Kadane’s)

User enters numbers (can be negative too). Then find the maximum subarray sum (contiguous) and output that sum.

8. Count inversions (basic)

User enters numbers into array. Then count how many inversions (i < j but a[i] > a[j]) there are. Output the count.

9. Find duplicates & their counts   // dairy me 26que

User inputs numbers. Then output each unique number which appears more than once along with how many times it appears.

<!-- let arr= [3,5,2,7,8,9,3,5,8,6,1,0];

for(let i=0; i<arr.length; i++){
  let count =0;
  for(let j=0;j<arr.length; j++){
    if(arr[i]==arr[j] && i>j){
      break;
    }
    if(arr[i]==arr[j]){
      count++;
    }
  }
  if(count>0){
     console.log(arr[i]+"occurs " +count);
  }
} -->

10. Sort array by frequency 

User inputs numbers. Then sort the array by frequency of each element (lowest frequency elements first). Output the sorted result (ties can be broken arbitrarily or by value).

11. Balance array sums

User inputs numbers. Then find an index where the sum of numbers to the left equals the sum of numbers to the right (excluding the index). Output that index if exists, else output “none”.

12. ascending order in an array through bubble sort
<!-- let arr= [3,5,2,7,8,9];
for(let i=0; i<arr.length; i++){
  for(let j=0; j<arr.length -1; j++){
    if(arr[j]>arr[j+1]){
      let temp = arr[j];
      arr[j]= arr[j+1];
      arr[j+1]=temp
    }
  }
}
console.log(arr); -->



JavaScript Array Methods Practice Questions
2️⃣ Element Manipulation (push, pop, shift, unshift)
• Create an array [10, 20, 30] and add 40 and 50 at the end using push().
• Remove the last element using pop() and print the removed element.
• Add 'start' and 'begin' at the beginning using unshift().
• Remove the first element using shift() and print the remaining array.
3️⃣ Searching (indexOf, includes)
• Given let fruits = ['apple','banana','mango','orange','banana']
• Find the index of 'banana' starting from position 2.
• Check if 'grapes' exists in the array using includes().
4️⃣ Extracting and Modifying (slice, splice)
• Using slice(), extract the middle 3 elements from [1,2,3,4,5,6,7].
• Use splice() to remove 2 elements from index 3 in [10,20,30,40,50,60].
• Use splice() to replace elements ['red','green','blue'] → replace 'green' with 'yellow'.
5️⃣ Finding Values (find, findIndex)
• Find the first number greater than 50 in [10,20,70,40,90].
• Find the index of the first even number in [3,5,6,7,9].
6️⃣ Iteration Methods (forEach, for of, for in)
• Print all elements of [2,4,6,8] using forEach().
• Print only the values of [100,200,300] using for…of.
• Print only the indexes of [1,5,9] using for…in.
7️⃣ Transformation and Filtering (map, filter, reduce)
• Square every number in [1,2,3,4,5] using map().
• Filter out all odd numbers from [1,2,3,4,5,6,7,8].
• Find the sum of all numbers in [10,20,30,40] using reduce().
8️⃣ Condition Checking (some, every)
• Check if any number is divisible by 5 in [2,4,10,12] using some().
• Check if all elements are positive in [1,2,3,4,5] using every().
9️⃣ Real-World Logical Questions
• Given let marks = [45, 67, 89, 23, 90, 55], use filter() to find students who scored above 60.
• Given let names = ['Rahul','Simran','Amit','Raj'], use find() to get the first name starting with 'R'.
• Create an array of numbers and use reduce() to find the product of all numbers.
🔟 Bonus Challenge
• Write a program that takes [1,2,3,4,5,6,7,8,9]
• Removes even numbers using filter()
• Squares the remaining numbers using map()
• Finds their sum using reduce()




