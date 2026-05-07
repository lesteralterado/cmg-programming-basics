// =============================
// 1. VARIABLES & DATA TYPES
// =============================

let studentName = "Alex"; // String
let studentAge = 16; // integer
let isStudent = true; // boolean
let futureJob; 
let emptyValue = null;

console.log("---- DATA TYPES ----");
console.log(studentName);
console.log(studentAge);
console.log(isStudent);
console.log(futureJob);
console.log(emptyValue);


// =============================
// 2. OPERATORS
// =============================

console.log("---- OPERATORS ----");

let a = 10;
let b = 5;

console.log(a + b);  // Addition
console.log(a - b);  // Subtraction
console.log(a * b);  // Multiplication
console.log(a / b);  // Division
console.log(a > b);  // Comparison


// =============================
// 3. IF / ELSE (Decision Making)
// =============================

console.log("---- IF ELSE ----");

if (studentAge >= 18) {
  console.log("You are an adult");
} else {
  console.log("You are still a teenager");
}


// =============================
// 4. FUNCTIONS
// =============================

console.log("---- FUNCTIONS ----");

function greet(name) {
  console.log("Hello " + name + "!");
}

greet(studentName);


// Function that returns a value
function addNumbers(num1, num2) {
  return num1 + num2;
}

let result = addNumbers(3, 7);
console.log("Result is:", result);


// =============================
// 5. LOOPS
// =============================

console.log("---- FOR LOOP ----");

for (let i = 1; i <= 5; i++) {
  console.log("Counting:", i);
}


// =============================
// 6. ARRAYS (Lists)
// =============================

console.log("---- ARRAYS ----");

let fruits = ["Apple", "Banana", "Orange"];

console.log("First fruit:", fruits[0]);

// Loop through array
for (let i = 0; i < fruits.length; i++) {
  console.log("Fruit:", fruits[i]);
}


// =============================
// 7. OBJECTS (Real World Things)
// =============================

console.log("---- OBJECTS ----");

let student = {
  name: "Alex",
  age: 16,
  grade: "10th Grade",
  isSmart: true
};

console.log(student.name);
console.log(student.age);

// Object inside a function
function checkStudent(person) {
  if (person.age >= 18) {
    console.log(person.name + " is an adult");
  } else {
    console.log(person.name + " is not an adult");
  }
}

checkStudent(student);