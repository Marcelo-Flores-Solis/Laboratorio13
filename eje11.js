//Paso 13: 

function combinarCatalogos(tiendaA, tiendaB) {
    const combinado = { ...tiendaA };

    for (let producto in tiendaB) {
        if (combinado[producto]) {
            combinado[producto] = Math.min(combinado[producto], tiendaB[producto]);
        } else {
            combinado[producto] = tiendaB[producto];
        }
    }

    for (let producto in combinado) {
        combinado[producto] = parseFloat(combinado[producto].toFixed(2));
    }

    return combinado;
}

const tiendaA = { laptop: 3500.5, mouse: 100.35, teclado: 250.9 };
const tiendaB = { mouse: 95.2, monitor: 720.457, teclado: 260.1 };

const resultado = combinarCatalogos(tiendaA, tiendaB);
console.log("Catálogo combinado:");
for (let producto in resultado) {
    console.log(producto + ": " + resultado[producto]);
}