// Paso 12:

function contarLetras(texto) {
    const resultado = {};
    const letras = texto.toLowerCase();

    for (let letra of letras) {
        if (letra.match(/[a-záéíóúñ]/i)) { 
            if (resultado[letra]) {
                resultado[letra]++;
            } else {
                resultado[letra] = 1;
            }
        }
    }
    return resultado;
}

let texto = "Matematicas";
let conteo = contarLetras(texto);
console.log("Texto: " + texto);
console.log("Conteo de letras:");
for (let letra in conteo) {
    console.log(letra + ": " + conteo[letra]);
}