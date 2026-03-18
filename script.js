// 1
function hello() {
  console.log("Hello World");
}
hello();

// 2
function welcome(name) {
  console.log("Welcome " + name);
}
welcome("Jayanth");

// 3
function add(a, b) {
  return a + b;
}
console.log(add(5, 3));

// 4
function checkEvenOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEvenOdd(7));

// 5
function square(n) {
  return n * n;
}
console.log(square(4));

// 6
function largest(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}

console.log(largest(3, 9, 5));

// 7
function person(age = 18) {
  console.log("Age:", age);
}
person();

// 8
function fullName(first, last) {
  return first + " " + last;
}
console.log(fullName("Red", "Eye"));

// 9
function multiply(a, b, c) {
  return a * b * c;
}
console.log(multiply(2, 3, 4));

// 10
function scopeDemo() {
  var x = 10;
  let y = 20;
  const z = 30;
  console.log(x, y, z);
}
scopeDemo();

// 11
function outer() {
  function inner() {
    console.log("Inner function");
  }
  inner();
}
outer();

// 12
var globalVar = "I am global";
function accessGlobal() {
  console.log(globalVar);
}
accessGlobal();

// 13
function blockscope(){
  let a = 10;
  const b = 20;
}
// console.log(a); 
// console.log(b);    Error

// 14
console.log(a); // undefined (var hoisting)
var a = 5;

// console.log(b);  ReferenceError
let b = 10;

// 15
const anon = function() {
  console.log("Hello");
};
anon();

// 16
const Arrow = () => {
  console.log("Hello Arrow");
};
Arrow();

// 17
const myname = (name) => name;
console.log(myname("Jayanth"));

// 18
const exp = function() {
  console.log("Function Expression");
};
exp();

// 19

 function normal() {
    console.log("Normal fn");
  }
  normal()

  let arr = () => {
    console.log("Arrow fn");
  }
//   arr()
 
// 20

(function() {
  console.log("Executed immediately");
})();

//21

function one(inside, a, b) {
  console.log(a + b);   
  inside(10, 20);       
}

function two(c, d) {
  console.log(c + d);   
}

one(two, 5, 3);

//22

function calculator(a, b, operation) {
  return operation(a, b);
}
console.log(calculator(5, 3, (x, y) => x + y));
console.log(calculator(7,5, (x,y)=> x-y));
console.log(calculator(6,8, (x,y)=> x*y));

//23

function fn1(){
     
    console.log("Function1");
    
}

function fn2(){

    console.log("Function2");
    

}
fn1(fn2())

//24

//25

// 26

function addition(e) {
  return function(f) {
      return function(g) {
          return e + f + g;
        };
    };
}
console.log(addition(1)(4)(5));

//27
function multi (i) {
  return function(j) {
      return function(k) {
          return i * j * k;
        };
    };
}
console.log(multi(2)(4)(7));

//28
function greet (m) {
  return function(n) {
      return function(o) {
          return  `${m} ${n}, ${o}`;
        };
    };
}
console.log(greet("hello")("John")("Good Morning"));

//29

function* messages() {
  yield "Hello";
  yield "Hi";
  yield "Welcome";
}
const gen = messages();
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);

//30

for (let msg of messages()) {
  console.log(msg);
}

//31

function* infinite() {
  let i = 1;
  while (true) {
    yield i++;
  }
}
const inf = infinite();
console.log(inf);

let count = 0
for(let v of inf ){
    console.log(v);
    count++;
    if(count === 10) break;
    
}

// 32
let arr1 = [1,2];
let arr2 = [3,4];
console.log([...arr1, ...arr2]);

// 33
let obj1 = {name: "Red"};
let obj2 = {...obj1, age: 22};
console.log(obj2);

// 34
console.log([...arr1, ...arr2, 5, 6]);

// 35
function sum(a,b,...c) {
  return a+b;
}
console.log(sum(3,7,3,4,5,7,8));

// 36
function rest(a,b,...c) {
  return c
}
console.log(rest(1,2,3,4,5,6));


// 37



// 38
let day = 3;
switch(day) {
  case 1: console.log("Sunday"); break;
  case 2: console.log("Monday"); break;
  case 3: console.log("Tuesday"); break;
  default: console.log("Invalid");
}

// 39
let op = "+";
let l = 10, x= 5;
switch(op) {
  case "+": console.log(l+x); break;
  case "-": console.log(l-x); break;
  case "*": console.log(l*x); break;
  case "/": console.log(l/x); break;
}

// 40
let marks = 85;
switch(true) {
  case (marks >= 90): console.log("A"); break;
  case (marks >= 75): console.log("B"); break;
  case (marks >= 50): console.log("C"); break;
  default: console.log("Fail");
}