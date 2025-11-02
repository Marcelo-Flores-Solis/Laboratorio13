// Paso 8: 
const productos = new Map([
    ["manzana", 2.5],
    ["pan", 1.8],
    ["leche", 4.2],
    ["huevo", 0.6]
]);

const listaCompras = ["manzana", "pan", "leche", "huevo", "manzana"];

let total = 0;
for (let producto of listaCompras) {
    if (productos.has(producto)) {
        total += productos.get(producto);
    } else {
        console.log("Producto no encontrado:", producto);
    }
}

console.log("Lista de compras:", listaCompras);
console.log("Precio total:", total.toFixed(2));