// Clases

class Producto{
    constructor(nombre, precio, disponibilidad){
        this.nombre = nombre;
        this.precio = precio;
        this.disponibilidad = disponibilidad;
    }

    formatearProducto(){
         return `EL producto ${this.nombre} tiene un precio de: $ ${this.precio}`;
    }

    precioProducto(){
        return `El precio del producto seleccionado es: $ ${this.precio}`;
    }
}

const producto2 = new Producto('Monitor curvo de 49"', 800, true);
const producto3 = new Producto('Laptop', 300, false);

// Herencia

class Libro extends Producto{
    constructor(nombre, precio, isbn){
        super(nombre, precio);
        this.isbn = isbn;
    }

    formatearProducto(){
         return `${super.formatearProducto()} y su ISBN es ${this.isbn}`;
    }
}

const libro = new Libro('JavaScript la Revolución', 120, '2165656266');
// console.log(producto2.precioProducto());
console.log(producto3.formatearProducto());
console.log(libro.formatearProducto());