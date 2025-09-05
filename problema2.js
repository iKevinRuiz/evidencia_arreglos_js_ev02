"use strict";

// Transponer una matriz
function transponer(M) {
  return M[0].map((_, j) => M.map(fila => fila[j]));
}

// Suma de matrices (misma dimensión)
function sumarMatrices(A, B) {
  return A.map((fila, i) => fila.map((val, j) => val + B[i][j]));
}

// Multiplicación de matrices (A: m×n, B: n×p)
function multiplicarMatrices(A, B) {
  const m = A.length, n = A[0].length, p = B[0].length;
  const R = Array.from({ length: m }, () => Array(p).fill(0));
  for (let i = 0; i < m; i++) {
    for (let k = 0; k < n; k++) {
      for (let j = 0; j < p; j++) {
        R[i][j] += A[i][k] * B[k][j];
      }
    }
  }
  return R;
}

(function demo() {
  const A = [[1, 2, 3], [4, 5, 6]];
  const B = [[7, 8, 9], [1, 2, 3]];
  const C = [[1, 2], [3, 4], [5, 6]];

  console.log("A:", A);
  console.log("Transpuesta de A:", transponer(A));
  console.log("Suma A + B:", sumarMatrices(A, B));
  console.log("A (2x3) × C (3x2):", multiplicarMatrices(A, C));
})();
