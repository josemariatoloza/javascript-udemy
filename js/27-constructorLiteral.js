// POO

// Object literal

const producto = {
    nombre: 'Tablet',
    precio: 500
}

// Object Constructor

function Producto(nombre, precio, disponible){
    this.nombre = nombre; 
    this.precio = precio;
    this.disponible = disponible; 
}

// Crear funciones que solo se utilizan en un objeto en específico

Producto.prototype.formatearProducto = function() {
    return `EL producto ${this.nombre} tiene un precio de: $ ${this.precio}`;
}

function Cliente(apellido, nombre){
    this.apellido = apellido;
    this.nombre = nombre;
}

Cliente.prototype.formatearCliente = function(){
    return `El cliente ${this.apellido} ${this.nombre}`;
}

const producto2 = new Producto('Monitor curvo de 49"', 800, true);
const producto3 = new Producto('Laptop', 300, false);
const producto4 = new Producto('Reloj inteligente', 100, false);
const producto5 = new Producto('Teclado', 80, true);
const producto6 = new Producto('Mouse', 20, true);

const cliente = new Cliente('Toloza', 'Jose');
// function formatearProducto(producto){
//     return `EL producto ${producto.nombre} tiene un precio de: $ ${producto.precio}`;
// }

console.log(producto2);
console.log(producto3);


console.log(producto2.formatearProducto());
// console.log(cliente.formatearProducto());  Ya no se puede acceder a ese metodo porque es de la clase Producto
console.log(cliente.formatearCliente());
