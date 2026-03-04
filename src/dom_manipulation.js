// ============================================
// What is the DOM? DOM Manipulation using JavaScript
// ============================================
//
// WHAT IS THE DOM?
// ---------------
// The DOM (Document Object Model) is a tree-like representation of your HTML
// page. The browser builds this tree when it loads the page. Each HTML tag
// (element), attribute, and text node becomes an object in the tree. JavaScript
// can read and change these objects, which updates what the user sees.
//
// Example structure:
//   document (root)
//     └── <html>
//           └── <body>
//                 └── <div class="card">
//                       ├── <h1>...</h1>
//                       └── <p id="message">...</p>
//
// "DOM manipulation" means using JavaScript to:
// - Select elements (nodes) in the tree
// - Read or change their content, attributes, or styles
// - Add new elements or remove existing ones
// - React to user events (clicks, input, etc.)
//

// --------------------------------------------------------------------
// 1. Selecting elements
// --------------------------------------------------------------------
// You need a reference to an element before you can change it.
//
// document.getElementById(id)           -> single element by id (or null)
// document.querySelector(cssSelector)  -> first match (e.g. ".card", "#message")
// document.querySelectorAll(cssSelector)-> list of all matches (NodeList)
// document.getElementsByClassName(name) -> live HTMLCollection by class
// document.getElementsByTagName(tag)    -> live HTMLCollection by tag (e.g. "p")
//
function demoSelectingElements() {
  console.log(">>> Selecting elements");

  const byId = document.getElementById("dom-title");
  console.log("  getElementById('dom-title') =", byId);
  console.log("  byId.textContent =", byId ? byId.textContent : "N/A");

  const byQuery = document.querySelector("#dom-demo p");
  console.log("  querySelector('#dom-demo p') =", byQuery);

  const allParagraphs = document.querySelectorAll("#dom-demo p");
  console.log("  querySelectorAll('#dom-demo p') length =", allParagraphs.length);
}

// --------------------------------------------------------------------
// 2. Reading and changing text content
// --------------------------------------------------------------------
// element.textContent -> plain text (no HTML). Safe from XSS.
// element.innerHTML   -> HTML string. Can include tags. Use carefully (XSS risk).
//
function demoTextContent() {
  console.log(">>> Reading and changing text");

  const el = document.getElementById("dom-text");
  if (!el) return;

  console.log("  Before: dom-text =", el.textContent);

  el.textContent = "Text was updated by JavaScript (textContent).";
  console.log("  After textContent: ", el.textContent);

  // innerHTML example (we use a safe string here for demo)
  el.innerHTML = "You can use <strong>innerHTML</strong> for <em>tags</em>.";
  console.log("  After innerHTML: ", el.innerHTML);
}

// --------------------------------------------------------------------
// 3. Reading and changing attributes
// --------------------------------------------------------------------
// element.getAttribute(name)   -> value of the attribute or null
// element.setAttribute(name, value)
// element.removeAttribute(name)
// For standard attributes you can also use: element.id, element.className,
// element.href, element.src, etc. For custom data-* use element.dataset.
//
function demoAttributes() {
  console.log(">>> Attributes");

  const el = document.getElementById("dom-attr-demo");
  if (!el) return;

  const info = el.getAttribute("data-info");
  console.log("  getAttribute('data-info') =", info);

  el.setAttribute("data-info", "updated-by-js");
  console.log("  After setAttribute: data-info =", el.getAttribute("data-info"));

  // data-* attributes are also on element.dataset (camelCase)
  console.log("  el.dataset.info =", el.dataset.info);
}

// --------------------------------------------------------------------
// 4. Changing styles (inline)
// --------------------------------------------------------------------
// element.style.propertyName = value
// Use camelCase in JS: style.backgroundColor, style.fontSize (not font-size).
//
function demoStyles() {
  console.log(">>> Inline styles");

  const el = document.getElementById("dom-title");
  if (!el) return;

  el.style.color = "#1d976c";
  el.style.fontSize = "1.1rem";
  console.log("  Set color and fontSize on dom-title");
}

// --------------------------------------------------------------------
// 5. Working with CSS classes (classList)
// --------------------------------------------------------------------
// element.classList.add("class-name")
// element.classList.remove("class-name")
// element.classList.toggle("class-name")   -> add if missing, remove if present
// element.classList.contains("class-name") -> true/false
//
function demoClassList() {
  console.log(">>> classList");

  const el = document.getElementById("dom-text");
  if (!el) return;

  el.classList.add("highlight");
  console.log("  Added class 'highlight', contains =", el.classList.contains("highlight"));

  setTimeout(() => {
    el.classList.remove("highlight");
    console.log("  Removed 'highlight' after a short delay");
  }, 1500);

  // Toggle: add if not present, remove if present
  const title = document.getElementById("dom-title");
  if (title) title.classList.toggle("highlight");
}

// --------------------------------------------------------------------
// 6. Creating new elements and appending
// --------------------------------------------------------------------
// document.createElement(tagName) -> new element (not yet in the page)
// parent.appendChild(child)      -> add child at end of parent
// parent.insertBefore(newNode, refNode) -> insert before refNode
// parent.removeChild(child)      -> remove child (returns the removed node)
// element.remove()               -> remove element from DOM (modern)
//
function demoCreateAndAppend() {
  console.log(">>> Create and append elements");

  const container = document.getElementById("dom-list-container");
  if (!container) return;

  container.innerHTML = ""; // clear previous run

  const item1 = document.createElement("div");
  item1.className = "box";
  item1.textContent = "Item 1 (created with createElement)";
  container.appendChild(item1);

  const item2 = document.createElement("div");
  item2.className = "box";
  item2.textContent = "Item 2";
  container.appendChild(item2);

  console.log("  Appended 2 divs to dom-list-container");
}

// --------------------------------------------------------------------
// 7. Removing elements
// --------------------------------------------------------------------
function demoRemoveElement() {
  console.log(">>> Remove element");

  const container = document.getElementById("dom-list-container");
  if (!container || container.children.length === 0) return;

  const first = container.querySelector(".box");
  if (first) {
    first.remove(); // or container.removeChild(first)
    console.log("  Removed first .box");
  }
}

// --------------------------------------------------------------------
// 8. Traversal (parent, children, siblings)
// --------------------------------------------------------------------
// element.parentElement / element.parentNode
// element.children (HTMLCollection) / element.childNodes (NodeList, includes text nodes)
// element.nextElementSibling / element.previousElementSibling
// element.firstElementChild / element.lastElementChild
//
function demoTraversal() {
  console.log(">>> Traversal");

  const domText = document.getElementById("dom-text");
  if (!domText) return;

  const parent = domText.parentElement;
  console.log("  dom-text parent =", parent ? parent.id : "N/A");

  const domDemo = document.getElementById("dom-demo");
  if (domDemo) {
    console.log("  dom-demo children count =", domDemo.children.length);
    console.log("  dom-demo firstElementChild =", domDemo.firstElementChild ? domDemo.firstElementChild.tagName : "N/A");
  }
}

// --------------------------------------------------------------------
// Run demos (after a short delay so DOM is ready and you see changes)
// --------------------------------------------------------------------
console.log("=== DOM and DOM Manipulation demo ===");

function runDomDemos() {
  demoSelectingElements();
  demoTextContent();
  demoAttributes();
  demoStyles();
  demoClassList();
  demoCreateAndAppend();
  demoTraversal();
  setTimeout(demoRemoveElement, 800);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", runDomDemos);
} else {
  runDomDemos();
}
