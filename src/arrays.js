// ============================================
// Arrays and array functions (methods)
// ============================================
//
// An array is an ordered list of values. You can store numbers, strings,
// objects, or even other arrays. Indexes start at 0.
//

// --------------------------------------------------------------------
// 1. Creating arrays and basic access
// --------------------------------------------------------------------
function demoArrayBasics() {
  console.log(">>> demoArrayBasics");

  const arr1 = [1, 2, 3, 4, 5];
  const arr2 = new Array(3); // [empty × 3]
  const mixed = ["hello", 42, true, { name: "Rahul" }, [1, 2]];

  console.log("arr1 =", arr1);
  console.log("arr1.length =", arr1.length);
  console.log("arr1[0] =", arr1[0]); // first element
  console.log("arr1[arr1.length - 1] =", arr1[arr1.length - 1]); // last element
  console.log("mixed =", mixed);
}

// --------------------------------------------------------------------
// 2. Add / remove at end: push, pop
// --------------------------------------------------------------------
// push(item)  -> adds to end, returns new length
// pop()       -> removes from end, returns removed item
function demoPushPop() {
  console.log(">>> demoPushPop");

  const arr = [10, 20, 30];
  arr.push(40);
  console.log("after push(40) =", arr); // [10, 20, 30, 40]

  const removed = arr.pop();
  console.log("after pop(), removed =", removed, "arr =", arr); // 40, [10, 20, 30]
}

// --------------------------------------------------------------------
// 3. Add / remove at start: unshift, shift
// --------------------------------------------------------------------
// unshift(item) -> adds to start, returns new length
// shift()       -> removes from start, returns removed item
function demoUnshiftShift() {
  console.log(">>> demoUnshiftShift");

  const arr = [20, 30];
  arr.unshift(10);
  console.log("after unshift(10) =", arr); // [10, 20, 30]

  const removed = arr.shift();
  console.log("after shift(), removed =", removed, "arr =", arr); // 10, [20, 30]
}

// --------------------------------------------------------------------
// 4. slice and splice
// --------------------------------------------------------------------
// slice(start, end) -> returns NEW array from start to end (end not included). Does not change original.
// splice(start, deleteCount, ...items) -> removes/inserts in place, returns removed items.
function demoSliceSplice() {
  console.log(">>> demoSliceSplice");

  const arr = [1, 2, 3, 4, 5];
  const part = arr.slice(1, 4); // [2, 3, 4]
  console.log("slice(1, 4) =", part, "original =", arr);

  const arr2 = [10, 20, 30, 40];
  const removed = arr2.splice(1, 2, "a", "b"); // remove 2 from index 1, add 'a','b'
  console.log("splice(1, 2, 'a', 'b') -> removed =", removed, "arr2 =", arr2);
}

// --------------------------------------------------------------------
// 5. Iteration: forEach
// --------------------------------------------------------------------
// forEach(callback) -> runs callback for each element. No return value used.
function demoForEach() {
  console.log(">>> demoForEach");

  const nums = [1, 2, 3];
  nums.forEach((n, index) => {
    console.log("  index", index, "->", n);
  });
}

// --------------------------------------------------------------------
// 6. Transform: map
// --------------------------------------------------------------------
// map(callback) -> returns a NEW array with each element replaced by callback return value.
function demoMap() {
  console.log(">>> demoMap");

  const nums = [1, 2, 3, 4];
  const doubled = nums.map(n => n * 2);
  console.log("nums =", nums, "-> doubled =", doubled); // [2, 4, 6, 8]
}

// --------------------------------------------------------------------
// 7. Filter: filter
// --------------------------------------------------------------------
// filter(callback) -> returns NEW array with only elements where callback returns true.
function demoFilter() {
  console.log(">>> demoFilter");

  const nums = [1, 2, 3, 4, 5, 6];
  const evens = nums.filter(n => n % 2 === 0);
  console.log("nums =", nums, "-> evens =", evens); // [2, 4, 6]
}

// --------------------------------------------------------------------
// 8. Reduce: reduce
// --------------------------------------------------------------------
// reduce(callback, initialValue) -> single value from left to right.
// callback(accumulator, currentValue, index, array) -> return new accumulator.
function demoReduce() {
  console.log(">>> demoReduce");

  const nums = [1, 2, 3, 4];
  const sum = nums.reduce((acc, n) => acc + n, 0);
  console.log("nums =", nums, "-> sum =", sum); // 10

  const product = nums.reduce((acc, n) => acc * n, 1);
  console.log("product =", product); // 24
}

