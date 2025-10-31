// Paso 3:  

function doblarNumeros(numeros) {

    return numeros.map(num => num * 2);
}

const arreglo = [2, 5, 7, 10];
const resultado = doblarNumeros(arreglo);

console.log("Arreglo original:", arreglo);
console.log("Arreglo con números doblados:", resultado);
