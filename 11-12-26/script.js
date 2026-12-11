// 1. Named Import
import { add as sum } from "./math.js";
document.getElementById("demo1").innerHTML = sum(2, 3);

// 2. Default Import
import greet from "./math.js";
document.getElementById("demo2").innerHTML = greet();

// 3. Namespace Import
import * as math from "./math.js";
document.getElementById("demo3").innerHTML = math.add(10, 20);
document.getElementById("demo4").innerHTML = math.multiply(10, 20);

// 4. Default + Named Import
import text, { add as calculate } from "./math.js";
document.getElementById("demo5").innerHTML = text() + " " + calculate(5, 5);

// 5. Dynamic Import
import ("./math.js").then(module => {
    document.getElementById("demo6").innerHTML = module.add(20, 30);
});
// 11. Import Constant
import { PI } from "./math.js";

document.getElementById("demo7").innerHTML = PI;

//
import { name } from "./math.js";

document.getElementById("demo8").innerHTML = name;
//

import { person } from "./math.js";

document.getElementById("demo9").innerHTML = person.name;
//
import { numbers } from "./math.js";

document.getElementById("demo10").innerHTML = numbers;
//

import { amount } from "./math.js";

document.getElementById("demo11").innerHTML = amount;