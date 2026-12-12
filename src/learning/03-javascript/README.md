# JavaScript Fundamentals

## Overview

JavaScript is a programming language used to add behavior and interactivity to websites. It allows applications to work with data, respond to user actions, make decisions, repeat tasks, communicate with APIs, and update what users see on a page.

While HTML defines the structure and meaning of content and CSS controls its presentation, JavaScript adds logic and behavior. In Peak & Pixel, JavaScript and React will help manage adventure data, respond to interactions, and display information from a backend.

This reference covers the JavaScript concepts from Lessons 12–22, followed by Lesson 23's introduction to React state and effects.

JavaScript can control:

- Variables and data.
- Decisions and conditional behavior.
- Reusable functions.
- Arrays and objects.
- Data transformation and iteration.
- Code organization through modules.
- Asynchronous operations and API requests.
- Interactive user interfaces through React.

---

## 1. JavaScript Fundamentals: Variables and Values

JavaScript stores and works with information using values and variables.

### Variables

Use `const` and `let` to declare variables.

```javascript
const siteName = 'Peak & Pixel';
let completedAdventures = 0;

completedAdventures = completedAdventures + 1;
```

- `const` declares a variable that cannot be reassigned.
- `let` declares a variable that can be reassigned.
- `var` is an older declaration style. Prefer `const` and `let` in modern JavaScript.

**Important:** `const` does not make an array or object immutable. It prevents reassignment of the variable, but the contents of an array or object can still be changed.

### Data types

JavaScript values have different types.

| Type      | Example                     | Purpose                                         |
| --------- | --------------------------- | ----------------------------------------------- |
| String    | `'Mountain Hike'`           | Text                                            |
| Number    | `12`                        | Numeric values, including integers and decimals |
| Boolean   | `true`                      | A true or false value                           |
| Undefined | `undefined`                 | A value that has not been assigned              |
| Null      | `null`                      | An intentional absence of a value               |
| Object    | `{ name: 'Mountain Hike' }` | A collection of related properties              |
| Array     | `['Hike', 'Run']`           | An ordered collection of values                 |

Arrays are a type of object in JavaScript, but they are commonly used as ordered lists.

---

## 2. Operators and Conditionals

Operators allow JavaScript to calculate values, compare information, and combine conditions.

### Common operators

| Operator    | Example                        | Purpose                                    |
| ----------- | ------------------------------ | ------------------------------------------ |
| `+`         | `distance + 2`                 | Addition                                   |
| `-`         | `distance - 2`                 | Subtraction                                |
| `*`         | `distance * 2`                 | Multiplication                             |
| `/`         | `distance / 2`                 | Division                                   |
| `===`       | `distance === 12`              | Strict equality                            |
| `!==`       | `distance !== 12`              | Strict inequality                          |
| `>` / `<`   | `distance > 10`                | Greater than / less than                   |
| `>=` / `<=` | `distance >= 10`               | Greater than or equal / less than or equal |
| `&&`        | `isOpen && isFavorite`         | Both conditions must be true               |
| `\|\|`      | `hasPhoto \|\| hasDescription` | At least one condition must be true        |
| `!`         | `!isComplete`                  | Reverses a boolean value                   |

### Strict equality

Use `===` and `!==` rather than loose equality in most application code.

```javascript
console.log(5 === '5'); // false
```

The values look similar, but one is a number and the other is a string. Strict equality checks both value and type.

### Conditional statements

Use `if`, `else if`, and `else` to run different code depending on a condition.

```javascript
const distance = 12;
const targetDistance = 10;

if (distance >= targetDistance) {
  console.log('Distance goal reached.');
} else {
  console.log('Keep exploring.');
}
```

Use conditionals when an application needs to make a decision, such as displaying a message when an adventure meets a distance goal.

---

## 3. Functions

Functions are reusable blocks of code that perform a task. They help avoid repetition and make programs easier to understand and maintain.

### Function declarations

```javascript
function formatDistance(distance) {
  return `${distance} km`;
}

const formattedDistance = formatDistance(12);
```

- A **parameter** is a named input in the function definition (`distance`).
- An **argument** is the value passed when calling the function (`12`).
- `return` sends a value back to the code that called the function.

### Return vs. console.log

`return` and `console.log()` do different things.

