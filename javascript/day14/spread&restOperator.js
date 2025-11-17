// //spread operator:- merge the data 

// //example of the spread operator in the case of array

// let arr = [1,2,3,true,"hy"];
// let arr2 =[3,6,7,false ,"by"];

// let res = [...arr, ...arr2];
// console.log(res);


// //example of the spread operator in the case of object

// const Person ={
// name:"pradeep",
// age : 22
// }

// const details={
// location :"rewa",
// country:"india"
// }

// let result ={...Person, ...details}
// console.log(result);



// ====================================

//rest operator :- collect the data 
// function Add(a,b){               //////////////without using rest operator
//     console.log(a+b); 
// }
// Add(10,20)

//////////////////using rest operator
// function Sum(...num){ 
//    return num.reduce((value,total)=> value+total,0);
// }
// console.log(Sum(10,20,40,3,50,));

//rest with destructuring 
// const[a,b,...rest]=[1,2,3,4,5,6];
// console.log(a);
// console.log(b);
// console.log(rest);

