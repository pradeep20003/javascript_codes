// 1. destructuring Object

// destructuring means extracting value from object and array into variable

//example:- Object destructuring

// const student ={
//     id: 101,
//     name1 : "pradeep",
//     course :"Js"
// }
// const {id,name1,course} = student;
// // console.log(student);  // if you access directly then it gives the key value 
// console.log(id,name1,course)


// //example of array destructuring 
// const num =[100, 200,300,400];

// const [a,b,c,d] = num;
// console.log(a,b,c,d)



// this keyword and superkeyword
class Animal{
    constructor(name){
        this.name=name;  //tommy
    }
    speak(){
        console.log(this.name + "makes a sound")
    }
}

class Dog extends Animal{
    constructor(name){
        super(name);  //parent class constructor

    }
    speak1(){
        console.log("hy pradedep")
    }
    speak(){
        this.speak1();
        super.speak();
        console.log(this.name + "barks")
    }
}

const d= new Dog("tommy");
d.speak();