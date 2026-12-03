// 1. WINDOW
document.getElementById("demo1").innerHTML = // Select HTML element and display content
    "Width: " + window.innerWidth + "<br>" + // Get browser window width
    "Height: " + window.innerHeight; // Get browser window height


// 2. SCREEN
document.getElementById("demo2").innerHTML = // Display screen information
    "Width: " + screen.width + "<br>" + // Get total screen width
    "Height: " + screen.height + "<br>" + // Get total screen height
    "Available Width: " + screen.availWidth + "<br>" + // Get available screen width
    "Available Height: " + screen.availHeight + "<br>" + // Get available screen height
    "Color Depth: " + screen.colorDepth + "<br>" + // Get color depth in bits
    "Pixel Depth: " + screen.pixelDepth; // Get pixel depth in bits


// 3. LOCATION
document.getElementById("demo3").innerHTML = // Display current URL information
    "URL: " + location.href + "<br>" + // Get complete URL
    "Hostname: " + location.hostname + "<br>" + // Get domain name
    "Host: " + location.host + "<br>" + // Get hostname and port
    "Path: " + location.pathname + "<br>" + // Get URL path
    "Protocol: " + location.protocol + "<br>" + // Get protocol (http: or https:)
    "Port: " + location.port + "<br>" + // Get port number
    "Origin: " + location.origin + "<br>" + // Get protocol + hostname + port
    "Search: " + location.search + "<br>" + // Get query parameters
    "Hash: " + location.hash; // Get URL fragment after #


// 4. HISTORY
document.getElementById("demo4").innerHTML = // Display browser history information
    "History Length: " + history.length + "<br>" + // Get number of history entries
    "History State: " + history.state; // Get current history state

// history.go(1); //
// history.go(0); // Reload current page

window.addEventListener("popstate", function(event) { // Listen when history changes through back/forward
    console.log(event.state); // Display saved history state
});


// 5. NAVIGATOR
document.getElementById("demo5").innerHTML = // Display browser information
    "Cookies Enabled: " + navigator.cookieEnabled + "<br>" + // Check whether cookies are enabled
    "Language: " + navigator.language + "<br>" + // Get browser language
    "Online: " + navigator.onLine + "<br>" + // Check browser's online status
    "User Agent: " + navigator.userAgent + "<br>" + // Get browser identification string
    "Platform: " + navigator.platform; // Get browser platform information


// 6. POPUP BOXES
function showAlert() { // Function to show alert
    alert("Hello!"); // Display message popup
}

function showConfirm() { // Function to show confirmation popup
    let result = confirm("Are you sure?"); // Return true for OK or false for Cancel
    document.getElementById("demo6").innerHTML = result; // Display true or false
}

function showPrompt() { // Function to show input popup
    let name = prompt("Enter your name:"); // Ask user to enter a value
    document.getElementById("demo6").innerHTML = name; // Display entered value
}


// 7. COOKIES
function createCookie() { // Function to create cookie
    document.cookie = "username=Karthik; path=/"; // Store cookie for the entire website
    document.getElementById("demo7").innerHTML = "Cookie Created"; // Display message
}

function readCookie() { // Function to read cookie
    document.getElementById("demo7").innerHTML = document.cookie; // Display stored cookies
}

function updateCookie() { // Function to update cookie
    document.cookie = "username=John; path=/"; // Change username cookie value
    document.getElementById("demo7").innerHTML = "Cookie Updated"; // Display message
}

function deleteCookie() { // Function to delete cookie
    document.cookie =
        "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/"; // Expire cookie immediately
    document.getElementById("demo7").innerHTML = "Cookie Deleted"; // Display message
}


// 8. ENCODE AND DECODE
let encoded = encodeURIComponent("Hello World"); // Encode special characters in URL component
let decoded = decodeURIComponent(encoded); // Decode encoded URL component

document.getElementById("demo8").innerHTML = // Display encoded and decoded values
    "Encoded: " + encoded + "<br>" + // Display Hello%20World
    "Decoded: " + decoded; // Display Hello World


// 9. FETCH USING THEN
function loadText() { // Function to fetch text file
    fetch("data.txt") // Send request to data.txt
        .then(response => response.text()) // Convert response into text
        .then(data => { // Receive converted text
            document.getElementById("demo9").innerHTML = data; // Display text
        })
        .catch(error => { // Handle request errors
            document.getElementById("demo9").innerHTML = error.message; // Display error message
        });
}


