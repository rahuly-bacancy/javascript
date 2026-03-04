// ==========================
// 1. var (function scope) vs let / const (block scope)
// Problem before ES6:
// - `var` is function-scoped, so variables can "leak" out of blocks
//   like for-loops and if-statements, causing accidental reuse.
// Example (pre-ES6 style):
function demoVarScope() {
  for (var i = 0; i < 3; i++) {
    // some logic
  }
  // i is still available here:
  console.log("With var, i after loop =", i); // 3
}

// ES6 solution with `let`:
function demoLetScope() {
  for (let j = 0; j < 3; j++) {
    // some logic
  }
  // j is NOT available here:
  console.log("With let, typeof j after loop =", typeof j); // "undefined"
}

// ==========================
// 2. Verbose function expressions vs arrow functions
// Problem before ES6:
// - Anonymous functions were longer to write and `this` could be confusing.
// Example (pre-ES6 style):
function doubleNumbersOld(nums) {
  return nums.map(function (n) {
    return n * 2;
  });
}

// ES6 solution with arrow functions:
const doubleNumbersNew = nums => nums.map(n => n * 2);

// ==========================
// 3. Constructor functions vs class syntax
// Problem before ES6:
// - Object-oriented code used constructor functions + prototypes,
//   which are less readable for many developers.
// Example (pre-ES6 style):
function PersonOld(name) {
  this.name = name;
}
PersonOld.prototype.greet = function () {
  console.log("Hello, I'm " + this.name);
};

// ES6 solution with `class`:
class PersonNew {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(`Hello, I'm ${this.name}`);
  }
}

// ==========================
// 4. Callback hell vs Promises
// Problem before ES6:
// - Nested callbacks made async logic hard to read ("callback hell").
// Example (pre-ES6 style):
function asyncStep1(callback) {
  setTimeout(() => callback("step1 result"), 200);
}
function asyncStep2(input, callback) {
  setTimeout(() => callback(input + " -> step2"), 200);
}
function asyncStep3(input, callback) {
  setTimeout(() => callback(input + " -> step3"), 200);
}

function doWithCallbacks() {
  asyncStep1(function (r1) {
    asyncStep2(r1, function (r2) {
      asyncStep3(r2, function (r3) {
        console.log("Callback style:", r3);
      });
    });
  });
}

// ES6-style solution with Promises:
const step1 = () =>
  new Promise(resolve => {
    setTimeout(() => resolve("step1 result"), 200);
  });

const step2 = input =>
  new Promise(resolve => {
    setTimeout(() => resolve(input + " -> step2"), 200);
  });

const step3 = input =>
  new Promise(resolve => {
    setTimeout(() => resolve(input + " -> step3"), 200);
  });

function doWithPromises() {
  step1()
    .then(step2)
    .then(step3)
    .then(result => {
      console.log("Promise style:", result);
    });
}

// ==========================
// 5. String concatenation vs template literals
// Problem before ES6:
// - Building strings with `+` was noisy and error-prone.
// Example (pre-ES6 style):
function buildMessageOld(name, count) {
  return "Hello, " + name + ". You have " + count + " new messages.";
}

// ES6 solution with template literals:
function buildMessageNew(name, count) {
  return `Hello, ${name}. You have ${count} new messages.`;
}

// ==========================
// Simple usage so you can see output in the browser console.
// Open devtools (F12) and check the Console tab after loading index.html.

console.log("=== ES5 problems vs ES6 solutions demo ===");
demoVarScope();
demoLetScope();

console.log(doubleNumbersOld([1, 2, 3]), "<- doubleNumbersOld");
console.log(doubleNumbersNew([1, 2, 3]), "<- doubleNumbersNew");

const oldPerson = new PersonOld("Rahul (old way)");
const newPerson = new PersonNew("Rahul (new way)");
oldPerson.greet();
newPerson.greet();

console.log(buildMessageOld("Rahul", 5), "<- old style string");
console.log(buildMessageNew("Rahul", 5), "<- new style string");
