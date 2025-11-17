Spread and rest Operator :-

denote :- ...

Spread :- Merge the data. Example :- Array , Object 

Rest :- collect the data.


function Add(...num){

}
Add(10,20,30,40,50,60,70)


LocalStorage and SessionStorage :- 

store the data in the browser side.

Broswer -> Inspect -> Application -> Local , Session

LocalStorage 
1. it will store the data till we delete the mannual.
2. it will take the data upto 10mb.

sessionStorage 
1. it will delete the data when change the tab or close the browser.
2. it will take the data upto 5mb.

setItem methods for the saving  :- 2 paramter which is key value 
getItem methos for the getting  :- 1 paramter  which is key and return the value

document.getElementById
Event :- onclick.

: Explain the difference between localStorage, sessionStorage, and cookies.


// localStorage  methods.
localStorage.setItem('key', 'value');
const v = localStorage.getItem('key');
localStorage.removeItem('key');
localStorage.clear();

// sessionStorage methods.
sessionStorage.setItem('key', 'value');
const s = sessionStorage.getItem('key');
sessionStorage.removeItem('key');
sessionStorage.clear();


What you should not store (or store with caution):

Sensitive data (like authentication tokens / highly confidential data) is risky because these storage mechanisms are accessible via JavaScript, so vulnerable to XSS.

Large binary data.

Data that needs to be sent to server with every request (for that you might still need cookies) because localStorage/sessionStorage are not automatically sent to server

Q5: What happens if you call .clear() on localStorage?
A5:
It removes all key/value pairs stored in localStorage for that origin. Similarly for sessionStorage.

Q2: Can you store an object in localStorage? How?
A2:
Yes — you must serialize it to a string because storage values are strings. Example:

const obj = { name: "Alice", age: 30 };
localStorage.setItem('user', JSON.stringify(obj));
const stored = JSON.parse(localStorage.getItem('user'));