// WEB WORKER
let count = 0;

function calculate() {
    count++;

    postMessage(count); // Send data to main JavaScript thread
    setTimeout(calculate, 1000);
}

calculate();