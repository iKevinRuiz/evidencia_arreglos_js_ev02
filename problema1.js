"use strict";

// Funciones sobre un vector (arreglo 1D)
function sumar(arr) { return arr.reduce((a, b) => a + b, 0); }
function promedio(arr) { return arr.length ? sumar(arr) / arr.length : 0; }
function maximo(arr) { return Math.max(...arr); }
function minimo(arr) { return Math.min(...arr); }
function filtrarPares(arr) { return arr.filter(n => n % 2 === 0); }
function cuadrados(arr) { return arr.map(n => n * n); }

(function demo() {
  const numeros = [5, 2, 9, 4, 7, 2];
  console.log("Vector:", numeros);
  console.log("Suma:", sumar(numeros));
  console.log("Promedio:", promedio(numeros));
  console.log("Máximo:", maximo(numeros));
  console.log("Mínimo:", minimo(numeros));
  console.log("Pares:", filtrarPares(numeros));
  console.log("Cuadrados:", cuadrados(numeros));
})();
