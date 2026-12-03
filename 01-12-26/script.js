// 1. Create a Set
const letters = new Set(["a", "b", "c", "c"]);

document.getElementById("demo1").innerHTML = "Set: " + [...letters];

// 2. Add Values
letters.add("d");

document.getElementById("demo2").innerHTML = "After add: " + [...letters];

// 3. Set Size
document.getElementById("demo3").innerHTML = "Size: " + letters.size;

// 4. Check Value
document.getElementById("demo4").innerHTML = "Has a: " + letters.has("a");

// 5. Delete Value
letters.delete("b");

document.getElementById("demo5").innerHTML = "After delete: " + [...letters];

// 6. forEach()
let text = "";

letters.forEach(function(value) {
    text = text + value + " ";
});

document.getElementById("demo6").innerHTML = "forEach: " + text;

// 7. values()
document.getElementById("demo7").innerHTML = "Values: " + [...letters.values()];

// 8. keys()
document.getElementById("demo8").innerHTML = "Keys: " + [...letters.keys()];

// 9. entries()
document.getElementById("demo9").innerHTML =
    "Entries: " + JSON.stringify([...letters.entries()]);

// 10. Set Logic Methods
const A = new Set([1, 2, 3]);
const B = new Set([3, 4, 5]);

// Union
document.getElementById("demo10").innerHTML = "Union: " + [...A.union(B)];

// Intersection
document.getElementById("demo11").innerHTML =
    "Intersection: " + [...A.intersection(B)];

// Difference
document.getElementById("demo12").innerHTML =
    "Difference: " + [...A.difference(B)];

// Symmetric Difference
document.getElementById("demo13").innerHTML =
    "Symmetric Difference: " + [...A.symmetricDifference(B)];

// Subset
const C = new Set([1, 2]);

document.getElementById("demo14").innerHTML =
    "C is subset of A: " + C.isSubsetOf(A);

// Superset
document.getElementById("demo15").innerHTML =
    "A is superset of C: " + A.isSupersetOf(C);

// Disjoint
const D = new Set([6, 7]);

document.getElementById("demo16").innerHTML =
    "A and D are disjoint: " + A.isDisjointFrom(D);

// 11. WeakSet - Create and Add Objects
const mySet = new WeakSet();

const myObj = {
    name: "John",
};

mySet.add(myObj);

document.getElementById("demo17").innerHTML =
    "WeakSet has object: " + mySet.has(myObj);

// 12. WeakSet - Delete Objects
mySet.delete(myObj);

document.getElementById("demo18").innerHTML =
    "After delete: " + mySet.has(myObj);

// 13. Create an Empty Map
const fruits = new Map();

fruits.set("apples", 500);
fruits.set("bananas", 300);
fruits.set("oranges", 200);

document.getElementById("demo19").innerHTML = "Create Map: " + fruits.size;

// 14. Create Map Using Array
const fruits2 = new Map([
    ["apples", 500],
    ["bananas", 300],
    ["oranges", 200],
]);

document.getElementById("demo20").innerHTML =
    "Map Using Array: " + fruits2.get("apples");

// 15. Map set() - Add Values
fruits.set("mangoes", 100);

document.getElementById("demo21").innerHTML =
    "After Adding Mangoes: " + fruits.size;

// 16. Map set() - Change Values
fruits.set("apples", 200);

document.getElementById("demo22").innerHTML =
    "Updated Apples: " + fruits.get("apples");

// 17. Map get() - Get Values
document.getElementById("demo23").innerHTML =
    "Get Bananas: " + fruits.get("bananas");

// 18. Map size
document.getElementById("demo24").innerHTML = "Map Size: " + fruits.size;

// 19. Map delete()
fruits.delete("oranges");

document.getElementById("demo25").innerHTML =
    "After Delete Oranges: " + fruits.size;

// 20. Map clear()
const tempMap = new Map([
    ["A", 10],
    ["B", 20],
    ["C", 30],
]);

tempMap.clear();

document.getElementById("demo26").innerHTML = "After Clear: " + tempMap.size;

// 21. Map has()
document.getElementById("demo27").innerHTML =
    "Has Apples: " + fruits.has("apples");

// 22. Map forEach()
let mapText = "";

fruits.forEach(function(value, key) {
    mapText = mapText + key + " = " + value + " | ";
});

document.getElementById("demo28").innerHTML = "forEach: " + mapText;

// 23. Map entries()
let entries = "";

for (const x of fruits.entries()) {
    entries = entries + x[0] + " = " + x[1] + " | ";
}

document.getElementById("demo29").innerHTML = "Entries: " + entries;

// 24. Map keys()
let keys = "";

for (const x of fruits.keys()) {
    keys += x + " ";
}

document.getElementById("demo30").innerHTML = "Keys: " + keys;

// 25. Map values()
let values = "";

for (const x of fruits.values()) {
    values += x + " ";
}

document.getElementById("demo31").innerHTML = "Values: " + values;

// 26. Sum All Values
let total = 0;

for (const x of fruits.values()) {
    total += x;
}

// document.getElementById("demo32").innerHTML = "Totaal: " + total;

const number = [1, 2, 3, 4, 5];
const mulpti = number.map((num) => num * 2);
document.getElementById("demo33").innerHTML = "Map: " + mulpti;

// go through this for each vs map


// map return array //foreach wont return

// document.getElementById("date5").innerHTML = today.toLocaleDateString("en-IN");