// 1. Destructuring Object

// Destructuring means extracting value from object or array into variable.

// // Example :- Object Destructuring

// const student ={
//     id:101,
//     name1:"pradeep",
//     course:"JS"
// }
// const {id,name1,course} = student;
// console.log(student);
// console.log(id,name1,course);

// Example of Array 
// const xyz = [100,200,300,400];
// const  [a,b,c,d] = xyz;
// console.log(a,b,c,d);

// ===================================

// Super keyword in JS

// this keyword  :- it will point to the current object.By using this  we can call only same class methods.

//  suppose we created two classes :- 
// parent class 
// child class

// super keyword :- 

//  suppose we created two classes :- 
// parent class 
// child class

// By using super keyword we can call the methods of parent class.


// this() - this call statement  ->  by using this() we can call the one constructor inside another constructor.within the same class.
// super() - super call statement ->  by using super() we can call the one constructor inside another constructor of the parent class.

// parent 
// class Animal{
//   constructor(name){
//     this.name= name;// tommy
//   }

//   speak(){
//     console.log(this.name +" makes a sound");
//   }
// }

// // child class
// class Dog extends Animal{
//   constructor(name){
//      super(name);// parent class constructor
//   }

//   speak1(){
//     console.log("hy pradeep aapko samjh m aara hai na ");
//   }

//   speak(){
//     this.speak1();
//     super.speak();
//     console.log(this.name +" barks");
//   }
// }

// const d = new Dog("tommy")
// d.speak();



// ====================================

// EventListener :- Event listener allow us to perfrom an action when an event happen
// (click,keypress,mouseMove)