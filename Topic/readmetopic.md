1. what is javascript types of javascript , why we use , features of javascript.
2. variables in javascript how many types and difference b/w them.
3. datatypes in javascript how many types and explain all datatypes.
4. typecasting and operators.
5. conditional statement.
6. loops. 
7. practice que.
8. while loops and practice que.
9. function types or function practice que.
10. hoisting 
11.Array ,ten array methods , eight array iteration.
12.string methods and que 
13.objects and its properties 
14.spread and rest 
15.localsession and storagesession and cookies
16.dom and dom methods 
17.elements  and events in javascript
18.promises 
19. settimeout and setinterval
20.async await
21.closures and fetch api
22.event loop , classlist , eventlistener ,this and super keyword,
23. destructuring






<!-- when we create ner repo then we will run this command 

git init
 git add . 
git commit -m "first commit"
git branch -M main
for checking branch name:- git branch -a
 git remote add origin https://github.com/pradeep20003/Web_tech_notes.git
 git push -u origin main

if you want to push the code in the existing repo
 git add . 
 git commit -m "chnages file" /// here we rename based on the changes files
git push -->



const jsInterviewQuestions = [
  "What are the different data types in JavaScript?",
  "What is hoisting in JavaScript and how does it work?",
  "What is the difference between == and === in JavaScript?",
  "Explain the difference between var, let, and const.",
  "What is a closure in JavaScript and give an example of when it’s used?",
  "How does the this keyword work in JavaScript? Describe different contexts.",
  "What is event delegation and why is it useful?",
  "Explain what a promise is and how async/await work in JavaScript.",
  "What is the JavaScript event loop and how do asynchronous operations run?",
  "What is prototypal inheritance in JavaScript and how is it different from classical inheritance?",
  "What is a higher-order function? Give an example.",
  "Explain what a pure function is in JavaScript.",
  "How can you remove duplicates from an array in JavaScript?",
  "What is the difference between null and undefined?",
  "What is IIFE (Immediately Invoked Function Expression) and why use it?",
  "How does type coercion work in JavaScript? Provide examples.",
  "What are modules in JavaScript (ES6)? How do you export/import?",
  "What is the difference between call, apply and bind methods?",
  "Explain how closures help in data privacy in JavaScript.",
  "What are some ways to optimize JavaScript performance in a web application?"
];




What are the different data types in JavaScript?

What is hoisting in JavaScript and how does it work?

What’s the difference between == and === in JavaScript?

What is the difference between null and undefined?

Explain closures in JavaScript with an example.

What is the this keyword in JavaScript and how does it behave in different contexts?

What are variables declared with var, let, and const — how do they differ?

What is an Immediately Invoked Function Expression (IIFE) and why is it used?

Explain the concept of prototypal inheritance.

What is the difference between classical inheritance and prototypal inheritance in JavaScript?

What is a higher-order function? Give an example.

What are pure functions?
“A pure function is a function that given the same arguments always returns the same result, and does not cause any observable side-effects (it does not modify anything outside its own scope). For example: function add(a,b){ return a+b } is pure.

Explain event loop in JavaScript and how asynchronous operations are handled.

What is a callback function? What are its drawbacks?

“A callback function in JavaScript is a function that you pass into another function as an argument, which is then called (or ‘called back’) at some point inside that outer function. For example, you might pass a callback to handle what happens after data is fetched. The benefit is that it lets you schedule code to run after an asynchronous task or to allow flexible behaviour.
However, callbacks have some drawbacks: if you build many nested callbacks your code can become hard to read and maintain (‘callback hell’); error-handling across multiple layers can get complicated; and because you give control to the outer function, tracing the flow and context (this, arguments) becomes trickier. For modern asynchronous code, many developers prefer Promises or async/await to mitigate these issues.”

What are Promises in JavaScript? How does async/await simplify working with them?

What is event delegation and why is it useful?

How would you remove duplicates from an array in JavaScript?

How can you check if an array contains a particular value? 

To check if an array contains a particular value in JavaScript you can use the includes() method, which returns true if the value exists and false if it doesn’t. For example: const arr = [1,2,3]; arr.includes(2) returns true. If you need to support older browsers you might use indexOf() and test whether the result is not -1. For more complex checks (e.g., checking an object property) you can use some() with a callback that returns true when the condition is met.”

What is type coercion in JavaScript? Give examples.

What are modules in JavaScript (ES6+) and how do you use import / export?

What are call, apply, and bind methods — how do they differ?

Explain the temporal dead zone (TDZ) with let/const.

What are JavaScript closures used for in terms of data privacy?

What is the difference between shallow copy and deep copy of objects/arrays?

How do you create and use JavaScript classes (ES6)?

Explain the term “prototype chain”.

What is the difference between function declarations and function expressions?

What is the difference between arrow functions and regular functions?

What are default parameters and rest/spread syntax in JavaScript?

What is destructuring (object & array) in JavaScript?

What are template literals in JavaScript and what advantages do they provide?

“Template literals, introduced in ES6, are string literals defined with back-ticks () that allow you to embed expressions via ${…}, support multiline strings, and offer tagged templates for custom processing. They provide major advantages over traditional string concatenation: much cleaner syntax for embedding variables, easier multiline handling, fewer mistakes with +`,

How does the JavaScript garbage collection work?

What is memoization?

What is recursion? Provide an example.

How can you optimise JavaScript performance in a web app (e.g., for large arrays, heavy computations)?

What are JavaScript event propagation phases (capturing, target, bubbling)?

Explain how setTimeout and setInterval work; how would you cancel them?

What is the difference between Object.create() and new keyword?

What are JavaScript promises states (pending, resolved/fulfilled, rejected)?

Describe the difference between synchronous and asynchronous code in JavaScript.

What is meant by the “callback hell”? How do you handle it?

How does JavaScript handle errors? What are try/catch/finally blocks?

What are JavaScript symbol type and its use‐cases?

What is the difference between for…in and for…of loops?

Explain what map, filter, reduce array methods do (and when you’d use them).

What are JavaScript generators and how are they used?

What is the difference between == null vs === null, or checking for null/undefined?

How do you manage asynchronous iteration (e.g., for await…of)?

What is event loop tick / microtask vs macrotask?

What new features in modern JavaScript (ES6/ES7/ESNext) should you be aware of (e.g., async/await, modules, optional chaining, nullish coalescing)?

















let ch = prompt("Enter a single character:");
if (ch && ch.length === 1 && /[a-zA-Z]/.test(ch)) {
    switch (ch.toLowerCase()) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            document.writeln(ch + " is a vowel.");
            break;
        default:
            document.writeln(ch + " is not a vowel (so it’s a consonant).");
    }
} else {
    document.writeln("Please enter exactly one alphabetic character.");
}

let dayNum = Number(prompt("Enter the day number (1-7):"));
let dayName;

switch (dayNum) {
  case 1:
    dayName = "Sunday";
    break;
  case 2:
    dayName = "Monday";
    break;
  case 3:
    dayName = "Tuesday";
    break;
  case 4:
    dayName = "Wednesday";
    break;
  case 5:
    dayName = "Thursday";
    break;
  case 6:
    dayName = "Friday";
    break;
  case 7:
    dayName = "Saturday";
    break;
  default:
    dayName = "Invalid day number – please enter between 1 and 7";
}

document.writeln(dayName);