// --------------------------------------------------------------------
// 9. Find element: find, findIndex
// --------------------------------------------------------------------
// find(callback)   -> first element where callback returns true, or undefined
// findIndex(callback) -> index of that element, or -1
function demoFind() {
  console.log(">>> demoFind");

  const users = [
    { id: 1, name: "Rahul", age: 25 },
    { id: 2, name: "Priya", age: 30 },
    { id: 3, name: "Amit", age: 22 },
  ];

  const found = users.find(u => u.name === "Priya");
  console.log("find(name === 'Priya') =", found);

  const index = users.findIndex(u => u.age > 28);
  console.log("findIndex(age > 28) =", index, "->", users[index]);
}

// --------------------------------------------------------------------
// 10. Check: includes, some, every
// --------------------------------------------------------------------
// includes(value)     -> true if array has that value (uses ===)
// some(callback)      -> true if at least one element passes
// every(callback)      -> true if all elements pass
function demoIncludesSomeEvery() {
  console.log(">>> demoIncludesSomeEvery");

  const arr = [1, 2, 3, 4, 5];
  console.log("includes(3) =", arr.includes(3));   // true
  console.log("includes(10) =", arr.includes(10)); // false

  console.log("some(n > 4) =", arr.some(n => n > 4));   // true
  console.log("every(n > 0) =", arr.every(n => n > 0)); // true
  console.log("every(n > 2) =", arr.every(n => n > 2)); // false
}

// --------------------------------------------------------------------
// 11. indexOf, lastIndexOf
// --------------------------------------------------------------------
// indexOf(value)     -> first index of value, or -1
// lastIndexOf(value) -> last index of value, or -1
function demoIndexOf() {
  console.log(">>> demoIndexOf");

  const arr = [10, 20, 30, 20, 40];
  console.log("indexOf(20) =", arr.indexOf(20));     // 1
  console.log("lastIndexOf(20) =", arr.lastIndexOf(20)); // 3
  console.log("indexOf(99) =", arr.indexOf(99));     // -1
}

// --------------------------------------------------------------------
// 12. sort and reverse
// --------------------------------------------------------------------
// sort()      -> sorts in place (default: string order!). For numbers use compare function.
// reverse()   -> reverses in place.
function demoSortReverse() {
  console.log(">>> demoSortReverse");

  const letters = ["c", "a", "b"];
  letters.sort();
  console.log("sort() letters =", letters); // ['a', 'b', 'c']

  const nums = [40, 10, 30, 20];
  nums.sort((a, b) => a - b); // ascending
  console.log("sort((a,b)=>a-b) =", nums); // [10, 20, 30, 40]

  nums.reverse();
  console.log("reverse() =", nums); // [40, 30, 20, 10]
}

// --------------------------------------------------------------------
// 13. concat, join, flat
// --------------------------------------------------------------------
// concat(...items) -> returns NEW array: original + items (or arrays spread in)
// join(separator)  -> returns string of elements joined by separator
// flat(depth)      -> flattens nested arrays (depth default 1)
function demoConcatJoinFlat() {
  console.log(">>> demoConcatJoinFlat");

  const a = [1, 2];
  const b = [3, 4];
  const combined = a.concat(b);
  console.log("concat =", combined); // [1, 2, 3, 4]

  console.log("join('-') =", combined.join("-")); // "1-2-3-4"

  const nested = [1, [2, 3], [4, [5, 6]]];
  console.log("flat() =", nested.flat());   // [1, 2, 3, 4, [5, 6]]
  console.log("flat(2) =", nested.flat(2)); // [1, 2, 3, 4, 5, 6]
}

// --------------------------------------------------------------------
// 14. flatMap
// --------------------------------------------------------------------
// flatMap(callback) -> like map() then flat(1): each element can become 0 or more items.
function demoFlatMap() {
  console.log(">>> demoFlatMap");

  const sentences = ["Hello World", "JavaScript Arrays"];
  const words = sentences.flatMap(s => s.split(" "));
  console.log("sentences =", sentences, "-> words =", words);
  // ["Hello", "World", "JavaScript", "Arrays"]
}

// --------------------------------------------------------------------
// Run all demos
// --------------------------------------------------------------------
console.log("=== Arrays and array functions demo ===");
demoArrayBasics();
demoPushPop();
demoUnshiftShift();
demoSliceSplice();
demoForEach();
demoMap();
demoFilter();
demoReduce();
demoFind();
demoIncludesSomeEvery();
demoIndexOf();
demoSortReverse();
demoConcatJoinFlat();
demoFlatMap();
