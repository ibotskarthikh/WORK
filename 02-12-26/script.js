// 1. REGEXP
let regex = /Hello/; //Text

document.getElementById("demo1").innerHTML = regex.test("Hello World"); // Match

// 2. FLAGS
document.getElementById("demo2").innerHTML =
    /hello/gi.test("HELLO") + // Global, Ignore-case
    "<br>" +
    /hello/m.test("hello"); // Multiline

// 3. CHARACTER CLASSES
document.getElementById("demo3").innerHTML =
    /[a-z]/.test("hello") + // Lowercase
    "<br>" +
    /[A-Z]/.test("Hello") + // Uppercase
    "<br>" +
    /[0-9]/.test("12k3") + // Digits
    "<br>" +
    /[^0-9]/.test("Hello"); // Non-digits

// 4. METACHARACTERS
document.getElementById("demo4").innerHTML =
    /\d/.test("123") + // Digit
    "<br>" +
    /\D/.test("Hello") + // Non-digit
    "<br>" +
    /\w/.test("Hello") + // Word-character
    "<br>" +
    /\W/.test("@") + // Non-word-character
    "<br>" +
    /\s/.test("Hello World") + // Whitespace
    "<br>" +
    /\S/.test("Hello") + // Non-whitespace
    "<br>" +
    /\bcat\b/.test("A cat") + // Word-boundary
    "<br>" +
    /\Bcat/.test("scat"); // Non-boundary

// 5. ASSERTIONS
document.getElementById("demo5").innerHTML =
    /^Hello/.test("Hello World") + // Start
    "<br>" +
    /World$/.test("Hello World") + // End
    "<br>" +
    /Hello(?= World)/.test("Hello World") + // Lookahead
    "<br>" +
    /Hello(?! JavaScript)/.test("Hello World") + // Negative-lookahead
    "<br>" +
    /(?<=Hello )World/.test("Hello World") + // Lookbehind
    "<br>" +
    /(?<!Hi )World/.test("Hello World"); // Negative-lookbehind

// 6. GROUPS
document.getElementById("demo6").innerHTML =
    /(?:Hello) World/.test("Hello World") + // Non-capturing //gothroughagain
    "<br>" +
    JSON.stringify(/(\w+)@gmail\.com/.exec("karthik@gmail.com")) + // Capturing
    "<br>" +
    JSON.stringify(/(?:\w+)@gmail\.com/.exec("karthik@gmail.com")) + // Non-capturing
    "<br>" +
    /cat|dog/.test("I have a dog") + // OR
    "<br>" +
    /(ha)\1/.test("haha"); // Backreference

// 7. QUANTIFIERS
document.getElementById("demo7").innerHTML =
    /a*/.test("aaa") + // Zero-or-more
    "<br>" +
    /a+/.test("aaa") + // One-or-more
    "<br>" +
    /a?/.test("a") + // Zero-or-one
    "<br>" +
    /a{7}/.test("aaa") + // Exactly-three
    "<br>" +
    /a{7,}/.test("aaa") + // Minimum-two
    "<br>" +
    /a{2,4}/.test("aaa") + // Range
    "<br>" +
    JSON.stringify(/a+?/.exec("aaaa")); // Lazy

// 8. PATTERNS
document.getElementById("demo8").innerHTML =
    /^[a-zA-Z]+$/.test("Karthik") + // Letters-only
    "<br>" +
    /^[0-9]{10}$/.test("9876543210") + // 10-digits
    "<br>" +
    /^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test("test@gmail.com");
// ^ Start, [\w.-]+ Username, @ Symbol, [\w.-]+ Domain, \. Dot, [a-zA-Z]{2,} Extension, $ End
// + // Email
"<br>" + /^(?=.*[A-Z])(?=.*\d).{8,}$/.test("Hello123"); // Password

// 9. REGEXP OBJECT
let obj = new RegExp("hello", "gi"); // Constructor

document.getElementById("demo9").innerHTML =
    obj.source + // Pattern
    "<br>" +
    obj.flags; // Flags

