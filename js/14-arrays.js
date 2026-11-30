//Arreglos o arrays

const numeros = [10, 20, 30, 40, 50];
console.log(numeros);

// const meses = new Array ('Enero', 'Febrero', 'Marzo', 'April', 'Mayo'); //Otra manera de construir arrays

//Acceder a los valores de un arreglo
// console.log(numeros[4]);
// console.log(numeros[2]);
// console.log(numeros[200]);

// Conocer la extensión de un arreglo
// console.log(meses.length);


//Agregar elemento en un array

//Está forma debemos conocer el tamaño original del array
numeros[5] = 60;
numeros[6] = 70;

//Con el metodo push se agregan elementos al final del array
numeros.push(80, 90, 100);

//Con el metodo unshift agregamos elementos al comienzo del array
numeros.unshift(-30,-20,-10);

console.table(numeros);

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];

//Eliminar elementos de un array
// meses.pop(); //Elimina el último elemento del array
// meses.shift(); //Elimina el primer elemento del array
// meses.splice(2,1);


// Rest operator o Spread operator

const nuevoArreglo = [...meses, 'Junio'];

console.table(meses);
console.table(nuevoArreglo);