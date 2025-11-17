// Implicit typecasting :-

console.log(10+10);
console.log(10+"10"); //1010 if we r using + , that time it will assume as concatination

console.log(10-10); //0
console.log(10 - "10"); //0 if we r using -.*,/,% that time it will convert string ->number
console.log(10-"100"); //-90

console.log(10+'n'); //10n
console.log(10- 'a'); //NaN

// type coercion :- when a wrong number type of data is used in the expression is known as
// type coercion (or implicit type casting).


// Explicit Typecasting

console.log(10+"10");      //1010
console.log(10+Number("10"));   //20


console.log(10+String("10"));  //1010 -> 10+"10";

console.log(Boolean(1));    //true.
console.log(Boolean(0));  //false.