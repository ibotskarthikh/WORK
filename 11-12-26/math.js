// Named Export
export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

// Default Export
export default function message() {
  return "Hello";
}

export const PI = 3.14159;
export let name = "Karthik";
export const person = {
  name: "Karthik",
  age: 21,
};

export const numbers = [10, 20, 30];

const value = 100;

export { value as amount };
