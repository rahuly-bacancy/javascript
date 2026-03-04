// ============================================
// 1. Regular expressions (RegExp)
// ============================================
//
// A regular expression is a pattern you use to search / test / match strings.
// Basic syntax: /pattern/flags
//
// Example: check if a string contains only digits.
//
function demoRegexDigits() {
  console.log(">>> demoRegexDigits");

  const onlyDigits = /^\d+$/; // ^ start, \d digit, + one or more, $ end

  console.log("123 ->", onlyDigits.test("123")); // true
  console.log("12a3 ->", onlyDigits.test("12a3")); // false
}

// Another example: simple email-like pattern (not perfect, just for demo).
function demoRegexEmail() {
  console.log(">>> demoRegexEmail");

  const simpleEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  console.log("test@example.com ->", simpleEmail.test("test@example.com")); // true
  console.log("bad-email@@example ->", simpleEmail.test("bad-email@@example")); // false
}

// ============================================
// 2. Strings and common string methods
// ============================================
//
// Strings are text values like "hello" or 'world'.
// Some useful methods: length, toUpperCase, slice, includes, split, join.
//
function demoStrings() {
  console.log(">>> demoStrings");

  const text = "Hello JavaScript";
  console.log("text =", text);
  console.log("length =", text.length); // number of characters
  console.log("toUpperCase() =", text.toUpperCase());
  console.log("slice(0, 5) =", text.slice(0, 5)); // "Hello"
  console.log("includes('Script') =", text.includes("Script")); // true

  const csv = "apple,banana,orange";
  const parts = csv.split(","); // ["apple", "banana", "orange"]
  console.log("split(',') =", parts);
  console.log("join(' | ') =", parts.join(" | ")); // "apple | banana | orange"
}

// ============================================
// 3. Normal functions
// ============================================
//
// A "normal" function can be written as a function declaration or expression.
//
// Function declaration:
function add(a, b) {
  return a + b;
}

// Function expression (assigned to a variable):
const multiply = function (a, b) {
  return a * b;
};

function demoNormalFunctions() {
  console.log(">>> demoNormalFunctions");
  console.log("add(2, 3) =", add(2, 3));
  console.log("multiply(4, 5) =", multiply(4, 5));
}

// ============================================
// 4. Arrow functions and how they differ
// ============================================
//
// Arrow functions are a shorter syntax for functions.
//
// Basic syntax:
// - single expression: const fn = (x) => x * 2;
// - multiple lines:    const fn = (x) => { ...; return ...; };
//
const addArrow = (a, b) => a + b;

const multiplyArrow = (a, b) => {
  const result = a * b;
  return result;
};

function demoArrowBasics() {
  console.log(">>> demoArrowBasics");
  console.log("addArrow(2, 3) =", addArrow(2, 3));
  console.log("multiplyArrow(4, 5) =", multiplyArrow(4, 5));
}

// Key differences: `this` in normal function vs arrow function
//
// - Normal function: `this` is dynamic (depends on how the function is called).
// - Arrow function:  `this` is taken from the surrounding (outer) scope.
//
const thisDemo = {
  value: 42,

  // Normal method
  showValueNormal: function () {
    console.log(">>> showValueNormal");
    console.log("this.value =", this.value); // 42 (expected)
  },

  // Using an arrow function as a method
  showValueArrow: () => {
    console.log(">>> showValueArrow");
    // Here, `this` does NOT refer to `thisDemo` object.
    // It comes from the outer (global) scope, so this.value is usually undefined.
    console.log("this.value (arrow method) =", this.value);
  },

  // Arrow function INSIDE a method is useful because it keeps `this`
  // from the method (the object).
  showValueWithInnerArrow: function () {
    console.log(">>> showValueWithInnerArrow");
    setTimeout(() => {
      // Here, `this` is still the object, thanks to arrow function.
      console.log("inside setTimeout, this.value =", this.value);
    }, 0);
  },
};

function demoArrowThis() {
  console.log(">>> demoArrowThis");
  thisDemo.showValueNormal();
  thisDemo.showValueArrow();
  thisDemo.showValueWithInnerArrow();
}

// ============================================
// Run all demos so you can see output in Console.
// ============================================
console.log("=== Regex, strings and functions demo ===");
demoRegexDigits();
demoRegexEmail();
demoStrings();
demoNormalFunctions();
demoArrowBasics();
demoArrowThis();

