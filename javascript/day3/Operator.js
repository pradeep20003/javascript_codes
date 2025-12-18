// let a=10;
// let b= 20;

// console.log(a+b);
// console.log(b-a);
// console.log(a*b);
// console.log(b/a);
// console.log(b%a);

// 2. Assignment Operator -   =assign value , +=, -=, *=, /*
// let a=10; 
// let b= 20;

// a =a+b;
// a+=b; //Assignment
// console.log(a);

// a-=b;
// console.log(a);

// a/=b;
// console.log(a);

// 3.logical operator :- AND , OR ,NOT

//AND :- it will check both condition if both are true then it will return the true.  [&&]

//I1      I2    O
//T        T     T
//T        F      F
//F        T      F
//F        F      F

//OR :- it will check any one condition if one are true then it will return the true.  [||]

//I1      I2      O
//T        T      T
//T        F      T
//F        T      T
//F        F      F

//NOT ":- IT WILL GIVE THE OPPOSITE RESULT". [!]
//I1    O
// T    F
//F     T

// let a=100; 
//  let b= 200;
//  let c= 300;
//  console.log(a>b && b>c);  //f
// console.log(a>b && b>=c);  //t

// console.log(b>a || b>c);  //t

//  console.log(a!=100);   

//Comparision operator

// == :- it will compare only values
// === :- [strict equality] :- it will check both datatypes and values.

console.log(10==10);
console.log(10=="10");

console.log(10===10);
console.log(10==="10");

// ================================================
//Relational Operator :- < ,> ,>=, <=

console.log(10>10); //false
console.log(10>="10");  //true
console.log(300<=300);  //true


//Increment / decrement operator :-
//pre-/post increment
//pre / post decrement

//Example pre Increment :-

// let x =10;
// let x1 = ++x;
// console.log(x); //
// console.log(x1); //

// //example of post increment 
// let x =10;
// let x1 = x++;
// console.log(x); //
// console.log(x1); //

// //example of pre decrement 
// let x =10;
// let x1 = --x;
// console.log(x + 200); //
// console.log(x1 +200); //

//example of post Decrement 
let a =10;
let a1 = a-- + --a; 
console.log(a1); //
console.log(a); //



