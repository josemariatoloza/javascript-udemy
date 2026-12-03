//For Loop

// for(let i = 1; i <= 100; i++ ){
//     if( i % 2 === 0){
//         console.log(`El número ${i} es par`);
//     } else {
//         console.log(`El numero ${i} es impar`);
//     }
// }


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

for( let i = 0; i < carrito.length; i++){
    console.log(`El articulo ${carrito[i].nombre} tiene precio ${carrito[i].precio}`);
}


// While loop

// let i = 1; // Indice

// while(i <= 100){  // Condición
//     if(i % 2 === 0){
//         console.log(`El número ${i} es par`);
//     } else {
//         console.log(`El número ${i} es Impar`);
//     }
//     i++;       // Incremento
// }


// Do while loop

let i = 0;


do{
    console.log(i);

    i++;
} while(i < 10)

