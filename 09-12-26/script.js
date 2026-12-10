// // DEMO 1: this Keyword
// // this refers to the object that calls the method.

// const person1 = {
//     name: "John",

//     greet: function() {
//         return this.name; // Returns person1's name
//     }
// };

// const person2 = {
//     name: "Karthik",

//     greet: function() {
//         return this.name; // Returns person2's name
//     }
// };

// // Calls greet() using person1 and person2
// document.getElementById("demo").innerHTML = person1.greet(); // John
// document.getElementById("demo1").innerHTML = person2.greet(); // Karthik


// // DEMO 2: call() Method
// // call() invokes a function immediately.
// // It allows us to set the value of this.

// const person3 = { name: "Johnnn" };
// const person4 = { name: "Karthik" };

// function greet() {
//     return this.name; // Returns the name of the object passed to call()
// }

// // First argument sets this
// document.getElementById("demo2").innerHTML = greet.call(person3); // John
// document.getElementById("demo3").innerHTML = greet.call(person4); // Karthik


// // DEMO 3: apply() Method
// // apply() is similar to call().
// // The difference is that function arguments are passed as an array.

// const student1 = { name: "JOHN" };
// const student2 = { name: "Paul" };
// const student3 = { name: "Ringo" };

// function greetStudent(greeting) {
//     return greeting + " " + this.name;
// }

// let msg = greetStudent.apply(student3, ["HELLO"]);

// document.getElementById("demo4").innerHTML = msg; // HELLO Ringo


// // DEMO 4: bind() Method
// // bind() creates a new function.
// // It permanently sets this to the specified object.

// const personn = { name: "John" };

// function greetBind() {
//     return "Hello " + this.name;
// }
// const newFunction = greetBind.bind(personn);

// document.getElementById("demo5").innerHTML = newFunction(); // Hello John


// // DEMO 5: bind() with Arguments

// function multiply(a, b) {
//     return a * b; // Multiplies two numbers
// }

// const double = multiply.bind(null, 2);

// // The remaining argument becomes b.
// document.getElementById("demo6").innerHTML =
//     double(5) + " " + double(10); // 10 20


// // DEMO 6: Immediately Invoked Function Expression (IIFE)


// // 1. Simple IIFE
// (function() {
//     // Executes immediately without calling the function separately.
//     document.getElementById("demo7").innerHTML = "Hello World";
// })();


// // 2. IIFE with Variable
// (function() {
//     let x = 10; // Local variable available only inside this function.

//     document.getElementById("demo8").innerHTML = x;
// })();


// // 3. IIFE with Parameter
// (function(name) {
//     // Receives "John" as the value of the name parameter.
//     document.getElementById("demo9").innerHTML = "Hello " + name;
// })("John"); // Passes John as an argument.


// // 4. IIFE with Return Value
// // The function calculates 5 + 5 and returns 10.
// let result = (function() {
//     return 5 + 5;
// })(); // Executes immediately and stores the returned value.

// document.getElementById("demo10").innerHTML = result;


// // 5. Arrow Function IIFE
// // An arrow function can also execute immediately.
// (() => {
//     document.getElementById("demo11").innerHTML = "Arrow Function IIFE";
// })();


// // 6. Private Variable
// // The password variable is accessible only inside this function's scope.
// (function() {
//     let password = 1234;

//     document.getElementById("demo12").innerHTML =
//         "Private variable: " + password;
// })();


// // DEMO 7: JavaScript Closures
// // A closure means an inner
// // function remembers the variables of its outer
// // function, even after the outer
// // function has finished executing.


// // 1. Local Variable
// function localFunction() {
//     let a = 4; // Local variable available inside localFunction()

//     return a * a; // Returns 4 * 4 = 16
// }

// document.getElementById("demo13").innerHTML = localFunction(); // 16


// // 2. Global Variable
// let b = 4; // Global variable accessible throughout this script.

// function globalFunction() {
//     return b * b; // Accesses the global variable b.
// }

// document.getElementById("demo14").innerHTML = globalFunction(); // 16


// // 3. Closure
// function myCounter() {
//     let count = 0; // Outer function variable.

//     // Inner function remembers and updates count.
//     return function() {
//         count++; // Increases count by 1.
//         return count;
//     };
// }

// // myCounter() executes and returns the inner function.
// // add stores that returned function.
// const add = myCounter();

// // Each call remembers the previous count.
// document.getElementById("demo15").innerHTML =
//     add() + ", " + add() + ", " + add(); // 1, 2, 3


// // 4. Closure with Parameters
// function greetClosure(name) {
//     // Inner function remembers the name parameter.
//     return function() {
//         return "Hello " + name;
//     };
// }

// // Passes John to the outer function.
// const sayHello = greetClosure("John");

// // The inner function still remembers name = John.
// document.getElementById("demo16").innerHTML = sayHello(); // Hello John


// // 5. Private Variable using Closure
// function privateCounter() {
//     let count = 0; // Cannot be directly accessed outside this function.

//     return function() {
//         count++; // Inner function can access and update count.
//         return count;
//     };
// }

// // Stores the returned inner function.
// const counter = privateCounter();

// // Count is remembered between calls.
// document.getElementById("demo17").innerHTML =
//     counter() + ", " + counter(); // 1, 2


// // DEMO 8: Creating JavaScript Objects


// // 1. Object Literal
// // Simplest way to create an object using {}.

