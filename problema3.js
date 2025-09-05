"use strict";

// Ordenamiento ascendente y búsqueda binaria
function ordenarAsc(arr) {
  return [...arr].sort((a, b) => a - b);
}

function busquedaBinaria(arrOrdenado, objetivo) {
  let i = 0, j = arrOrdenado.length - 1;
  while (i <= j) {
    const m = Math.floor((i + j) / 2);
    if (arrOrdenado[m] === objetivo) return m;
    if (arrOrdenado[m] < objetivo) i = m + 1; else j = m - 1;
  }
  return -1;
}

(function demo() {
  const datos = [12, 5, 7, 1, 9, 5, 11];
  const ordenado = ordenarAsc(datos);
  console.log("Original:", datos);
  console.log("Ordenado:", ordenado);
  console.log("Buscar 9 → índice:", busquedaBinaria(ordenado, 9));
  console.log("Buscar 4 → índice:", busquedaBinaria(ordenado, 4)); // -1 no encontrado
})();
