// Importar las funciones de la calculadora
import { sumar, restar, multiplicar, dividir, exponenciacion } from './modulos/calculadora.js';

// Ejemplos de uso de las funciones
console.log("Sumar 5 + 3 =", sumar(5, 3));
console.log("Restar 10 - 4 =", restar(10, 4));
console.log("Multiplicar 6 * 7 =", multiplicar(6, 7));
console.log("Dividir 35 / 5 =", dividir(35, 5));
console.log("Exponenciar 2^3 =", exponenciacion(2, 3));

    console.log("División por cero: 10 / 0 =", dividir(10, 0));