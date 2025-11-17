TypeCasting :- we can convert one datatype to another datatype.

we have two types of typecasting :- 
1. Implicit TypeCasting :- automatically converted one DT to another DT.
2. Explicit TypeCasting  :- Convert one DT to another DT explicit /manually.



Operator :- 
they are used to perform different types of mathematical or logical operation /computation.

Types of JS Operator :- 
1. Arithmetic Operator  + - * / %
2. Assignment Operator += -= /= *= %=
3. Logical Operator  && || !
4. Comparison Operator == ===
5. Ternary Operator  condition ? true : false
6. Relational Operator >= <= > <
7. increment operator decrement operator



1. Arithmetic Operator :- 
Addition  +
Substraction -
Multiplication *
Division /
Modules %




Assignment operator and Assignment Operator :-

1. Find the output of the following :- 
        let x = 589;
        document.write(x++);
        x += x;
	let y =2;
	y *=x
        document.write(y);

2. Find the output of the following :- 
	 let x = 234;
         document.write(x--);
         x /= x;
         let z = 9;
	 z += x;
         document.write(z);

3. Find the output of the following :- 
 	let x = 5;
        document.write(x++);//5
        let z = 10;
	z += x ** 2;
        document.write("</br>")
        document.write(z);

4. Find the output of the following :- 
        let x = 17;
        document.write(x++);
        let z = Math.pow(x,2);
        document.write("</br>")
        document.write(--z);

5. Find the output of the following :-  
        let x = 121;
	x *= 100 + 50 * 3;
	let z=123;
	z +=x;
        document.write(Math.pow(z,2));

6. Find the output of the following :- 
        let x = (999 + 67) * 3 + 2 / 2;
        document.write(x);

7. Find the output of the following :-  
     let c = 2789;
     document.write("c++"+(c++));
     document.write("</br>")
     
     document.write("++c"+(++c));
     document.write("</br>")
     
     document.write("c--"+(c--));
     document.write("</br>")
     
     document.write("--c"+(--c));
     document.write("</br>")

8. Using Ternary operator take input from user and select tea or coffee , then according to user choice , print output in browser.

9. What will be the output of the following code snippet? Explain why.
let a = 5;
let b = "5";
document.write(a == b); 
document.write(a != b);

10. What will be the output of the following code snippet? Explain why.
let a = 7;
let b = "7";
document.write(a === b); 
document.write(a !== b); 

11. What will be the output of the following code snippet?
javascript
Copy code
let x = 10;
let y = 20;
document.write(x > y); 
document.write(x < y); 

12. What will be the output of the following code snippet?
javascript
Copy code
let x = 15;
let y = 15;
document.write(x >= y); 
document.write(x <= y); 

13. What will be the output of the following code snippet?
let p = 10;
let q = "20";
document.write(p < q); // Output?
document.write(p > q); // Output?

14. What will be the output of the following code snippet?
let a = 15;
let b = 15;
let result = a === b ? "Equal" : "Not Equal";
document.write(result);

15. Write a JavaScript code snippet that take 3 input value and store in identifier and compares three numbers x, y, and z and prints the greatest number using the ternary operator.

16. Write a JavaScript code snippet that take number from user using prompt(), if the input number n is even or odd using the ternary operator and prints "Even" or "Odd".

17. What will be the output of the following code snippet? Explain why.
let x = 5;
let y = 15;
document.write(x < y && x == 5); 
document.write(x > y && x == 5); 
document.write(x > y && x == 1); 

18. What will be the output of the following code snippet? Explain why.
let x = 8;
let y = 12;
document.write(x < y || x == 8); 
document.write(x > y || x == 8); 
document.write(x > y || x == 2); 

19. What will be the output of the following code snippet? Explain why.
let z = 100;
document.write(z != 100); 
document.write(z != 50);