// 10. REGEXP METHODS
document.getElementById("demo10").innerHTML =
    /hello/i.test("HELLO") + // Boolean
    "<br>" +
    JSON.stringify(/hello/i.exec("HELLO")) + // First-match
    "<br>" +
    JSON.stringify("hello hello".match(/hello/g)) + // All-matches
    "<br>" +
    JSON.stringify([...
        "hello hello".matchAll(/hello/g)
    ]) + // Match-iterator
    "<br>" +
    "hello".search(/ell/) + // Index
    "<br>" +
    "cat cat".replace(/^cat/g, "dog") + // Replace
    "<br>" +
    "cat cat".replaceAll("cat", "dog") + // Replace-all
    "<br>" +
    JSON.stringify("one,two,three".split(/,/)); //Split

// 11. DATA TYPES

// Primitive
let name = "Karthik"; // String
let age = 22; // Number
let isStudent = true; // Boolean
let x; // Undefined
let empty = null; // Null
let id = Symbol("id"); // Symbol

// Objects
let person = {
    namee: "John",
    age: 25,
}; // Object

let fruits = ["Apple", "Mango"]; // Array
let today = new Date(); // Date

let map = new Map(); // Map
map.set("name", "John"); // Insert

let set = new Set([1, 2, 3]); // Set

// Typeof
let type1 = typeof name; // String
let type2 = typeof age; // Number
let type3 = typeof isStudent; // Boolean
let type4 = typeof x; // Undefined
let type5 = typeof empty; // Object
let type6 = typeof person; // Object
let type7 = typeof fruits; // Object
let type9 = typeof id; // Symbol

// Array-check
let isArray = Array.isArray(fruits); // Validation

// Undefined
let value; // Unassigned

// NaN
let result = "Hello" / 2; // Invalid
let checkNaN = Number.isNaN(result); // Validation

// Conversion
let number = 123;
let stringValue = number.toString(); // String

let price = 1000000;
let localPrice = price.toLocaleString("en-IN"); // Indian-format
let localPrice1 = price.toLocaleString("en-US"); // US-format

// Coercion
let a = 10 + "20"; // Concatenation
let b = "10" - 5; // Subtraction //checkthisagain

// Type-conversion
let num = Number("123"); // Number
let str = String(123); // String
let int = parseInt("12.5"); // Integer
let float = parseFloat("12.5"); // Float

// Array-destructuring
let colors = ["Red", "Blue", "Green"];
let [first, second, third] = colors; // Extraction

// Object-destructuring
let student = {
    studentName: "Karthik",
    studentAge: 22,
};

let { studentName, studentAge } = student; // Extraction

// Display
document.getElementById("demo11").innerHTML =
    "String: " +
    name +
    "<br>" +
    "Number: " +
    age +
    "<br>" +
    "Boolean: " +
    isStudent +
    "<br>" +
    "Undefined: " +
    x +
    "<br>" +
    "Null: " +
    empty +
    "<br>" +
    "Symbol: " +
    id.toString() +
    "<br>" +
    "Object: " +
    JSON.stringify(person) +
    "<br>" +
    "Array: " +
    fruits +
    "<br>" +
    "Date: " +
    today +
    "<br>" +
    "Map: " +
    map.get("name") +
    "<br>" +
    "Set: " + [...set] +
    "<br>" +
    "typeof name: " +
    type1 +
    "<br>" +
    "typeof age: " +
    type2 +
    "<br>" +
    "typeof boolean: " +
    type3 +
    "<br>" +
    "typeof undefined: " +
    type4 +
    "<br>" +
    "typeof null: " +
    type5 +
    "<br>" +
    "typeof object: " +
    type6 +
    "<br>" +
    "typeof array: " +
    type7 +
    "<br>" +
    "typeof Symbol: " +
    type9 +
    "<br>" +
    "Array.isArray: " +
    isArray +
    "<br>" +
    "Undefined value: " +
    value +
    "<br>" +
    "NaN: " +
    result +
    "<br>" +
    "Number.isNaN: " +
    checkNaN +
    "<br>" +
    "toString: " +
    stringValue +
    "<br>" +
    "toLocaleString (India): " +
    localPrice +
    "<br>" +
    "toLocaleString (US): " +
    localPrice1 +
    "<br>" +
    "Type Coercion (+): " +
    a +
    "<br>" +
    "Type Coercion (-): " +
    b +
    "<br>" +
    "Number: " +
    num +
    "<br>" +
    "String: " +
    str +
    "<br>" +
    "parseInt: " +
    int +
    "<br>" +
    "parseFloat: " +
    float +
    "<br>" +
    "Array Destructuring: " +
    first +
    ", " +
    second +
    ", " +
    third +
    "<br>" +
    "Object Destructuring: " +
    studentName +
    ", " +
    studentAge;

