Async and Await 

we can write the asynchronous code , but it will behave like Synchronous.

Real time example :- 
Complex Asynchornous Operations [if you want to call the api one after one ]

Async :- Async make a function asynchorous . meaning it always returns a promise.

Async function Demo(){
    await statement.
}

await :- await is used inside the function to pause the code until a promise is resolved.


async function Demo1(a,b){
    await a+b;// 30
}
Demo1(10,20)