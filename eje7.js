// Paso 9:
function contarPalabras(texto) {
    const palabras = texto.toLowerCase().split(" ");
    const conteo = new Map();

    for (let palabra of palabras) {
        if (conteo.has(palabra)) {
            conteo.set(palabra, conteo.get(palabra) + 1);
        } else {
            conteo.set(palabra, 1);
        }
    }

    return conteo;
}

const resultado = contarPalabras("sol luna sol sol estrella luna");

for (let [palabra, cantidad] of resultado) {
    console.log(palabra + ": " + cantidad);
}