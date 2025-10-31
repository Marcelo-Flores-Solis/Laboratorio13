//paso 4: 

function filtrarYTransformar(arr) {

    const positivos = arr.filter(num => num >= 0);
    const cuadrados = positivos.map(num => num ** 2);
    const suma = cuadrados.reduce((acum, num) => acum + num, 0);
    return suma;
}

const numeros = [2, -3, 4, -1, 5];
const resultado = filtrarYTransformar(numeros);

console.log("Arreglo original:", numeros);
console.log("Suma de cuadrados de los positivos:", resultado);
