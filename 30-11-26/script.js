function sayHello() {
    return "Hello World";
}

document.getElementById("demo").innerHTML = sayHello();

function multiply(a, b) {
    return a * b;
}

document.getElementById("demo1").innerHTML = multiply(5, 10);

function add(a, b) {
    return a + b;
}

document.getElementById("demo2").innerHTML = add(10, 20);

function greet(name) {
    return "Hello " + name;
}

document.getElementById("demo3").innerHTML = greet("Karthik");



let timeout;
let interval;
let blinkInterval;
let count = 0;

timeout = setTimeout(function() {
    document.getElementById("demo4").innerHTML = "Counter is starting";
}, 2000);

function startCounter() {
    if (!interval) {
        interval = setInterval(function() {
            count++;

            const demo = document.getElementById("demo6");
            demo.innerHTML = count;
            demo.style.visibility = "visible";

            if (count % 3 === 0) {
                demo.style.visibility = "hidden";

                setTimeout(function() {
                    demo.style.visibility = "visible";
                }, 300);
            }
        }, 1000);
    }
}

function stopCounter() {
    clearInterval(interval);
    interval = null;
}

function clearAll() {

    clearTimeout(timeout);
    clearInterval(interval);
    clearInterval(blinkInterval);

    timeout = null;
    interval = null;
    blinkInterval = null;

    count = 0;

    document.getElementById("demo4").innerHTML = "";
    document.getElementById("demo5").innerHTML = "";
    document.getElementById("demo6").innerHTML = "";

    document.getElementById("demo6").style.visibility = "visible";
}


const person = {
    firstName: "John",
    lastName: "Doe",
    age: 25,
    city: "Chennai"
};

document.getElementById("object1").innerHTML = person.firstName;

document.getElementById("object2").innerHTML = person.lastName;

document.getElementById("object3").innerHTML = person.age;

document.getElementById("object4").innerHTML = person.city;

document.getElementById("object5").innerHTML =
    person.firstName + " " + person.lastName;

person.age = 26;

document.getElementById("object6").innerHTML = person.age;



// Global scope
let globalName = "Karthik";

function showGlobal() {
    return globalName;
}

document.getElementById("scope1").innerHTML = showGlobal();


// Function scope
function showLocal() {
    let localName = "John";
    return localName;
}

document.getElementById("scope2").innerHTML = showLocal();


// Block scope
{
    let blockName = "JavaScript";
    document.getElementById("scope3").innerHTML = blockName;
}



const today = new Date();

document.getElementById("date1").innerHTML = today;

document.getElementById("date2").innerHTML = today.getFullYear();

document.getElementById("date3").innerHTML = today.getMonth() + 1;

document.getElementById("date4").innerHTML = today.getDate();

document.getElementById("date5").innerHTML = today.toLocaleDateString("en-IN"); // Indian date format
//indian method 


// 1. Creating an array
const car = ["Saab", "Volvo", "BMW"];

document.getElementById("array1").innerHTML = car;


// 2. Creating an empty array
const cars = [];

cars[0] = "Saab";
cars[1] = "Volvo";
cars[2] = "BMW";

document.getElementById("array2").innerHTML = cars;


// 3. Using new Array()
const carss = new Array("BMW", "Volvo", "Audi");

document.getElementById("array3").innerHTML = carss;


// 4. Accessing array elements
document.getElementById("array4").innerHTML = car[0];


// 5. Changing array elements
car[1] = "Toyota";

document.getElementById("array5").innerHTML = car;


// 6. Array length
document.getElementById("array6").innerHTML = car.length;


// 7. Accessing the last element
document.getElementById("array7").innerHTML = car[car.length - 1];


// 8. Converting array to string
document.getElementById("array8").innerHTML = car.toString();


// 9. Joining array elements
document.getElementById("array9").innerHTML = car.join(" - ");


// 10. Adding an element using push()
car.push("Honda");

document.getElementById("array10").innerHTML = car;


// 11. Removing an element using pop()
car.pop();

document.getElementById("array11").innerHTML = car;


// 12. Adding an element using unshift()
car.unshift("Audi");

document.getElementById("array12").innerHTML = car;


// 13. Removing an element using shift()
car.shift();

document.getElementById("array13").innerHTML = car;


// 14. Deleting an element
const fruits = ["Apple", "Banana", "Mango"];

delete fruits[1];

document.getElementById("array14").innerHTML = fruits;


// 15. Adding elements using index
const people15 = [];

people15[0] = "John";
people15[3] = "David";

document.getElementById("array15").innerHTML =
    people15 + " | Length: " + people15.length;


// 16. Associative arrays
const person16 = {
    firstName: "John",
    lastName: "Doe"
};

document.getElementById("array16").innerHTML = person16.firstName;


// 17. Named properties in arrays
const people17 = ["John", "David"];

people17.firstPerson = "Karthik";

document.getElementById("array17").innerHTML =
    people17.firstPerson + " | Length: " + people17.length;


// 18. Creating an array using new Array()
const people18 = new Array(3);

document.getElementById("array18").innerHTML =
    "Length: " + people18.length;


// 19. Checking whether a variable is an array
document.getElementById("array19").innerHTML =
    Array.isArray(car);


// 20. instanceof Array
document.getElementById("array20").innerHTML =
    car instanceof Array;


// 21. Sorting an array
const fruits21 = ["Banana", "Orange", "Apple"];

fruits21.sort();

document.getElementById("array21").innerHTML = fruits21;


// 22. Reversing an array
fruits21.reverse();

document.getElementById("array22").innerHTML = fruits21;


// 23. Numeric ascending sort
const numbers23 = [40, 100, 1, 5, 25, 10];

numbers23.sort(function(a, b) {
    return a - b;
});
// sort()
//importantt sortinggg

document.getElementById("array23").innerHTML = numbers23;


// 24. Numeric descending sort
const numbers24 = [40, 100, 1, 5, 25, 10];

numbers24.sort(function(a, b) {
    return b - a;
});

document.getElementById("array24").innerHTML = numbers24;


// 25. Finding the largest number
const numbers25 = [10, 20, 30, 40];

document.getElementById("array25").innerHTML =
    Math.max(...numbers25);


// 26. Finding the smallest number
document.getElementById("array26").innerHTML =
    Math.min(...numbers25);


// 27. Array map()
const numbers27 = [1, 2, 3, 4];

const doubled = numbers27.map(function(number) {
    return number * 2;
});

document.getElementById("array27").innerHTML = doubled;
//check again map and foreach 


// 28. Array filter()
const numbers28 = [10, 20, 30, 40, 50];

const over20 = numbers28.filter(function(number) {
    return number > 20;
});

document.getElementById("array28").innerHTML = over20;


// 29. Array forEach()
const numbers29 = [10, 20, 30];

let output29 = "";

numbers29.forEach(function(number) {
    output29 += number + " ";
});

document.getElementById("array29").innerHTML = output29;