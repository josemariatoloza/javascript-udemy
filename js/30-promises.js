const usuarioAutenticado = new Promise( (resolve, reject) => {
    const auth = true;

    if(auth){
        resolve('Usuario autenticado'); // El promise se cumple
    } else {
        reject('No se pudo iniciar sesion'); //El promise NO se cumple
    }
});

usuarioAutenticado
    .then(function (resultado){
        console.log(resultado);
    })
    .catch(function(error) {
        console.log(error);
    })

/*
Estados que puede tener una promise:
- Pending: No se ha cumplido pero tampoco se ha rechazado
- Fulfilled:: Ya se cumplió
- Reject: Se ha rechazado o no se pudo cumplir
*/