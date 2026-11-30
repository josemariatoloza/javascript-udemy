//métodos de propiedad
const reproductor = {
    reproducir : function(id){
        console.log(`Reproduciendo canción con el ID: ${id}`);
    },
    pausar : function(){
        console.log(`Pausando...`);
    },
    crearPlayList : function(nombre){
        console.log(`Creando la playlist: ${nombre}`);
    },
    reproduciendoPlayList : function(nombre){
        console.log(`Reproduciendo la playlist: ${nombre}`);
    }
}

reproductor.borrarCancion = function(id){
    console.log(`Eliminando la canción: ${id}`);
}

reproductor.reproducir(1254);
reproductor.pausar();
reproductor.borrarCancion(15);
reproductor.crearPlayList('Pop');
reproductor.reproduciendoPlayList('Pop');

