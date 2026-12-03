//arrow functions

const sumar = (n1, n2) =>{
    console.log(n1 + n2);
}

sumar(5, 10);


const aprendiendo = (tecnologia) => {
    console.log(`Aprendiendo ${tecnologia}`);
}

aprendiendo('JavaScript');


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
meses.forEach( mes => {
    if(mes == 'Marzo'){
        console.log('Marzo si existe');
    }
});


//aquí debemos usar Some, que es ideal para arreglos de objetos
const resultado3 = carrito.some( producto => producto.nombre === 'Celular');
console.log(resultado3);


// Reduce

const resultadoTotalCarrito = carrito.reduce((total, producto) => total + producto.precio, 0);

console.log(resultadoTotalCarrito);


//Filter

const resultado4 = carrito.filter( producto => producto.precio > 400);

console.log(resultado4);


const resultado5 = carrito.filter( producto => producto.nombre !== 'Celular');
console.log(resultado5);