- `return` gives a value back so the rest of the program can use it.
- `console.log()` writes information to the developer console. It does not return that information from the function.

```javascript
function calculateTotal(first, second) {
  return first + second;
}

const total = calculateTotal(5, 7); // 12
```

### Arrow functions

Arrow functions provide another way to write functions.

```javascript
const calculateTotal = (first, second) => {
  return first + second;
};
```

When an arrow function has one expression, it can use an implicit return:

```javascript
const getAdventureLabel = (name) => `Adventure: ${name}`;
```

Use a function declaration or an arrow function based on the situation and the conventions of the codebase.

---

## 4. Arrays and Objects

Arrays and objects are two important ways to organize related data.

### Arrays

An array stores an ordered collection of values.

```javascript
const adventureNames = ['Mountain Hike', 'Coastal Walk', 'Forest Trail'];

console.log(adventureNames[0]); // 'Mountain Hike'
console.log(adventureNames.length); // 3
```

- Array indexes start at `0`.
- `.length` returns the number of items.
- `.push()` adds an item to the end of an array.
- `.pop()` removes the last item from an array.

### Objects

An object stores related information as key-value pairs, also called properties.

```javascript
const adventure = {
  id: 1,
  name: 'Mountain Hike',
  distance: 12,
};

console.log(adventure.name);
console.log(adventure['distance']);
```

Properties can be added, updated, or deleted:

```javascript
adventure.isFavorite = true;
adventure.distance = 13;
delete adventure.isFavorite;
```

Use dot notation when the property name is known. Use bracket notation when the property name is stored in a variable or needs to be evaluated dynamically.

### Arrays of objects

Applications commonly store lists of records as arrays of objects.

```javascript
const adventures = [
  { id: 1, name: 'Mountain Hike', type: 'hiking', distance: 12 },
  { id: 2, name: 'Coastal Walk', type: 'walking', distance: 5 },
  { id: 3, name: 'Forest Trail', type: 'running', distance: 8 },
];
```

Keeping objects in a consistent shape makes data easier to work with. A unique `id` is useful for identifying individual records.

---

## 5. Array Methods

Array methods provide common ways to transform, search, filter, and calculate information from arrays.

| Method      | Purpose                                             | Result                   |
| ----------- | --------------------------------------------------- | ------------------------ |
| `.map()`    | Transforms every item                               | A new array              |
| `.filter()` | Keeps items that pass a condition                   | A new array              |
| `.find()`   | Finds the first item that passes a condition        | An item or `undefined`   |
| `.some()`   | Checks whether at least one item passes a condition | A boolean                |
| `.reduce()` | Combines items into one accumulated result          | A value of your choosing |

### map()

Use `map()` when you want to create a new array from an existing array.

```javascript
const adventureNames = adventures.map((adventure) => {
  return adventure.name;
});
```

### filter()

Use `filter()` to create a new array containing only items that meet a condition.

```javascript
const runningAdventures = adventures.filter((adventure) => {
  return adventure.type === 'running';
});
```

### find()

Use `find()` when you need the first matching item.

```javascript
const selectedAdventure = adventures.find((adventure) => {
  return adventure.id === 3;
});
```

### some()

Use `some()` to check whether at least one item meets a condition.

```javascript
const hasLongAdventure = adventures.some((adventure) => {
  return adventure.distance > 10;
});
```

### reduce()

Use `reduce()` when you want to combine an array into one value, such as a total.

```javascript
const totalDistance = adventures.reduce((total, adventure) => {
  return total + adventure.distance;
}, 0);
```

The initial value `0` is the starting value of the accumulator (`total`).

**Choosing a method:** Use `map()` to transform, `filter()` to select several items, `find()` to get the first match, `some()` to check for at least one match, and `reduce()` to build a single result.

---

## 6. Loops and Iteration

Loops repeat code, which is useful when working with arrays or repeating a task until a condition is met.

### for loop

A `for` loop gives you control over the starting point, stopping condition, and update step.

```javascript
for (let index = 0; index < adventures.length; index += 1) {
  console.log(adventures[index].name);
}
```

### for...of loop

A `for...of` loop visits each value in an iterable, such as an array.

```javascript
for (const adventure of adventures) {
  console.log(adventure.name);
}
```

### forEach()

`.forEach()` calls a function once for each array item.

