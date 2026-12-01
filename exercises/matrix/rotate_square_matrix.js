// Code a function named rotateSquareMatrix() that rotates an n x n matrix 90 degrees clockwise in-place. That means, you'll be changing the original matrix. Return the matrix as well.

// INPUT
/*
Example input:
[
  [2, 45, 6.2],
  [44, -7, 9],
  [0, 2.7, 8]
]
*/

// OUTPUT
/*
Example output:
[
  [0, 44, 2],
  [2.7, -7, 45],
  [8, 9, 6.2]
]
*/

// The same matrix object, rotated 90 degrees clockwise in-place, or null for invalid input.

// BRAINSTORM
// clarifying questions
// - Is the matrix always square? No, invalid rectangular or ragged matrices must be detected.
// - What happens for invalid input? Return null.
// - Can the matrix be empty, null, or undefined? Yes, return null.
// - What values can the matrix contain? Integers or floating-point numbers: positive, negative, zero, or decimal.
// - Does the value type affect the algorithm? No, values are only moved, not changed.
// - Does odd or even side length matter? No, the same rotation logic works for both.
// - Should the original matrix be mutated? Yes, rotation happens in-place.
//
// examples
// - 3 x 3 matrix with integers and decimals, shown above.
// - 2 x 2 matrix: [[1, 2], [3, 4]] becomes [[3, 1], [4, 2]].
//
// observations
// - A 90 degree clockwise rotation moves matrix[row][col] to matrix[col][n - 1 - row].
// - Transposing converts rows into columns.
// - Reversing each row after transposing completes the clockwise rotation.
//
// edge cases
// - Null, undefined, or non-array input: return null
// - Empty array: return null
// - Rectangular matrix, such as 2 x 3 or 3 x 2: return null
// - Ragged matrix with rows of different lengths: return null
// - 1 x 1 matrix: return it unchanged
// - Odd side length, such as 3 x 3
// - Even side length, such as 2 x 2 or 4 x 4
// - Positive numbers, negative numbers, zero, integers, and decimals

// PLAN
// pseudocode - don't skip this
/*
function rotateSquareMatrix(matrix):
  if matrix is not an array or matrix is empty:
    return null

  n = matrix.length

  for each row in matrix:
    if row is not an array or row.length is not n:
      return null

  for row from 0 to n - 1:
    for col from row + 1 to n - 1:
      swap matrix[row][col] and matrix[col][row]

  for each row in matrix:
    reverse row in-place

  return matrix
*/

/*
Kira here, If you are done early and you want a challenge, then change the constraints to:
 - the input might be null. Handle that case.
 - the input might be an empty array.
 - the input might be a n x m matrix (where n != m) which is invalid. The function should detect this and return null if it finds it

*/

// CODE
const assert = require("node:assert/strict");

// Kira here. Great job!
function rotateSquareMatrix(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0) {
    return null;
  }

  const n = matrix.length;

  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== n) {
      return null;
    }
  }

  for (let row = 0; row < n; row++) {
    for (let col = row + 1; col < n; col++) {
      const temp = matrix[row][col];
      matrix[row][col] = matrix[col][row];
      matrix[col][row] = temp;
    }
  }

  for (const row of matrix) {
    row.reverse();
  }

  return matrix;
}

// Test cases
assert.equal(rotateSquareMatrix(null), null);
assert.equal(rotateSquareMatrix(undefined), null);
assert.equal(rotateSquareMatrix([]), null);
assert.equal(
  rotateSquareMatrix([
    [1, 2, 3],
    [4, 5, 6],
  ]),
  null,
);
assert.equal(
  rotateSquareMatrix([
    [1, 2],
    [3, 4],
    [5, 6],
  ]),
  null,
);
assert.equal(rotateSquareMatrix([[1, 2], [3]]), null);

const example = [
  [2, 45, 6.2],
  [44, -7, 9],
  [0, 2.7, 8],
];
const exampleResult = rotateSquareMatrix(example);
assert.deepEqual(exampleResult, [
  [0, 44, 2],
  [2.7, -7, 45],
  [8, 9, 6.2],
]);
assert.equal(exampleResult, example);

const oneByOne = [[42]];
assert.deepEqual(rotateSquareMatrix(oneByOne), [[42]]);

const twoByTwo = [
  [1, 2],
  [3, 4],
];
assert.deepEqual(rotateSquareMatrix(twoByTwo), [
  [3, 1],
  [4, 2],
]);

const fourByFour = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];
assert.deepEqual(rotateSquareMatrix(fourByFour), [
  [13, 9, 5, 1],
  [14, 10, 6, 2],
  [15, 11, 7, 3],
  [16, 12, 8, 4],
]);

const tenByTen = [
  [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9],
  [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9],
  [2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9],
  [3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9],
  [4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9],
  [5, 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9],
  [6, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9],
  [7, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9],
  [8, 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9],
  [9, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9],
];
assert.deepEqual(rotateSquareMatrix(tenByTen), [
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
  [9.1, 8.1, 7.1, 6.1, 5.1, 4.1, 3.1, 2.1, 1.1, 0.1],
  [9.2, 8.2, 7.2, 6.2, 5.2, 4.2, 3.2, 2.2, 1.2, 0.2],
  [9.3, 8.3, 7.3, 6.3, 5.3, 4.3, 3.3, 2.3, 1.3, 0.3],
  [9.4, 8.4, 7.4, 6.4, 5.4, 4.4, 3.4, 2.4, 1.4, 0.4],
  [9.5, 8.5, 7.5, 6.5, 5.5, 4.5, 3.5, 2.5, 1.5, 0.5],
  [9.6, 8.6, 7.6, 6.6, 5.6, 4.6, 3.6, 2.6, 1.6, 0.6],
  [9.7, 8.7, 7.7, 6.7, 5.7, 4.7, 3.7, 2.7, 1.7, 0.7],
  [9.8, 8.8, 7.8, 6.8, 5.8, 4.8, 3.8, 2.8, 1.8, 0.8],
  [9.9, 8.9, 7.9, 6.9, 5.9, 4.9, 3.9, 2.9, 1.9, 0.9],
]);

console.log("All rotateSquareMatrix tests passed.");

// Time Complexity: O(n^2), because every element is visited once during the transpose and rows are reversed once.
// Space Complexity: O(1), because the rotation is performed in-place using only one temporary variable.
// Kira here. That's correct. Good work!
