Error Handling :- 
Error handling means catching run time error in your program using the try-catch block
so the program doesn't crash.


try{
    // statemenet 
}
catch(error){

}
finally{

}


====================================




Event bubbling and event capturing :- 

Event bubbling:-
when you click a child element , the event fires from the child to its parent.

Flow :- child -> parent -> grandParent



event capturing :- 
Event fires from top - down , parent to child 

Flow :- document -> grandparent -> parent -> child