```javascript
adventures.forEach((adventure) => {
  console.log(adventure.name);
});
```

Unlike `map()`, `forEach()` is not intended to create and return a new array.

### while loop

A `while` loop repeats as long as its condition is true.

```javascript
let countdown = 5;

while (countdown >= 0) {
  console.log(countdown);
  countdown -= 1;
}
```

Make sure the condition can eventually become false. Otherwise, the loop may run indefinitely.

### Choosing an iteration method

- Use `for...of` when you want to visit each value in an iterable.
- Use `.forEach()` when you want to perform an action for each array item.
- Use `.map()` when you need a new array of transformed values.
- Use a traditional `for` loop when you need index-level control.
- Use `while` when repetition depends on a condition rather than a known number of iterations.

---

## 7. Scope

Scope determines where variables can be accessed in a program.

### Common types of scope

| Scope                  | Description                                                                           |
| ---------------------- | ------------------------------------------------------------------------------------- |
| Global or module scope | Accessible throughout the relevant script or module, subject to module boundaries     |
| Function scope         | Accessible within the function where it is declared                                   |
| Block scope            | Accessible within the block marked by `{}` where it is declared with `let` or `const` |

### Block scope example

```javascript
if (true) {
  const currentSeason = 'Spring';
  console.log(currentSeason);
}

// currentSeason cannot be accessed here.
```

`let` and `const` are block-scoped. `var` is function-scoped, which is one reason modern code generally prefers `let` and `const`.

### Scope chain and shadowing

A function can access variables from its containing scopes. This is known as the scope chain.

A variable declared inside a narrower scope can have the same name as a variable in an outer scope. This is called **shadowing**. The inner variable takes precedence within its own scope.

Understanding scope helps prevent accidental variable conflicts and makes it clearer where data can be used.

---

## 8. Destructuring, Spread, and Rest

These language features make it easier to work with arrays and objects, especially when passing data around or creating updated copies.

### Object destructuring

Destructuring extracts properties from an object into variables.

```javascript
const adventure = {
  id: 1,
  name: 'Mountain Hike',
  distance: 12,
};

const { name, distance } = adventure;
```

You can rename a variable while destructuring:

```javascript
const { name: adventureName } = adventure;
```

You can also provide a default value for a property that is missing or `undefined`:

```javascript
const { type = 'general' } = adventure;
```

### Array destructuring

Array destructuring assigns values based on their position.

```javascript
const coordinates = [34.1, -117.2, 850];
const [latitude, longitude, elevation] = coordinates;
```

You can skip an item by leaving its position empty:

```javascript
const [firstCoordinate, , thirdCoordinate] = coordinates;
```

### Spread syntax

Spread syntax (`...`) expands the items of an array or the properties of an object.

```javascript
const originalRoutes = ['Ridge Loop', 'Lake Trail'];
const updatedRoutes = [...originalRoutes, 'Pine Forest'];
```

It can also be used to create an updated object:

```javascript
const updatedAdventure = {
  ...adventure,
  distance: 13,
};
```

When properties are repeated, the later value wins. In the example above, `distance: 13` replaces the earlier distance.

### Rest syntax

Rest syntax collects remaining properties or items into a new array or object.

```javascript
const photograph = {
  id: 21,
  title: 'Morning Light',
  location: 'Alpine Lake',
};

const { id, ...photoDetails } = photograph;
```

Here, `id` is extracted and the remaining properties are collected into `photoDetails`.

### Shallow copies

Spread syntax creates a **shallow copy**. The top-level array or object is new, but nested objects and arrays are still shared references unless you copy them separately.

This distinction matters when updating nested application data.

---

## 9. JavaScript Modules

Modules allow code to be split into separate files and shared through exports and imports. This keeps an application organized and helps separate responsibilities.

### Named exports

A file can export multiple named values.

```javascript
// adventures.js
export const adventures = [
  { id: 1, name: 'Mountain Hike', distance: 12 },
  { id: 2, name: 'Coastal Walk', distance: 5 },
];

export const calculateTotalDistance = (adventures) => {
  return adventures.reduce((total, adventure) => {
    return total + adventure.distance;
  }, 0);
};
```

Import named exports using the same names inside curly braces:

```javascript
import { adventures, calculateTotalDistance } from './adventures';
```

You can rename a named import with `as`:

