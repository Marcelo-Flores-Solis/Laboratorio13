// Paso 14:
function gestionarEmpleados(empleados) {
    const mapa = new Map();

    for (let emp of empleados) {
        if (!mapa.has(emp.area)) {
             mapa.set(emp.area, { empleados: [], salarios: [] });
        }
         mapa.get( emp.area).empleados.push(emp.nombre);
        mapa.get(emp.area).salarios.push(emp.salario);
    }

    const resultado = {};
    for (let [area, datos] of mapa) {
        const suma = datos.salarios.reduce((a, b) => a + b, 0);
        const promedio =  suma / datos.salarios.length;
        resultado[area]= { empleados: datos.empleados, promedio: promedio };
    }

    return resultado;
}

const listaEmpleados = [
    { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
    { id: 2, nombre: "arta", area: "Ventas", salario: 2600 },
    { id: 3, nombre: "luis", area: "TI", salario: 4000 },
    { id: 4, nombre: "ana", area: "Recursos Humanos", salario: 3000 }
];

const resultado = gestionarEmpleados(listaEmpleados);

for (let area in resultado) {
    console.log("Área: " + area);
    console.log("Empleados: " + resultado[area].empleados.join(", "));
    console.log("Promedio: " + resultado[area].promedio);
}