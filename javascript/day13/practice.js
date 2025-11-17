// JavaScript Object Practice Questions
// 1.	1. Create an object `car` with keys `brand`, `model`, and `price`. Then print each value using console.log.

// class Car {
//     constructor(brand, model,price){
//         this.brand = brand;
//         this.model =model;
//         this.price =price;
//     }
// }
// const car = new Car("mahindra","scorpio-9","$100");
// console.log(car.brand);
// console.log(car.model);
// console.log(car.price);
// 2.	2. Add a new property `color` to the existing `car` object.

// class Car {
//     constructor(brand, model,price){
//         this.brand = brand;
//         this.model =model;
//         this.price =price;
//     }
// }
// const car = new Car("mahindra","scorpio-9","$100");
// console.log(car.brand);
// console.log(car.model);
// console.log(car.price);
// console.log(Car.color ="red");

// 3.	3. Update the value of `price` in the `car` object.

// class Car {
//     constructor(brand, model,price){
//         this.brand = brand;
//         this.model =model;
//         this.price =price;
//     }
// }
// const car = new Car("mahindra","scorpio-9","$100");
// console.log(car.brand);
// console.log(car.model);
// console.log(Car.price =20);

// 4.	4. Delete the `model` property from the `car` object.
// class Car {
//     constructor(brand, model,price){
//         this.brand = brand;
//         this.model =model;
//         this.price =price;
//     }
// }
// const car = new Car("mahindra","scorpio-9","$100");
// console.log(delete car.model);
// console.log(car);

// 5.	5. Write a function that prints all keys of an object using Object.keys().
// function Person(name, age, address){
//     this.name =name;
//     this.age= age;
//     this.address= address;
// }
// const p1= new Person("Pradeep",21,"rewa");
// console.log(Object.keys(p1));

// 6.	6. Write a function that prints all values of an object using Object.values().
// function Person(name, age, address){
//     this.name =name;
//     this.age= age;
//     this.address= address;
// }
// const p1= new Person("Pradeep",21,"rewa");
// console.log(Object.values(p1));
// 7.	7. How can you get both keys and values of an object together?

// function Person(name, age, address){
//     this.name =name;
//     this.age= age;
//     this.address= address;
// }
// const p1= new Person("Pradeep",21,"rewa");
// console.log(Object.entries(p1));

// 8.	8. Check if an object has a property 'age' using hasOwnProperty().
// function Person(name, age, address){
//     this.name =name;
//     this.age= age;
//     this.address= address;
// }
// const p1= new Person("Pradeep",21,"rewa");
// console.log(p1.hasOwnProperty("age"));
// 9.	9. What happens when you use Object.freeze() on an object? Try to add a new key after freezing and print the result.
// class Car {
//     constructor(brand, model,price){
//         this.brand = brand;
//         this.model =model;
//         this.price =price;
//     }
// }
// const car = new Car("mahindra","scorpio-9","$100");
// Object.freeze(car);
// car.color ="red";
// console.log(car);

// 10.	10. Explain the difference between Object.freeze() and Object.seal() (try both).
// 11.	11. Create a constructor function Student(name, age, grade) and create 3 objects using it.
// class Student{
//     constructor(name,age, grade){
//         this.name= name;
//         this.age =age;
//         this.grade=grade;
//     }
// }
// const s1 = new Student ("Pradeep", "21", "A");
// const s2 = new Student ("Ravi", "22", "B");
// const s3 = new Student ("Raj", "20", "C");
// console.log(s1,s2,s3);

// 12.	12. Add a method display() in the constructor to show student details.
// 13.	13. Create a Book object blueprint using ES6 class. It should have title, author, price.
// 14.	14. Create two objects of the Book class and display their details.
// 15.	15. Add a method discount(percent) in the Book class that reduces the price by the given percent.
// 16.	16. Explain what the keyword this refers to inside a constructor function.
// 17.	17. What will happen if you call a constructor function without using the new keyword?
// 18.	18. Merge two objects:
//    let obj1 = {a: 1, b: 2};
//    let obj2 = {b: 3, c: 4};
//    Expected result: {a: 1, b: 3, c: 4} (Use spread operator or Object.assign())

// let obj1 = { a: 1, b: 2 };
// let obj2 = { b: 3, c: 4 };

// // Using spread operator:
// let merged1 = { ...obj1, ...obj2 };
// console.log(merged1); // { a: 1, b: 3, c: 4 }

// // Using Object.assign():
// let merged2 = Object.assign({}, obj1, obj2);
// console.log(merged2); // { a: 1, b: 3, c: 4 }

// 19.	19. Loop through all keys and values of an object using a for...in loop.
// Example object

// let person = {
//   name: "John",
//   age: 25,
//   city: "New York"
// };
// // Loop through all keys and values
// for (let key in person) {
//   console.log(key + ":", person[key]);
// }

// 20.	20. Create a nested object company with name, and an inner object employee having id, ename, and salary. Access the nested value (e.g., company.employee.ename).
// const company = {
//   name: "Acme Corp",
//   employee: {
//     id: 101,
//     ename: "Alice",
//     salary: 75000
//   }
// };

// // Accessing the nested value:
// console.log(company.employee.ename); // “Alice”
