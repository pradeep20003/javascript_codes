function Parent(name){
    function Child(){
        console.log("hello" + name);
    }
    return Child;
}
let Child1 = Parent("Pradeep");
Child1();

//2nd example for bank balance mentain

function bankAccount(){
    let balance = 1000;   //private variable

    return {
        deposite(amount){
            balance += amount;
            console.log("New Balance", balance)
        },
         withdraw(amount){
            balance -= amount;
            console.log("New Balance", balance)
        },
        checkBalance(){
            console.log("Balance", balance)
        }
    };
}

const acc = bankAccount();
acc.deposite(500);
acc.withdraw(200);
// acc.balance()       ///not show bcz its privacy variable
acc.checkBalance();


//3rd example of closure 

function startTimer(){
    let second =0;
    setInterval(function(){
        second++;
        console.log("Timer", second)
    },1000)
}
startTimer();


//example of state manage
function CreateCounter(){
    let count =0;
    return function(){
        count++;
        console.log(count)
    }
}
const counter = CreateCounter();
counter()
counter()



//function currying 
function curriedSum(a){
    return function(b){
        return function(c){
            return function(d){
                 return a+ b+ d;
            }
        }
    }
}
console.log(curriedSum(1)(2)(3)());