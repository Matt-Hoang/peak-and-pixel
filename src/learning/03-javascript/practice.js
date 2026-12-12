/*
 * Peak & Pixel — Completed JavaScript Practice
 *
 * This file consolidates practice examples from Lessons 12–23.
 *
 * Plain JavaScript examples can be run with Node.js:
 *   node javascript-practice.js
 *
 * The React snippets are kept in comments near the end because they belong
 * in a React project and require React to be installed. The module examples
 * are also shown as separate-file examples in comments.
 */

// -----------------------------------------------------------------------------
// Lesson 12 — Fundamentals: variables and values
// -----------------------------------------------------------------------------

const siteName = 'Peak & Pixel';
let completedAdventures = 0;

completedAdventures += 1;

const featuredAdventure = {
  name: 'Mountain Hike',
  distance: 12,
  isFavorite: true,
};

// A const object can be mutated, but the variable cannot be reassigned.
featuredAdventure.isFavorite = false;

console.log('Lesson 12:', siteName, completedAdventures, featuredAdventure);

// -----------------------------------------------------------------------------
// Lesson 13 — Operators and conditionals
// -----------------------------------------------------------------------------

const distance = 12;
const targetDistance = 10;
const isRunning = false;

const remainingDistance = targetDistance - distance;
const meetsDistanceGoal = distance >= targetDistance;

if (meetsDistanceGoal && !isRunning) {
  console.log('Lesson 13: This adventure meets the distance goal.');
} else if (isRunning) {
  console.log('Lesson 13: This adventure is a run.');
} else {
  console.log('Lesson 13: This adventure is shorter than the target.');
}

console.log('Strict equality:', 5 === '5'); // false
console.log('Remaining distance:', remainingDistance);

// -----------------------------------------------------------------------------
// Lesson 14 — Functions
// -----------------------------------------------------------------------------

function formatDistance(distance) {
  return `${distance} km`;
}

function calculateElevationGain(ascent, descent) {
  return ascent - descent;
}

const getAdventureLabel = (name) => `Adventure: ${name}`;

console.log('Lesson 14:', formatDistance(12));
console.log('Elevation gain:', calculateElevationGain(850, 120));
console.log(getAdventureLabel('Forest Trail'));

// -----------------------------------------------------------------------------
// Lesson 15 — Arrays and objects
// -----------------------------------------------------------------------------

const adventureNames = ['Mountain Hike', 'Coastal Walk', 'Forest Trail'];

console.log('First adventure:', adventureNames[0]);
console.log('Number of adventures:', adventureNames.length);

adventureNames.push('Desert Run');
adventureNames.pop();

const adventure = {
  id: 1,
  name: 'Mountain Hike',
  distance: 12,
};

console.log('Object properties:', adventure.name, adventure['distance']);

adventure.isFavorite = true;
adventure.distance = 13;
delete adventure.isFavorite;

const adventures = [
  { id: 1, name: 'Mountain Hike', type: 'hiking', distance: 12 },
  { id: 2, name: 'Coastal Walk', type: 'walking', distance: 5 },
  { id: 3, name: 'Forest Trail', type: 'running', distance: 8 },
  { id: 4, name: 'Ridge Run', type: 'running', distance: 6 },
];

// -----------------------------------------------------------------------------
// Lesson 16 — Array methods
// -----------------------------------------------------------------------------

const adventureNameList = adventures.map((adventure) => adventure.name);

const runningAdventures = adventures.filter((adventure) => {
  return adventure.type === 'running';
});

const selectedAdventure = adventures.find((adventure) => {
  return adventure.id === 3;
});

const hasLongAdventure = adventures.some((adventure) => {
  return adventure.distance > 10;
});

const totalDistance = adventures.reduce((total, adventure) => {
  return total + adventure.distance;
}, 0);

console.log('Lesson 16 — names:', adventureNameList);
console.log('Running adventures:', runningAdventures);
console.log('Selected adventure:', selectedAdventure);
console.log('Has long adventure:', hasLongAdventure);
console.log('Total distance:', totalDistance); // 31

// -----------------------------------------------------------------------------
// Lesson 17 — Loops and iteration
// -----------------------------------------------------------------------------

for (let index = 0; index < adventures.length; index += 1) {
  console.log('for loop:', adventures[index].name);
}

