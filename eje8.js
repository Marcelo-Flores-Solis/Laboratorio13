// Paso 10:

function invertirMap(map) {
    const nuevoMap = new Map();
    for (let [clave, valor] of map) {
        nuevoMap.set(valor, clave);
    }
    return nuevoMap;
}

let capitales = new Map([
    ["Peru", "Lima"],
    ["Chile", "Santiago"]
]);

let invertido = invertirMap(capitales);

for (let [clave, valor] of invertido) {
    console.log(clave + " = " + valor);
}