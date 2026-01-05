// 1. Count vowels in a string
function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

// Example
// console.log(countVowels("Your Name")); // 4


// 2. Sort numbers in ascending order
function sortNumbers(arr) {
  return arr.slice().sort((a, b) => a - b);
}

// Example
// console.log(sortNumbers([4, 1, 8, 3])); // [1, 3, 4, 8]


// 3. Reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Example
// console.log(reverseString("hello")); // "olleh"


// 4. Get last element of an array
function getLastElement(arr) {
  return arr[arr.length - 1];
}

// Example
// console.log(getLastElement([10, 20, 30, 40])); // 40


// 5. Merge two arrays
function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}

// Example
// console.log(mergeArrays([1, 2], [3, 4])); // [1, 2, 3, 4]


// 6. Check if a string has space
function hasSpace(str) {
  return str.includes(" ");
}

// Example
// console.log(hasSpace("Ostad Limited")); // true


// 7. Check if string is empty
function isEmptyString(str) {
  return str.length === 0;
}

// Example
// console.log(isEmptyString("")); // true
// console.log(isEmptyString("Hello")); // false


// 8. Remove negative numbers from array
function removeNegativeNumbers(arr) {
  return arr.filter(num => num >= 0);
}

// Example
// console.log(removeNegativeNumbers([-5, 2, -1, 6, 0])); // [2, 6, 0]
