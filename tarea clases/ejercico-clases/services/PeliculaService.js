const Pelicula = require('../models/Pelicula');

class PeliculaService {
    constructor() {
        this.peliculas = [];
    }

    agregarPelicula(titulo, director, anio) {
        const id = this.peliculas.length + 1;
        const nuevaPelicula = new Pelicula(id, titulo, director, anio);
        this.peliculas.push(nuevaPelicula);
        console.log("Película agregada correctamente.");
    }

    listarPeliculas() {
        if (this.peliculas.length === 0) {
            console.log("No hay películas registradas.");
            return;
        }

        this.peliculas.forEach(p => {
            console.log(`${p.id}. ${p.titulo} - ${p.director} (${p.anio})`);
        });
    }

    eliminarPelicula(id) {
        const index = this.peliculas.findIndex(p => p.id === id);
        if (index === -1) {
            console.log("Película no encontrada.");
            return;
        }

        this.peliculas.splice(index, 1);
        console.log("Película eliminada.");
    }
}

module.exports = PeliculaService;
