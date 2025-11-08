// Función para sumar dos números
function sumar(a, b) {
    return a + b;
}

// Función para restar dos números
function restar(a, b) {
    return a - b;
}

// Función para multiplicar dos números
function multiplicar(a, b) {
    return a * b;
}

// Función para dividir dos números
function dividir(a, b) {
try {
    if (b === 0) {
        throw new Error("No se puede dividir por cero");
    } else if (a === 0) {
        throw new Error("El dividendo no puede ser cero");
    } else {
    return a / b;}
} catch (error) {
    console.error(error.message);}
}

// Funcion flecha para calcular la exponenciación
const exponenciacion = (base, exponente) => { Math.pow(base, exponente);
}

// Exportar las funciones para usar en otros módulos
export { sumar, restar, multiplicar, dividir, exponenciacion };
