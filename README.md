# Advanced JavaScript & React Practice

A structured collection of hands-on practice files, custom polyfills, core JavaScript concepts, and real-world React mini-projects built throughout a 12-class module (4 JavaScript classes + 8 React classes).

## Repository Overview

This repository serves as a living log of my progression from JavaScript internals to modern React development. Every class focuses on building practical, real-world logic from scratch rather than just reading theory.

* **Module Scope:** 12 Classes (4 Advanced JavaScript, 8 React)
* **Approach:** Incremental, project-based coding
* **Tools:** VS Code, Node.js, Git & GitHub, Babel (conceptual/transpilation context)

---

## Class-by-Class Progress

### Part 1: Advanced JavaScript (Classes 1–4)

| Class | File / Project | Core Topics Covered | Status |
| :--- | :--- | :--- | :--- |
| **Class 1** | [`classOnePractice.js`](./classOnePractice.js) | `Array.prototype`, `this` keyword, Guard checks, Custom Polyfills (`myIncludes`, `myForEach`, `myMap`, `myFilter`, `myReduce`), Babel overview | Completed |
| **Class 2** | `classTwoPractice.js` | *Upcoming* | Pending |
| **Class 3** | `classThreePractice.js` | *Upcoming* | Pending |
| **Class 4** | `classFourPractice.js` | *Upcoming* | Pending |

### Part 2: React (Classes 5–12)

| Class | File / Project | Core Topics Covered | Status |
| :--- | :--- | :--- | :--- |
| **Class 5** | *TBD* | *Upcoming* | Pending |
| **Class 6** | *TBD* | *Upcoming* | Pending |
| **Class 7** | *TBD* | *Upcoming* | Pending |
| **Class 8** | *TBD* | *Upcoming* | Pending |
| **Class 9** | *TBD* | *Upcoming* | Pending |
| **Class 10** | *TBD* | *Upcoming* | Pending |
| **Class 11** | *TBD* | *Upcoming* | Pending |
| **Class 12** | *TBD* | *Upcoming* | Pending |

---

## Featured Mini-Project (Class 1)

### Instagram Saved Reels — Custom Array Polyfills
In `classOnePractice.js`, custom polyfills are attached safely to `Array.prototype` and tested against a simulated Instagram `savedReels` dataset:

* **`myIncludes`**: Checks whether a specific tag exists within a reel's tags array (`true` / `false`).
* **`myForEach`**: Iterates through saved reels to perform side effects (logging/notifications) without returning a new array.
* **`myMap`**: Transforms raw reel data into formatted UI feed card objects.
* **`myFilter`**: Filters reels matching specific tags (e.g., reels containing `"js"`).
* **`myReduce`**: Aggregates data across all saved reels using an accumulator and initial value (e.g., total tag count).

---

## Getting Started (Local Setup)

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/advanced-js-react-practice.git](https://github.com/YOUR_USERNAME/advanced-js-react-practice.git)
   cd advanced-js-react-practice
