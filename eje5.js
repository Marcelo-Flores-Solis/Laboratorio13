// Paso 7: 

function tieneDuplicados(arr) {
    const conjunto = new Set(arr);
    return conjunto.size !== arr.length;
}


const lista1 = [1, 2, 3, 4, 5];
const lista2 = [1, 2, 3, 3, 4];

console.log("Lista1:", lista1, "→ Tiene duplicados?", tieneDuplicados(lista1));
console.log("Lista2:", lista2, "→ Tiene duplicados?", tieneDuplicados(lista2));