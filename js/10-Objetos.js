// Objetos

//Declaramos variables que simulan un objeto
const nombreProducto = 'Monitor 20 pulgadas';
const precio = 300;
const disponible = true;


//Creamos un objeto
const producto = {
    nombreProducto : "Monitor 20 pulgadas",
    precio : 300,
    disponible : true
};

console.log(producto);

//Acceder al valor de las propiedades del objeto
// console.log(producto.precio);
// console.log(producto.nombreProducto);
// console.log(producto.disponible);

//Agregar nuevas propiedades
producto.imagen = 'imagen.jpg';

//Eliminar propiedades
delete producto.disponible;