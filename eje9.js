// Paso 11:

let auto = {
    marca: "Toyota",
    modelo: "Corolla",
    año: 2025,
    detalles: function() {
        console.log("Marca: " + this.marca + ", Modelo: " + this.modelo + ", Año: " + this.año);
    }
};

auto.detalles();