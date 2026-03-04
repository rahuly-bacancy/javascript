// ============================================
// var, let and const - detailed explanation
// ============================================
//
// In JavaScript, `var`, `let` and `const` are three ways to declare variables.
// They mainly differ in:
// 1) Scope       -> where they are visible
// 2) Re-declare  -> can we declare them again with the same name?
// 3) Re-assign   -> can we change the value later?
//
// --------------------------------------------------------------------
// 1. var
// --------------------------------------------------------------------
// - Function-scoped (or global if declared outside any function)
// - Can be re-declared and re-assigned
// - Not block-scoped, so it ignores `{}` blocks

function demoVar() {
  console.log(">>> demoVar");

  var x = 10;
  console.log("After assignment, x =", x); // 10

  if (true) {
    var x = 20; // same function-scoped variable
    console.log("Inside if-block, x =", x); // 20
  }

  console.log("After if-block, x =", x); // 20 (block did not create a new scope)
}

// --------------------------------------------------------------------
// 2. let
// --------------------------------------------------------------------
// - Block-scoped ({}), including if/for/while blocks
// - Cannot be re-declared in the same scope, but can be re-assigned

function demoLet() {
  console.log(">>> demoLet");

  let y = 10;
  console.log("After declaration, y =", y); // 10

  if (true) {
    let y = 20; // NEW variable, only inside this block
    console.log("Inside if-block, y =", y); // 20
  }

  console.log("After if-block, y =", y); // 10 (outer y is unchanged)
}

// --------------------------------------------------------------------
// 3. const
// --------------------------------------------------------------------
// - Block-scoped like `let`
// - Cannot be re-declared in the same scope
// - Cannot be re-assigned (must be given a value at declaration)
// - Good for values that should not change (configuration, fixed references)
//
function demoConst() {
  console.log(">>> demoConst");

  const PI = 3.14159;
  console.log("PI =", PI);

  // Re-assignment is NOT allowed:
  // PI = 4; // TypeError in strict mode

  // For objects/arrays: the reference cannot change, but contents can.
  const user = { name: "Rahul", age: 25 };
  user.age = 26; // allowed - we are modifying the object, not the binding
  console.log("user after age update:", user);

  // Not allowed: changing the whole reference
  // user = { name: "Someone else" }; // TypeError
}

// --------------------------------------------------------------------
// 4. Summary
// --------------------------------------------------------------------
// var   -> function-scoped, can re-declare and re-assign
// let   -> block-scoped, cannot re-declare in same scope, can re-assign
// const -> block-scoped, cannot re-declare in same scope, cannot re-assign

// --------------------------------------------------------------------
// Call our demo functions so you can see behavior in the console.
// Open devtools (F12) and look at the Console when loading index.html.
//
console.log("=== var / let / const explanation ===");
demoVar();
demoLet();
demoConst();

