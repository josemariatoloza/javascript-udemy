const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];

const carrito = [
    {nombre : 'Monitor 20 pulgadas', precio : 500},
    {nombre : 'TV 50 pulgadas', precio : 700},
    {nombre : 'Tablet', precio : 300},
    {nombre : 'Audifonos', precio : 200},
    {nombre : 'Teclado', precio : 50},
    {nombre : 'Celular', precio : 500},
    {nombre : 'Bocinas', precio : 300},
    {nombre : 'Laptop', precio : 800}
];

//ForEach
meses.forEach( function (mes) {
    if(mes == 'Marzo'){
        console.log('Marzo si existe');
    }
});

//Includes
const resultados = meses.includes('Marzo');
console.log(resultados); //True

//Si usamos includes con un objeto nos retorna false
const resultado2 = carrito.includes('Celular');
console.log(resultado2); //false

//aquí debemos usar Some, que es ideal para arreglos de objetos
const resultado3 = carrito.some(function (producto) {
    return producto.nombre === 'Celular';
});
console.log(resultado3);


// Reduce

const resultadoTotalCarrito = carrito.reduce( function (total, producto) {
    return total + producto.precio; 
}, 0);

console.log(resultadoTotalCarrito);


//Filter

const resultado4 = carrito.filter( function(producto) {
    return producto.precio > 400;
});

console.log(resultado4);