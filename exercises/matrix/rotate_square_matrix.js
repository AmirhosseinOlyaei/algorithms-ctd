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

// The same matrix object, rotated 90 degrees clockwise in-place.

// BRAINSTORM
// clarifying questions
// - Is the matrix always square? Yes, the input is n x n.
// - Should the original matrix be mutated? Yes, rotation happens in-place.
// - Can values be any type? Yes, values are only moved, not changed.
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
// - Empty matrix
// - 1 x 1 matrix
// - Even-sized matrix
// - Odd-sized matrix
// - Negative numbers, decimals, strings, or other values

// PLAN
// pseudocode - don't skip this
/*
function rotateSquareMatrix(matrix):
  if matrix is empty:
    return matrix

  n = matrix.length

  for row from 0 to n - 1:
    for col from row + 1 to n - 1:
      swap matrix[row][col] and matrix[col][row]

  for each row in matrix:
    reverse row in-place

  return matrix
*/

// CODE
const assert = require("node:assert/strict");

function rotateSquareMatrix(matrix) {
  const n = matrix.length;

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

const empty = [];
assert.deepEqual(rotateSquareMatrix(empty), []);

console.log("All rotateSquareMatrix tests passed.");

// Time Complexity: O(n^2), because every element is visited once during the transpose and rows are reversed once.
// Space Complexity: O(1), because the rotation is performed in-place using only one temporary variable.