```javascript
import { adventures as adventureRecords } from './adventures';
```

### Default exports

A module can have one default export.

```javascript
// formatDistance.js
export default function formatDistance(distance) {
  return `${distance} km`;
}
```

A default import does not use curly braces, and the local import name can be chosen by the importing file:

```javascript
import formatDistance from './formatDistance';
```

### Relative paths

- `./` refers to the current folder.
- `../` moves up one folder.
- `../../` moves up two folders.

In a Vite project, JavaScript and TypeScript imports commonly omit the file extension when the tooling can resolve it.

**Best practice:** Keep related data, utility functions, components, and pages organized in files with clear responsibilities.

---

## 10. Asynchronous JavaScript and Promises

Some operations take time to complete, such as timers, network requests, or reading data. Asynchronous JavaScript allows the rest of the program to continue while it waits for these operations.

### Synchronous vs. asynchronous code

- **Synchronous code** runs in sequence. Each statement waits for the previous statement to finish.
- **Asynchronous code** can finish later. JavaScript can continue running other work while it waits for the result.

### Promises

A Promise represents the eventual success or failure of an asynchronous operation.

A Promise can be:

- **Pending:** The operation has not completed.
- **Fulfilled:** The operation completed successfully.
- **Rejected:** The operation failed.

```javascript
const adventurePromise = new Promise((resolve, reject) => {
  const adventureWasFound = true;

  if (adventureWasFound) {
    resolve({ id: 1, name: 'Mountain Hike' });
  } else {
    reject(new Error('Adventure not found'));
  }
});
```

### then() and catch()

- `.then()` handles a fulfilled Promise.
- `.catch()` handles a rejected Promise.

```javascript
adventurePromise
  .then((adventure) => {
    console.log(adventure);
  })
  .catch((error) => {
    console.error(error);
  });
```

### async and await

The `async` keyword makes a function return a Promise. `await` pauses the execution of the current async function until the awaited Promise settles; it does not block the entire application.

```javascript
async function loadAdventure() {
  try {
    const adventure = await adventurePromise;
    return adventure;
  } catch (error) {
    console.error('Could not load adventure:', error);
    throw error;
  }
}
```

An `async` function begins running when it is called. It does not automatically move work to another thread.

### try, catch, and finally

- `try` contains code that may fail.
- `catch` handles an error if one is thrown.
- `finally` runs after the try/catch flow whether the operation succeeds or fails.

Use error handling around operations that can fail, such as network requests.

---

## 11. APIs, HTTP, and JSON

An API (Application Programming Interface) provides a way for different pieces of software to communicate. A web application commonly uses an API to request or send data to a server.

### JSON

JSON (JavaScript Object Notation) is a text format commonly used to exchange structured data.

JavaScript provides two useful methods for working with JSON:

```javascript
const adventure = {
  id: 1,
  name: 'Mountain Hike',
  distance: 12,
};

const adventureJson = JSON.stringify(adventure);
const parsedAdventure = JSON.parse(adventureJson);
```

- `JSON.stringify()` converts a JavaScript value into a JSON string.
- `JSON.parse()` converts a JSON string into a JavaScript value.

### Common HTTP methods

| Method   | Typical purpose           |
| -------- | ------------------------- |
| `GET`    | Retrieve data             |
| `POST`   | Create data               |
| `PUT`    | Replace a resource        |
| `PATCH`  | Update part of a resource |
| `DELETE` | Remove data               |

### Fetching data

`fetch()` sends a request and returns a Promise that resolves to a `Response` object.

```javascript
async function getAdventures() {
  try {
    const response = await fetch('/api/adventures');

    if (!response.ok) {
      throw new Error('Failed to get adventures');
    }

    const adventures = await response.json();
    return adventures;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}
```

Important details:

- `fetch()` does not automatically reject when the server responds with an HTTP error such as 404 or 500.
- Check `response.ok` to determine whether the response status indicates success.
- `response.json()` reads and parses the response body and returns a Promise.
- Network errors and JSON parsing errors can reject, so handle them appropriately.

### Common interface states

When an application requests data, its interface commonly needs to represent three states:

| State   | What the user sees                                                  |
| ------- | ------------------------------------------------------------------- |
| Loading | A loading message, spinner, or skeleton                             |
| Success | The retrieved information                                           |
| Error   | A clear message explaining that the information could not be loaded |

