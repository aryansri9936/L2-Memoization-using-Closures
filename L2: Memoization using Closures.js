function memoize(fn) {
  const cache = new Map();
  const MAX_SIZE = 5; 

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn(...args);
    cache.set(key, result);

    if (cache.size > MAX_SIZE) {
      const oldestKey = cache.keys().next().value
      cache.delete(oldestKey);
    }

    return result;
  };
}

function slowSquare(n) {
  console.log("Calculating...", n);
  return n * n;
}

const memoizedSquare = memoize(slowSquare);

console.log(memoizedSquare(4));
console.log(memoizedSquare(4)); 
console.log(memoizedSquare(5));