// 10. RESPONSE PROPERTIES //check
async function loadData() { // Async function to handle fetch
    try { // Start error handling
        const response = await fetch("data.txt"); // Wait for server response

        document.getElementById("demo10").innerHTML = // Display response properties
            "OK: " + response.ok + "<br>" + // Check whether HTTP status is successful (200-299)
            "Status: " + response.status + "<br>" + // Get HTTP status code
            "Status Text: " + response.statusText + "<br>" + // Get HTTP status message
            "URL: " + response.url; // Get final response URL

    } catch (error) { // Catch network or other errors
        document.getElementById("demo10").innerHTML = error.message; // Display error
    }
}


// 11. ASYNCHRONOUS OUTPUT check fullyy
async function asyncExample() { // Create asynchronous function
    const response = await fetch("data.txt"); // Wait for file response 
    const data = await response.text(); // Wait for response text  

    document.getElementById("demo11").innerHTML = data; // Display fetched text
}

document.getElementById("demo11").innerHTML = // Display message immediately
    "JavaScript continues.";

asyncExample(); // Run async function without blocking other JavaScript


// 12. RESPONSE METHODS
async function responseMethods() { // Function to demonstrate response methods
    const response = await fetch("data.txt"); // Fetch file
    const data = await response.text(); // Convert response into text

    document.getElementById("demo12").innerHTML = data; // Display text

}


// 13. JSON INTRO AND SYNTAX
let jsonString = '{"name":"John","age":25}'; // JSON stored as a string

document.getElementById("demo13").innerHTML = jsonString; // Display JSON string


// 14. JSON VALUES
let jsonValues = { // Create JavaScript object with JSON-compatible values
    name: "John", // String value
    age: 25, // Number value
    isStudent: true, // Boolean value
    address: null, // Null value
    subjects: ["Java", "JS"], // Array value
    marks: { math: 90 } // Nested object
};

document.getElementById("demo14").innerHTML = // Display object values
    jsonValues.name + "<br>" + // Access name property
    jsonValues.age + "<br>" + // Access age property
    jsonValues.isStudent + "<br>" + // Access boolean property
    jsonValues.subjects[0] + "<br>" + // Access first array element
    jsonValues.marks.math; // Access nested object property


// 15. JSON PARSE
let text = '{"name":"Alice","age":21}'; // JSON string
let obj = JSON.parse(text); // Convert JSON string into JavaScript object

document.getElementById("demo15").innerHTML = // Display parsed values
    obj.name + " - " + obj.age; // Access object properties


// 16. JSON STRINGIFY
let student = { // Create JavaScript object
    name: "Karthik", // Name property
    age: 22 // Age property
};

let result = JSON.stringify(student); // Convert JavaScript object into JSON string

document.getElementById("demo16").innerHTML = result; // Display JSON string


// 17. JSON HTML
let products = [ // Create array of product objects
    { name: "Laptop", price: 50000 }, // First product
    { name: "Phone", price: 20000 } // Second product
];

let output = ""; // Create empty string for output

products.forEach(product => { // Loop through each product
    output += product.name + " - ₹" + product.price + "<br>"; // Add product details to output
});

document.getElementById("demo17").innerHTML = output; // Display all products


// 18. JSON VS XML
let json = { name: "John", age: 25 }; // Create JavaScript object
let xml = "<student><name>John</name><age>25</age></student>"; // Create XML string

document.getElementById("demo18").innerHTML = // Display both formats
    "JSON: " + JSON.stringify(json) + "<br>" + // Convert object into JSON string
    "XML: " + xml; // Display XML string


// FETCH JSON
async function loadJSON() { // Function to fetch JSON file
    try { // Start error handling
        const response = await fetch("data.json"); // Fetch JSON file

        if (!response.ok) { // Check whether HTTP response is successful
            throw new Error("HTTP Error: " + response.status); // Throw error if unsuccessful
        }

        const data = await response.json(); // Convert JSON response into JavaScript object

        document.getElementById("demo9").innerHTML = // Display JSON properties
            "Name: " + data.name + "<br>" + // Access name
            "Age: " + data.age; // Access age

    } catch (error) { // Catch errors
        document.getElementById("demo9").innerHTML = error.message; // Display error message
    }
}