Handling all three states makes an application more predictable and understandable.

---

## 12. React State and Effects

React is a JavaScript library for building user interfaces. This section applies JavaScript concepts to React components. React is not part of the JavaScript language itself, but it is an important part of the Peak & Pixel project.

### State with useState

State is data a component remembers between renders. When state is updated, React schedules a render so the interface can reflect the new value.

```jsx
import { useState } from 'react';

function AdventureCounter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Add one</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}
```

- `useState(0)` initializes the state value to `0`.
- `count` is the current state value.
- `setCount` is the function used to request a state update.
- Updating state causes React to render the component again when appropriate.

### Event handlers

An event handler should be a function that React can call when the event occurs.

```jsx
<button onClick={() => setCount(count + 1)}>Add one</button>
```

Writing `onClick={setCount(count + 1)}` calls the setter immediately during rendering instead of waiting for a click. Use a callback when you need to pass an action to an event handler.

### Updating arrays and objects immutably

Do not directly mutate state arrays or objects. Create a new array or object and pass it to the setter.

```jsx
const [adventures, setAdventures] = useState([
  { id: 1, name: 'Mountain Hike' },
  { id: 2, name: 'Coastal Walk' },
]);

setAdventures((previousAdventures) => [
  ...previousAdventures,
  { id: 3, name: 'Forest Trail' },
]);
```

The updater function receives the previous state and returns the next state. This is useful when the next value depends on the previous value.

### useEffect

`useEffect` lets a component synchronize with something outside React, such as a network request, timer, event listener, or subscription.

```jsx
import { useEffect } from 'react';

useEffect(() => {
  // Synchronize with an external system here.
}, []);
```

### Dependency arrays

The dependency array controls when an effect is scheduled to run after a render.

| Effect form                               | When it runs                              |
| ----------------------------------------- | ----------------------------------------- |
| `useEffect(() => { ... });`               | After every committed render              |
| `useEffect(() => { ... }, []);`           | After the component mounts                |
| `useEffect(() => { ... }, [adventures]);` | After mount and when `adventures` changes |

In development, React Strict Mode may run an additional setup and cleanup cycle to help reveal effects that are not correctly cleaned up.

### Fetching data in an effect

An effect callback itself should not be declared `async`. Instead, define an async function inside the effect and call it.

```jsx
useEffect(() => {
  async function loadAdventures() {
    try {
      const response = await fetch('/api/adventures');

      if (!response.ok) {
        throw new Error('Failed to load adventures');
      }

      const data = await response.json();
      setAdventures(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  loadAdventures();
}, []);
```

In a full component, `adventures`, `setAdventures`, `setError`, and `setIsLoading` would be created or available through component state.

### Cleanup functions

An effect can return a cleanup function. React calls it before the effect runs again and when the component is removed.

```jsx
useEffect(() => {
  const intervalId = setInterval(() => {
    console.log('Checking for updates...');
  }, 5000);

  return () => {
    clearInterval(intervalId);
  };
}, []);
```

Cleanup is used to stop external processes such as intervals, event listeners, and subscriptions. It helps prevent memory leaks and unwanted behavior. It does not mean clearing all React state.

---

# Further Reading

These resources provide additional explanations, examples, and official documentation.

### JavaScript Fundamentals

