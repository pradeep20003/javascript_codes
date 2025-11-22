// interview question on javascript
// https://chatgpt.com/c/691468a7-39a8-8322-a469-0eec497a59fd


// Another way is ES6 for comparing 2 objects

// const k1 = { fruit: '🥝' };
// const k2 = { fruit: '🥝' };

// Object.entries(k1).toString() === Object.entries(k2).toString();
// // true

// 2.) How to Compare 2 Objects in JavaScript?

// Objects are reference types so you can’t just use === or == to compare 2 objects. One quick way to compare if 2 objects have the same key value, is using JSON.stringify.

// const obj1 = {Name: "Rahim",City: 'abc',Country: "India" };
// const obj2 = {Name: "Rahim", City:'abc',Country: "India" };
// document.write(JSON.stringify(obj1)===JSON.stringify(obj2)); // true


// The Object.create() method creates a new object, using an existing object as the prototype of the newly created object.

// const obj = { company: 'ABC' };
// const emp = Object.create(obj, { name: { value: 'emp1' } });
// console.log(emp); // { company: "ABC" }
// console.log(emp.name); // "emp1"
// 4. Using Object.assign() to create new objects

// The Object.assign() method is used to copy the values of all enumerable own properties from one or more source objects to a target object. It will return the target object.

// const obj1= { company: 'ABC' }
// const obj2= { carName: 'Ford' }
// const employee = Object.assign({},obj1 , obj2);
// console.log(employee); // { carName: "Ford", company: "ABC" }

// What is this keyword inside an object method and how does its value get determined?

// In an object method, this refers to the object on which the method is called (the receiver)
// . However, if you extract the method and call it standalone, this might default to undefined 
// (in strict mode) or the global object (in non-strict mode). The binding of this depends
//  on how the function is invoked, not where it is defined


console.log('2'+2+2) //222
console.log(2+2+'2') //42