const producto = {
    nombreProducto : "Monitor 20 pulgadas",
    precio : 300,
    disponible : true
};

//Forma vieja de traer valores de las propiedades de los objetos
// const precioProducto = producto.precio;
// const nombreProducto = producto.nombreProducto;

// console.log(precioProducto);
// console.log(nombreProducto);

// Destructuring
const {precio} = producto;
const { nombreProducto } = producto;

console.log(precio);
console.log(nombreProducto);