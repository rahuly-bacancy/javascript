// ============================================
// Conditionals and ternary operators
// ============================================
//
// Conditionals let you run different code based on whether a condition
// is true or false. The ternary operator is a short way to pick one of
// two values (or expressions) based on a condition.
//

// --------------------------------------------------------------------
// 1. if statement
// --------------------------------------------------------------------
// Run code only when the condition is true.
function demoIf() {
  console.log(">>> demoIf");

  const age = 18;
  if (age >= 18) {
    console.log("  You are an adult.");
  }

  const score = 50;
  if (score >= 60) {
    console.log("  Pass");
  }
  if (score < 60) {
    console.log("  Fail");
  }
}

// --------------------------------------------------------------------
// 2. if ... else
// --------------------------------------------------------------------
// Run one block when true, another when false.
function demoIfElse() {
  console.log(">>> demoIfElse");

  const isRaining = true;
  if (isRaining) {
    console.log("  Take an umbrella.");
  } else {
    console.log("  No umbrella needed.");
  }

  const num = 7;
  if (num % 2 === 0) {
    console.log("  " + num + " is even.");
  } else {
    console.log("  " + num + " is odd.");
  }
}

// --------------------------------------------------------------------
// 3. if ... else if ... else
// --------------------------------------------------------------------
// Check multiple conditions in order. First match wins.
function demoIfElseIf() {
  console.log(">>> demoIfElseIf");

  const grade = 75;
  if (grade >= 90) {
    console.log("  Grade: A");
  } else if (grade >= 80) {
    console.log("  Grade: B");
  } else if (grade >= 70) {
    console.log("  Grade: C");
  } else if (grade >= 60) {
    console.log("  Grade: D");
  } else {
    console.log("  Grade: F");
  }

  const temp = 25;
  if (temp > 30) {
    console.log("  Hot");
  } else if (temp > 20) {
    console.log("  Warm");
  } else if (temp > 10) {
    console.log("  Cool");
  } else {
    console.log("  Cold");
  }
}

// --------------------------------------------------------------------
// 4. switch statement
// --------------------------------------------------------------------
// Compare one value against many options. Use break to stop falling through.
function demoSwitch() {
  console.log(">>> demoSwitch");

  const day = "wednesday";
  const dayLower = day.toLowerCase();

  switch (dayLower) {
    case "monday":
      console.log("  Start of week");
      break;
    case "wednesday":
      console.log("  Mid week");
      break;
    case "friday":
      console.log("  Almost weekend");
      break;
    case "saturday":
    case "sunday":
      console.log("  Weekend");
      break;
    default:
      console.log("  Some other day");
  }
}

// --------------------------------------------------------------------
// 5. Ternary operator
// --------------------------------------------------------------------
// Syntax: condition ? valueIfTrue : valueIfFalse
// Use when you need to choose between two values (or expressions).
function demoTernary() {
  console.log(">>> demoTernary");

  const age = 20;
  const status = age >= 18 ? "adult" : "minor";
  console.log("  status =", status); // "adult"

  const score = 55;
  const result = score >= 60 ? "Pass" : "Fail";
  console.log("  result =", result); // "Fail"

  const isMember = true;
  const price = isMember ? 10 : 15;
  console.log("  price =", price); // 10

  // Ternary with expressions (not just values)
  const a = 5;
  const b = 10;
  const max = a > b ? a : b;
  console.log("  max of " + a + "," + b + " =", max);
}

// --------------------------------------------------------------------
// 8. Truthy and falsy (used in conditions)
// --------------------------------------------------------------------
// In conditions, values are treated as true (truthy) or false (falsy).
// Falsy: false, 0, "", null, undefined, NaN
// Everything else is truthy.
function demoTruthyFalsy() {
  console.log(">>> demoTruthyFalsy");

  const name = "";
  if (name) {
    console.log("  Hello, " + name);
  } else {
    console.log("  No name provided (empty string is falsy)");
  }

  const count = 0;
  const message = count ? "Has items" : "No items";
  console.log("  count = 0 ->", message); // "No items"

  const value = "hello";
  const display = value ? value : "default";
  console.log("  display =", display); // "hello"
}

// --------------------------------------------------------------------
// Run all demos
// --------------------------------------------------------------------
console.log("=== Conditionals and ternary operators demo ===");
demoIf();
demoIfElse();
demoIfElseIf();
demoSwitch();
demoTernary();
demoTruthyFalsy();
