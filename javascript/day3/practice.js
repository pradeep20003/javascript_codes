
// Assignment operator and Assignment Operator :- 1 2 3 4 7

// 1. Find the output of the following :- 
        // let x = 589;
        // console.log(x++);
        // x += x;
        //  console.log(x)
	//        let y =2;
	//        y *=x
    //    console.log(y);

// 2. Find the output of the following :- 
	    //     let x = 234;
        //  console.log(x--);
        //  x /= x;
        //  let z = 9;
	    //     z += x;
        //  console.log(z);

// 3. Find the output of the following :- 
 	//    let x = 5;
    //     console.log(x++);//5
    //     let z = 10;
	//        z += x ** 2;
    //   console.log(z)

// 4. Find the output of the following :- 
//         let x = 17;
//         document.write(x++);
//         let z = Math.pow(x,2);
//         document.write("</br>")
//         document.write(--z);

// 5. Find the output of the following :-  
        // let x = 121;
	    //    x *= 100 + 50 * 3;  //30250                    //x = x * (100 + 50 * 3);

	    //    let z=123;
	    //    z +=x;           //30373
        // document.write(Math.pow(z,2));   //922519129

// 6. Find the output of the following :- 
        // let x = (999 + 67) * 3 + 2 / 2;
        // document.write(x);  //3199

// 7. Find the output of the following :-  
//      let c = 2789;
//      document.write("c++"+(c++));
//      document.write("</br>")
     
//      document.write("++c"+(++c));
//      document.write("</br>")
     
//      document.write("c--"+(c--));
//      document.write("</br>")
     
//      document.write("--c"+(--c));
//      document.write("</br>")

// 8. Using Ternary operator take input from user and select tea or coffee , then according to user choice , print output in browser.
    //  let x= parseInt(prompt("enter a number"));
    //  let result = (x<=0) ? "tea" : "coffee" ;
    //  console.log(result);

// 9. What will be the output of the following code snippet? Explain why.
let a = 5;
let b = "5";
// document.write(a == b); //true
console.log(a != b); //false

// 10. What will be the output of the following code snippet? Explain why.
// let a = 7;
// let b = "7";
// document.write(a === b); //false
// document.write(a !== b); //true

// 11. What will be the output of the following code snippet?
// javascript
// Copy code
// let x = 10; 
// let y = 20;
// document.write(x > y);  //false
// document.write(x < y);  //true

// 12. What will be the output of the following code snippet?
// javascript
// Copy code
// let x = 15;
// let y = 15;
// document.write(x >= y); //true
// document.write(x <= y); //true

// 13. What will be the output of the following code snippet?
// let p = 10;
// let q = "20";
// document.write(p < q); // Output? //true
// document.write(p > q); // Output? //false

// 14. What will be the output of the following code snippet?
// let a = 15;
// let b = 15;
// let result = a === b ? "Equal" : "Not Equal";
// document.write(result);  //output is equal

// 15. Write a JavaScript code snippet that take 3 input value and store in identifier and compares three numbers x, y, and z and prints the greatest number using the ternary operator.

    // let x = parseInt(prompt("num1 :-"));
    // let y = parseInt(prompt("num2 :- "));
    // let z = parseInt(prompt("num3 :-"));

    // if(x>y){
    //     console.log("x is greater ")
    // }
    // else if (y>z){
    //     console.log("y is greater ")
    // }else if (z>x){
    //     console.log("z is greater ")
    // }

    // let max = (x>y ? x:y);
    // let result = (max<z ? max :z)
    // console.log(result);
    // document.write(result);
    
// 16. Write a JavaScript code snippet that take number from user using prompt(), if the input number n is even or odd using the ternary operator and prints "Even" or "Odd".

// let n = parseInt(prompt("enter a number:-"));
// let result = (n%2 === 0) ? "Even" : "Odd";
// console.log(result);

// 17. What will be the output of the following code snippet? Explain why.
// let x = 5;
// let y = 15;
// document.write(x < y && x == 5); //true
// document.write(x > y && x == 5); //false
// document.write(x > y && x == 1); //false

// 18. What will be the output of the following code snippet? Explain why.
// let x = 8;
// let y = 12;
// document.write(x < y || x == 8); //true
// document.write(x > y || x == 8); //true
// document.write(x > y || x == 2); //false

// 19. What will be the output of the following code snippet? Explain why.
// let z = 100;
// document.write(z != 100);  //false
// document.write(z != 50);   //true


// let j = 0;
// for (let i = 0; i < 3; ++i) {
//   j += i--;
// } 
// console.log(j);  // infinite times stuck