// 12. MOUSE EVENTS

document.getElementById("click").addEventListener("click", function() {
    // Click
    document.getElementById("mouse").innerHTML = "Clicked!";
});

document.getElementById("double").addEventListener("dblclick", function() {
    // Double-click
    document.getElementById("mouse").innerHTML = "Double Clicked!";
});

document.getElementById("mouse").addEventListener("mouseover", function() {
    // Mouse-enter
    this.style.color = "red"; // Red
});

document.getElementById("mouse").addEventListener("mouseout", function() {
    // Mouse-leave
    this.style.color = "black"; // Black
});

// 13. KEYBOARD EVENTS

document
    .getElementById("keyboard")
    .addEventListener("keydown", function(event) {
        // Key-press
        document.getElementById("key").innerHTML = "Key: " + event.key; // Key-value
    });

// 14. LOAD EVENT

window.addEventListener("load", function() {
    // Page-load
    document.getElementById("load").innerHTML = "Page Loaded!";
});

// // 15. EVENT LISTENER AND EVENT OBJECT

// document.getElementById("event").addEventListener("click", function(event) { // Listener
//     document.getElementById("eventResult").innerHTML =
//         "Type: " + event.type + // Event-name
//         ", Target: " + event.target.tagName; // Element-name
// });

// // 16. BUBBLING AND CAPTURING

// // Capturing: Parent -> Child

// document.getElementById("parent").addEventListener(
//     "click",
//     function() {
//         document.getElementById("propagation").innerHTML = "Parent Capturing<br>";
//     },
//     true // Capturing
// );

// // Bubbling: Child -> Parent

// document.getElementById("child").addEventListener("click", function() {
//     document.getElementById("propagation").innerHTML += "Child Bubbling<br>";
// });

// document.getElementById("parent").addEventListener("click", function() {
//     document.getElementById("propagation").innerHTML += "Parent Bubbling<br>";
// });

// 17. PREVENTDEFAULT()

document.getElementById("link").addEventListener("click", function(event) {
    event.preventDefault();
    document.getElementById("link").innerHTML = "Navigation Prevented!";
});

document.getElementById("webapi").innerHTML =
    "Browser inner window width: " +
    window.innerWidth +
    "px<br>" +
    "Browser inner window height: " +
    window.innerHeight +
    "px";

//premitive
//check html dom
//check 15 16
// map support duplicate value?
//map , object main differ (3)
//check this again and nested array default
//spread operator
//scope
// Object

// Primitive data types store a single value.They are immutable(cannot be changed directly).
// Non - primitive types store collections or more complex data.
// Examples: String, Number, Boolean
// Examples: Object, Array, MapYes. 

// Map allows duplicate values but does NOT allow duplicate keys.

// Global = Everywhere.
// Function(or) Local = Inside function.
// Block = Inside {}.

// let a = [10, 20, 30];

// let b = [...a];

// console.log(b); // [10, 20, 30]

// let arr = [
//     [10, 20],
//     [30, 40]
// ];

// console.log(arr[0]); // [10, 20]
// console.log(arr[0][1]); // 20
// console.log(arr[1][0]); // 30

// JavaScript: Map vs Object(3 Major Differences)
// Map                                                             Object
// 1. Keys can be any data type                                    Keys are String or Symbol
// 2. Uses.size                                                    Uses Object.keys().length
// 3. Directly iterable using for...of                             Not directly iterable using for...of