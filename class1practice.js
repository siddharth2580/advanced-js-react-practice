// 1. Sample data (Instagram Saved Reels)

const savedReels = [
  { id: 1, title: "js tricks", tags: ["js", "coding"] },
  { id: 2, title: "delhi vlog", tags: ["delhi", "travel"] },
];

// 2. Polyfill: myIncludes (check if tag exists in current array)

if (!Array.prototype.myIncludes) {
  Array.prototype.myIncludes = function (target) {
    for (let i = 0; i < this.length; i++) {
      if (this[i] === target) return true;
    }
    return false;
  };
}

// 3. Polyfill: myForEach (loop over array for side-effects, no return)

if (!Array.prototype.myForEach) {
  Array.prototype.myForEach = function (callback) {
    for (let i = 0; i < this.length; i++) {
      callback(this[i], i, this);
    }
  };
}

// 4. Polyfill: myMap (transform items into a new array)

if (!Array.prototype.myMap) {
  Array.prototype.myMap = function (callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
      result.push(callback(this[i], i, this));
    }
    return result;
  };
}

// 5. myFilter

if (!Array.prototype.myFilter) {
  Array.prototype.myFilter = function (callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
      if (callback(this[i], i, this)) {
        result.push(this[i]);
      }
    }
    return result;
  };
}

const jsReels = savedReels.myFilter((reel) => reel.tags.myIncludes("js"));
console.log("JS Reels:", jsReels);

//6. myReduce
if (!Array.prototype.myReduce) {
  Array.prototype.myReduce = function (callback, initialValue) {
    let acc = initialValue;
    let startIndex = 0;

    if (acc === undefined) {
      acc = this[0];
      startIndex = 1;
    }

    for (let i = startIndex; i < this.length; i++) {
      acc = callback(acc, this[i], i, this);
    }
    return acc;
  };
}

const totalTags = savedReels.myReduce((sum, reel) => sum + reel.tags.length, 0);
console.log("Total Tags:", totalTags);

// Babel — Production Mein Polyfills Ka Auto-Helper
//Real-world example: Aapne React/JS mein modern syntax (const, arrow functions, naye array helpers) likha, par kisi user ka browser purana hai. Babel (transpiler) build ke waqt code ko purane/compatible JS mein badal deta hai — isliye real apps mein har method ka manual polyfill roz nahi likhna padta.