for (const adventure of adventures) {
  console.log('for...of:', adventure.name);
}

adventures.forEach((adventure) => {
  console.log('forEach:', `${adventure.name}: ${adventure.distance} km`);
});

let countdown = 5;

while (countdown >= 0) {
  console.log('Countdown:', countdown);
  countdown -= 1;
}

// -----------------------------------------------------------------------------
// Lesson 18 — Scope
// -----------------------------------------------------------------------------

const appName = 'Peak & Pixel'; // Top-level module scope in an ES module.

function showFirstAdventure() {
  const message = 'Now exploring'; // Function scope.

  if (adventures.length > 0) {
    const firstAdventure = adventures[0]; // Block scope.
    console.log(message, firstAdventure.name, 'in', appName);
  }
}

showFirstAdventure();

// -----------------------------------------------------------------------------
// Lesson 19 — Destructuring, spread, and rest
// -----------------------------------------------------------------------------

const featuredRecord = {
  id: 7,
  name: 'Alpine Lake',
  distance: 9,
  type: 'hiking',
};

const { name: featuredAdventureName, distance: featuredAdventureDistance } =
  featuredRecord;

const { difficulty = 'Not specified' } = featuredRecord;

const coordinates = [34.1, -117.2, 850];
const [latitude, longitude, elevation] = coordinates;
const [firstCoordinate, , thirdCoordinate] = coordinates;

const originalRoutes = ['Ridge Loop', 'Lake Trail'];
const moreRoutes = [...originalRoutes, 'Pine Forest'];

const originalProfile = {
  username: 'trail-seeker',
  theme: 'light',
};

const updatedProfile = {
  ...originalProfile,
  theme: 'dark',
};

const photograph = {
  id: 21,
  title: 'Morning Light',
  location: 'Alpine Lake',
  camera: 'Mirrorless',
};

const { id: photographId, ...photoDetails } = photograph;

console.log('Destructured:', featuredAdventureName, featuredAdventureDistance);
console.log('Default value:', difficulty);
console.log('Coordinates:', latitude, longitude, elevation);
console.log('Skipped item:', firstCoordinate, thirdCoordinate);
console.log('Spread arrays:', moreRoutes);
console.log('Spread object:', updatedProfile);
console.log('Rest properties:', photographId, photoDetails);

// Spread creates a shallow copy. Nested objects remain shared references
// unless you also copy the nested values.

// -----------------------------------------------------------------------------
// Lesson 20 — Modules
// -----------------------------------------------------------------------------

/*
 * Example: src/data/adventures.js
 *
 * export const adventures = [
 *   { id: 1, name: 'Mountain Hike', distance: 12 },
 *   { id: 2, name: 'Coastal Walk', distance: 5 },
 * ];
 *
 * export const calculateTotalDistance = (records) => {
 *   return records.reduce((total, adventure) => {
 *     return total + adventure.distance;
 *   }, 0);
 * };
 *
 * Example: src/utils/formatDistance.js
 *
 * export default function formatDistance(distance) {
 *   return `${distance} km`;
 * }
 *
 * Example imports from src/features/activities/ActivitiesPage.js
 *
 * import {
 *   adventures as adventureRecords,
 *   calculateTotalDistance,
 * } from '../../data/adventures';
 *
 * import formatDistance from '../../utils/formatDistance';
 *
 * Named imports use curly braces and match the exported name (unless aliased).
 * Default imports do not use curly braces.
 */

// -----------------------------------------------------------------------------
// Lesson 21 — Asynchronous JavaScript and Promises
// -----------------------------------------------------------------------------

console.log('Lesson 21: Start');

setTimeout(() => {
  console.log('Lesson 21: Timer callback');
}, 0);

console.log('Lesson 21: Finish');
// The order is Start, Finish, then Timer callback.

const adventurePromise = new Promise((resolve, reject) => {
  const adventureWasFound = true;

  if (adventureWasFound) {
    resolve({ id: 1, name: 'Mountain Hike' });
  } else {
    reject(new Error('Adventure not found'));
  }
});

adventurePromise
  .then((result) => {
    console.log('Promise result:', result);
  })
  .catch((error) => {
    console.error('Promise error:', error);
  });