// const person = {
//     firstName: "John",
//     lastName: "Doe",
//     age: 50,
//     eyeColor: "blue"
// };

// // Accesses object properties using dot notation.
// document.getElementById("demo18").innerHTML =
//     person.firstName + " | " +
//     person.lastName + " | " +
//     person.age + " | " +
//     person.eyeColor;


// // 2. new Object()
// // Creates an object using the Object constructor.

// const person02 = new Object({
//     firstName: "John",
//     lastName: "Doe"
// });

// // Accesses the object's properties.
// document.getElementById("demo19").innerHTML =
//     person02.firstName + " | " + person02.lastName;


// // 3. Object.create()
// // Creates a new object using another object as its prototype.

// const person03 = {
//     firstName: "John",
//     lastName: "Doe"
// };

// // man inherits properties from person03.
// const man = Object.create(person03);

// // Creates/updates an own property on man.
// man.firstName = "Peter";

// // firstName comes from man.
// // lastName is inherited from person03.
// document.getElementById("demo20").innerHTML =
//     man.firstName + " | " + man.lastName; // Peter | Doe


// // 4. Object.fromEntries()
// // Converts an array of key-value pairs into an object.

// const fruits = [
//     ["apples", 300],
//     ["pears", 900],
//     ["bananas", 500]
// ];

// // Converts the array into an object.
// const myObj = Object.fromEntries(fruits);

// // JSON.stringify() converts the object into a JSON string.
// document.getElementById("demo21").innerHTML =
//     JSON.stringify(myObj);


// // 5. Object.assign()
// // Copies properties from a source object into a target object.

// const person04 = {
//     firstName: "John",
//     lastName: "Doe",
//     age: 50
// };

// const person5 = {
//     firstName: "Anne",
//     lastName: "Smith"
// };

// // person04 = TARGET object.
// // person5 = SOURCE object.
// // Copies source properties into target.
// // Matching properties are overwritten.
// // The original target object is modified.
// Object.assign(person04, person5);

// document.getElementById("demo22").innerHTML =
//     JSON.stringify(person04);


// // DEMO 9: JavaScript Primitive Values
// // Primitive values are basic data types.
// // Examples: string, number, boolean, undefined, null, bigint and symbol.

// let name = "Karthik"; // String
// let age = 22; // Number
// let isStudent = true; // Boolean

// // typeof returns the data type of a value.
// document.getElementById("demo23").innerHTML =
//     typeof name + " | " +
//     typeof age + " | " +
//     typeof isStudent; // string | number | boolean


// // 7. Immutable Values (Primitive Values)
// // Primitive values are copied by value.

// let x = 3.14;

// // yy receives a separate copy of x.
// let yy = x;

// // Changes yy only. It does not change x.
// yy = 5.14;

// document.getElementById("demo24").innerHTML = x; // 3.14
// document.getElementById("demo25").innerHTML = yy; // 5.14


// // 8. Mutable Objects
// // Objects can be changed through any reference pointing to them.

// const person6 = {
//     firstName: "John",
//     age: 50
// };

// // y and person6 refer to the SAME object.
// const y = person6;

// // Changes the object's age through y.
// // person6.age also becomes 10 because both refer to the same object.
// y.age = 10;

// document.getElementById("demo25").innerHTML =
//     "Person age: " + person6.age +
//     " | Y age: " + y.age; // Person age: 10 | Y age: 10


// // DEMO 10: JavaScript Object Method
// // A method is a function stored as an object property.

// const personz = {
//     firstName: "John",
//     lastName: "Doe",
//     id: 5566,

//     fullName: function() {
//         // this refers to personz when personz.fullName() is called.
//         return this.firstName + " " + this.lastName;
//     }
// };

// // Calls the fullName() method.
// document.getElementById("demo26").innerHTML = personz.fullName(); // John Doe


// // DEMO 11: Normal Method
// // getlang() is a normal method, not a getter.
// // Parentheses are required to call it.

// const perso11 = {
//     firstNamme: "JOHN",
//     lastNamme: "Doe",
//     language: "English",

//     getlang() {
//         return this.language; // Returns English.
//     }
// };

// document.getElementById("demo27").innerHTML = perso11.getlang();


// // DEMO 12: Getter
// // A getter allows us to access a function like a property.
// // No parentheses are needed when accessing a getter.

// const pperson = {
//     language: "ENGLISH",

//     get lang() {
//         return this.language; // Returns the language property.
//     }
// };

// // Accesses the getter like a normal property.
// document.getElementById("demo28").innerHTML = pperson.lang; // ENGLISH


// // DEMO 13: Setter
// // A setter allows us to update a property using assignment.

// const ppersonn = {
//     language: "ENGLISH",

//     set lang(value) {
//         // Receives the assigned value and updates language.
//         this.language = value;
//     }
// };

// // Calls the setter and passes "FRENCH" as value.
// ppersonn.lang = "FRENCH";

// // Displays the updated language property.
// document.getElementById("demo29").innerHTML = ppersonn.language; // FRENCH

// // function a(i) {
// //     let b = i;

// //     return {

// //         add(amou) {
// //             balance = balance + amou;
// //         },
// //         ch() {
// //             return balance;
// //         }
// //     }
// // }


function bank() {
    let balance = 0;

    return function() {
        balance += 1000;
        return balance;
    };
}

const add = bank();

document.getElementById("demo30").innerHTML = add()