- [MDN — JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) — A broad guide to JavaScript syntax and core language concepts.
- [MDN — JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference) — A detailed reference for JavaScript objects, statements, operators, and built-in features.
- [javascript.info — The JavaScript language](https://javascript.info/) — A tutorial-style explanation of JavaScript fundamentals and deeper topics.

### Arrays, Objects, and Functions

- [MDN — Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) — Array properties and methods, including `map`, `filter`, `find`, `some`, and `reduce`.
- [MDN — Working with Objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects) — Creating, accessing, and working with objects.
- [MDN — Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) — Function declarations, parameters, return values, and more.

### Modules and Asynchronous JavaScript

- [MDN — JavaScript Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) — How to export and import code between files.
- [MDN — Using Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) — Promise states and Promise chaining.
- [MDN — async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) — How async functions work.
- [MDN — await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await) — How to wait for a Promise inside an async function.

### APIs and JSON

- [MDN — Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — Making HTTP requests and handling responses.
- [MDN — JSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON) — Working with JSON data using JavaScript.
- [MDN — HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods) — Overview of common HTTP methods.

### React

- [React — State: A Component's Memory](https://react.dev/learn/state-a-components-memory) — Understanding state and `useState`.
- [React — Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates) — How React processes state updates.
- [React — Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state) — Updating arrays without mutation.
- [React — Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects) — Understanding effects, dependencies, and cleanup.

### How to use these resources

You don't need to read everything from start to finish.

Use MDN for detailed language and browser API references, javascript.info for additional explanations and examples, and the official React documentation for React-specific behavior. Return to the relevant section when you need a reminder while building Peak & Pixel.

---

# Practical Exercise

Create a small JavaScript adventure journal data module using the concepts covered in these lessons.

### Requirements

1. Create an array containing at least four adventure objects.
2. Give each adventure a consistent set of properties, including a unique `id`, `name`, `type`, and `distance`.
3. Write a function that formats a distance as a string ending in `km`.
4. Use `map()` to create an array of adventure names.
5. Use `filter()` to find adventures of one type.
6. Use `find()` to retrieve one adventure by its `id`.
7. Use `some()` to check whether any adventure is longer than 10 km.
8. Use `reduce()` to calculate the total distance.
9. Export the data and at least one helper function from a module.
10. Import those exports into another file and use them.

After completing the exercise, try adding an asynchronous function that fetches adventure data from an API. Handle loading, success, and error states when you use that data in a React component.

---

# Knowledge Check

Try answering these questions without looking at the lesson notes.

1. What is the difference between `const` and `let`?
2. Does `const` prevent changes to the contents of an array or object?
3. Why is `===` generally preferred over `==`?
4. What is the difference between a function parameter and an argument?
5. What is the difference between `return` and `console.log()`?
6. What does it mean when an array is zero-indexed?
7. What is the difference between an array and an object?
8. When would you use `map()` instead of `forEach()`?
9. What is the difference between `filter()` and `find()`?
10. What does `reduce()` do, and what is its initial value used for?
11. What is the difference between `for...of` and `.forEach()`?
12. What is scope, and how do block scope and function scope differ?
13. What is destructuring used for?
14. What is the difference between spread and rest syntax?
15. What does it mean that spread syntax makes a shallow copy?
16. What is the difference between a named export and a default export?
17. What are the three states of a Promise?
18. What does `await` pause, and does it block the entire application?
19. What is the difference between `JSON.stringify()` and `JSON.parse()`?
20. Why should you check `response.ok` after calling `fetch()`?
21. What is React state, and what happens when state is updated?
22. Why should a state array or object be updated immutably?
23. What do the three common `useEffect` dependency patterns do?
24. Why shouldn't the function passed directly to `useEffect` be declared `async`?
25. What kinds of work are effect cleanup functions used for?

---

# Completion Checklist

- [ ] Understand variables, values, and common data types.
- [ ] Understand operators, strict equality, and conditional statements.
- [ ] Write functions using declarations and arrow syntax.
- [ ] Understand parameters, arguments, and return values.
- [ ] Work with arrays and objects.
- [ ] Use `map`, `filter`, `find`, `some`, and `reduce` appropriately.
- [ ] Use loops and understand when to choose each iteration approach.
- [ ] Understand global or module scope, function scope, and block scope.
- [ ] Use object and array destructuring.
- [ ] Use spread and rest syntax and understand shallow copies.
- [ ] Export and import code using JavaScript modules.
- [ ] Understand Promises, `then`, `catch`, `async`, and `await`.
- [ ] Work with APIs, HTTP responses, and JSON.
- [ ] Handle loading, success, and error states.
- [ ] Understand React state and event handlers.
- [ ] Update React arrays and objects immutably.
- [ ] Understand `useEffect`, dependency arrays, and cleanup.
- [ ] Complete the practical exercise.
- [ ] Answer the knowledge check questions.

---

# Key Takeaway

JavaScript is about **data, logic, and behavior**. Variables store information, functions organize reusable logic, arrays and objects represent data, and asynchronous code allows applications to work with operations that finish later. React builds on these JavaScript foundations to create interactive user interfaces.

**Next Learning Section: Applying React State and Effects to Peak & Pixel**

Use the concepts from this reference to add real behavior to the existing React application, starting with component state and data-loading states.