async function loadAdventure() {
  try {
    const result = await adventurePromise;
    return result;
  } catch (error) {
    console.error('Could not load adventure:', error);
    throw error;
  } finally {
    console.log('Finished attempting to load the adventure.');
  }
}

loadAdventure().then((result) => {
  console.log('Loaded adventure:', result);
});

// -----------------------------------------------------------------------------
// Lesson 22 — APIs, HTTP, and JSON
// -----------------------------------------------------------------------------

const adventureForStorage = {
  id: 1,
  name: 'Mountain Hike',
  distance: 12,
};

const adventureJson = JSON.stringify(adventureForStorage);
const parsedAdventure = JSON.parse(adventureJson);

console.log('JSON text:', adventureJson);
console.log('Parsed data:', parsedAdventure);

/*
 * Example API request. This function is defined but not called here because
 * '/api/adventures' is a placeholder endpoint that may not exist in your app.
 */
async function getAdventures() {
  try {
    const response = await fetch('/api/adventures');

    // fetch() does not reject just because the server returns 404 or 500.
    if (!response.ok) {
      throw new Error('Failed to get adventures');
    }

    const adventureData = await response.json();
    return adventureData;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// HTTP method reminders:
// GET    — retrieve data
// POST   — create data
// PUT    — replace a resource
// PATCH  — update part of a resource
// DELETE — remove data

// -----------------------------------------------------------------------------
// Lesson 23 — React state and effects (React reference snippets)
// -----------------------------------------------------------------------------

/*
 * Counter component — place in a React component file.
 *
 * import { useState } from 'react';
 *
 * function AdventureCounter() {
 *   const [count, setCount] = useState(0);
 *
 *   return (
 *     <>
 *       <p>Count: {count}</p>
 *
 *       <button onClick={() => setCount(count + 1)}>
 *         Add one
 *       </button>
 *
 *       <button onClick={() => setCount(0)}>
 *         Reset
 *       </button>
 *     </>
 *   );
 * }
 */

/*
 * Add an adventure to array state immutably:
 *
 * const [adventures, setAdventures] = useState([
 *   { id: 1, name: 'Mountain Hike' },
 *   { id: 2, name: 'Coastal Walk' },
 * ]);
 *
 * setAdventures((previousAdventures) => [
 *   ...previousAdventures,
 *   { id: 3, name: 'Forest Trail' },
 * ]);
 */

/*
 * useEffect dependency patterns:
 *
 * useEffect(() => {
 *   // Runs after every committed render.
 * });
 *
 * useEffect(() => {
 *   // Runs after mount (plus an extra development StrictMode check).
 * }, []);
 *
 * useEffect(() => {
 *   // Runs after mount and when adventures changes.
 * }, [adventures]);
 */

/*
 * Data-fetching component pattern:
 *
 * import { useEffect, useState } from 'react';
 *
 * function AdventuresPage() {
 *   const [adventures, setAdventures] = useState([]);
 *   const [isLoading, setIsLoading] = useState(true);
 *   const [error, setError] = useState(null);
 *
 *   useEffect(() => {
 *     async function loadAdventures() {
 *       try {
 *         const response = await fetch('/api/adventures');
 *
 *         if (!response.ok) {
 *           throw new Error('Failed to load adventures');
 *         }
 *
 *         const data = await response.json();
 *         setAdventures(data);
 *       } catch (error) {
 *         setError(error.message);
 *       } finally {
 *         setIsLoading(false);
 *       }
 *     }
 *
 *     loadAdventures();
 *   }, []);
 *
 *   if (isLoading) return <p>Loading adventures...</p>;
 *   if (error) return <p role="alert">{error}</p>;
 *
 *   return (
 *     <ul>
 *       {adventures.map((adventure) => (
 *         <li key={adventure.id}>{adventure.name}</li>
 *       ))}
 *     </ul>
 *   );
 * }
 */

/*
 * Cleanup example — clear an interval created by an effect:
 *
 * useEffect(() => {
 *   const intervalId = setInterval(() => {
 *     console.log('Checking for updates...');
 *   }, 5000);
 *
 *   return () => {
 *     clearInterval(intervalId);
 *   };
 * }, []);
 *
 * Cleanup stops the external process. It does not clear all React state.
 */