// ERROR HANDLING
async function checkError() { // Function to demonstrate error handling
    try { // Start try block
        const response = await fetch("wrong.txt"); // Fetch file that may not exist

        if (!response.ok) { // Check HTTP response status
            throw new Error(response.status + " " + response.statusText); // Throw HTTP error
        }

        document.getElementById("demo9").innerHTML = // Display file content
            await response.text(); // Convert response into text

    } catch (error) { // Catch network or HTTP errors
        document.getElementById("demo9").innerHTML = error.message; // Display error message
    }
}



// 20. GEOLOCATION API
function getLocation() { // Function to get user's location
    if (navigator.geolocation) { // Check whether geolocation is supported
        navigator.geolocation.getCurrentPosition( // Request current location
            function(position) { // Run when location is successfully received
                document.getElementById("demo20").innerHTML = // Display coordinates
                    "Latitude: " + position.coords.latitude + "<br>" + // Get latitude
                    "Longitude: " + position.coords.longitude; // Get longitude
            },
            function(error) { // Run if location request fails
                document.getElementById("demo20").innerHTML = error.message; // Display error
            }
        );
    } else { // Run if geolocation is unsupported
        document.getElementById("demo20").innerHTML =
            "Geolocation not supported"; // Display unsupported message
    }
}


// 21. POINTER EVENTS API
let pointer = document.getElementById("pointer"); // Select pointer element

pointer.addEventListener("pointerdown", function(event) { // Run when pointer is pressed
    document.getElementById("demo21").innerHTML =
        "Pointer Down: " + event.pointerType; // Display pointer type (mouse, touch, pen)
});

pointer.addEventListener("pointerup", function() { // Run when pointer is released
    document.getElementById("demo21").innerHTML = "Pointer Up"; // Display message
});

pointer.addEventListener("pointermove", function(event) { // Run when pointer moves
    document.getElementById("demo21").innerHTML = // Display pointer coordinates
        "X: " + event.clientX + "<br>" + // Get horizontal position
        "Y: " + event.clientY; // Get vertical position
});


// 22. WEB STORAGE API
function saveData() { // Function to save browser storage data
    localStorage.setItem("username", "Karthik"); // Save data permanently in browser storage
    sessionStorage.setItem("city", "Chennai"); // Save data for current tab session

    document.getElementById("demo22").innerHTML = "Data Saved"; // Display message
}

function readData() { // Function to read storage data
    document.getElementById("demo22").innerHTML = // Display stored values
        "Local: " + localStorage.getItem("username") + "<br>" + // Read localStorage value
        "Session: " + sessionStorage.getItem("city"); // Read sessionStorage value
}

function removeData() { // Function to remove storage data
    localStorage.removeItem("username"); // Remove username from localStorage
    sessionStorage.removeItem("city"); // Remove city from sessionStorage

    document.getElementById("demo22").innerHTML = "Data Removed"; // Display message
}

// localStorage.clear(); // Remove all localStorage data for this origin
// sessionStorage.clear(); // Remove all sessionStorage data for this origin and tab


// 23. VALIDATION API
function validateInput() { // Function to validate input
    let input = document.getElementById("age"); // Select input element

    if (input.checkValidity()) { // Check whether input satisfies HTML validation rules
        document.getElementById("demo23").innerHTML = "Valid Input"; // Display success
    } else { // Run if input is invalid
        document.getElementById("demo23").innerHTML =
            input.validationMessage; // Display browser validation message
    }
}


// 24. WEB WORKER API
let worker; // Declare worker variable

function startWorker() { // Function to start web worker
    if (typeof Worker !== "undefined") { // Check whether Web Workers are supported
        if (!worker) { // Check whether worker is not already created
            worker = new Worker("worker.js"); // Create worker from external JS file
        }

        worker.onmessage = function(event) { // Listen for messages from worker
            document.getElementById("demo24").innerHTML = event.data; // Display worker result
        };
    } else { // Run if Web Workers are unsupported
        document.getElementById("demo24").innerHTML =
            "Web Workers not supported"; // Display unsupported message
    }
}

function stopWorker() { // Function to stop worker
    if (worker) { // Check whether worker exists
        worker.terminate(); // Stop worker execution
        worker = null; // Reset worker variable

        document.getElementById("demo24").innerHTML = "Worker Stopped"; // Display message
    }
}


// LOAD INITIAL DATA
loadData(); // Run response properties example when script loads
responseMethods(); // Run response methods example when script loads

//check againnnnlast 2