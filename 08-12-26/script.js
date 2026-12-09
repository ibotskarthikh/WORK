// Access the Temporal API from the global object
const T = globalThis.Temporal;


// Demo 1: Current Date and Time
// Gets the current local date and time in ISO format
const now = T.Now.plainDateTimeISO();

// Converts the date and time into a string and displays it
document.getElementById("demo1").innerHTML = now.toString();

// Demo 2: PlainDate
// Creates a date object containing year, month and day only
const date = T.PlainDate.from("2026-12-08");

// Displays the date in ISO format (YYYY-MM-DD)
document.getElementById("demo2").innerHTML = date.toString();


// Demo 3: PlainTime
// Creates a time object containing hours, minutes and seconds
const time = T.PlainTime.from("10:30:00");

// Displays the time in HH:MM:SS format
document.getElementById("demo3").innerHTML = time.toString();


// Demo 4: PlainDateTime
// Creates an object containing both date and time
const dateTime = T.PlainDateTime.from("2026-12-08T10:30:00");

// Displays the date and time together
document.getElementById("demo4").innerHTML = dateTime.toString();


// Demo 5: Instant
// Creates an exact point in time using UTC (Z means UTC)
const instant = T.Instant.from("2026-12-08T10:30:00Z");

// Displays the instant in ISO format
document.getElementById("demo5").innerHTML = instant.toString();


// Demo 6: ZonedDateTime
// Gets the current date and time in the Asia/Kolkata time zone
const zoned = T.Now.zonedDateTimeISO("Asia/Kolkata");

// Displays the date, time, UTC offset and time zone
document.getElementById("demo6").innerHTML = zoned.toString();


// Demo 7: Duration
// Creates a duration of 2 hours and 30 minutes
const duration = T.Duration.from({
    hours: 2,
    minutes: 30
});

// Displays the duration in ISO 8601 format (PT2H30M)
document.getElementById("demo7").innerHTML = duration.toString();


// Demo 8: Add Duration
// Adds 5 days to the existing date
const addDate = date.add({ days: 5 });

// Displays the new date (2026-12-13)
document.getElementById("demo8").innerHTML = addDate.toString();


// Demo 9: Subtract Duration
// Subtracts 3 days from the existing date
const subtractDate = date.subtract({ days: 3 });

// Displays the new date (2026-12-05)
document.getElementById("demo9").innerHTML = subtractDate.toString();


// Demo 10: Until
// Creates the first date
const date1 = T.PlainDate.from("2026-12-08");

// Creates the second date
const date2 = T.PlainDate.from("2026-12-15");

// Calculates the duration from date1 until date2
document.getElementById("demo10").innerHTML =
    date1.until(date2).toString();


// Demo 11: Since
// Calculates the duration from date1 since date2
document.getElementById("demo11").innerHTML =
    date2.since(date1).toString();


// Demo 12: Compare Dates
// Compares two dates and returns -1, 0 or 1
const result = T.PlainDate.compare(date1, date2);

// Displays a message based on the comparison result
document.getElementById("demo12").innerHTML =
    result < 0 ? "First date is earlier" :
    result > 0 ? "First date is later" :
    "Both dates are equal";


// Demo 13: PlainYearMonth
// Creates an object containing only year and month
const yearMonth = T.PlainYearMonth.from("2026-12");

// Displays the year and month
document.getElementById("demo13").innerHTML = yearMonth.toString();


// Demo 14: PlainMonthDay
// Creates an object containing month and day (December 25)
const monthDay = T.PlainMonthDay.from("12-25");

// Displays the month and day
document.getElementById("demo14").innerHTML = monthDay.toString();

//Function 
function multiply(a, b) {
    return a * b;
}
document.getElementById("demo15").innerHTML = multiply(4, 4);
// declare function
const add = function(a, b) {
    return a + b;
}
document.getElementById("demo16").innerHTML = add(4, 4);
//arrow function
const sub = (a, b) => a - b;
document.getElementById("demo17").innerHTML = sub(4, 3);

const myFunctionn = new Function("a", "b", "return a * b ");
document.getElementById("demo18").innerHTML = myFunctionn(2, 2);


function calculatee(a, b, callback) {
    return callback(a + b);
}

function displayy(resultt) {
    return resultt;
}
document.getElementById("demo19").innerHTML = calculatee(7, 5, displayy);

setTimeout(function() {
    document.getElementById("demo20").innerHTML = "Hello after 2 secs";
}, 2000);
const numbers = [10, 20, 30, 40, 50];
let resulttt = "";
numbers.forEach(function(value) {
    resulttt = resulttt + value + " ";
});
document.getElementById("demo21").innerHTML = resulttt;