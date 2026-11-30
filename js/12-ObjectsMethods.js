"use strict"; // Correr JS en modo estricto

const producto = {
    nombreProducto : "Monitor 20 pulgadas",
    precio : 300,
    disponible : true
};

Object.freeze(producto); //"Congelar" para no agregar más valores
//Objetc.seal(producto);  //Diferencia con freeze: Freeze no permmite agregar, eliminar ni modificar una propiedad del objeto
//Seal no permite eliminar, ni agregar pero si podes modificar las propiedades existentes. 

producto.imagen = 'imagen.jpg';

console.log(Object.isFrozen(producto));

console.log(producto);