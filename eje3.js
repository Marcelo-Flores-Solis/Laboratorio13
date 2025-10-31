//Paso5: 

function reordenarPalabras(oracion) {
    const palabras = oracion.split(" ");
    const mayusculas = palabras.map(p => p.toUpperCase());
    mayusculas.sort();
    return mayusculas;
}

const texto = "sol luna estrella planeta";
const resultado = reordenarPalabras(texto);

console.log("Oración original:", texto);
console.log("Palabras ordenadas y en mayúsculas:", resultado);
