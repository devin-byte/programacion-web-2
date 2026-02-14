const readline = require('readline');
const PeliculaService = require('./services/PeliculaService');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const service = new PeliculaService();

function mostrarMenu() {
    console.log("\n--- MENÚ ---");
    console.log("1. Agregar película");
    console.log("2. Listar películas");
    console.log("3. Eliminar película");
    console.log("4. Salir");

    rl.question("Seleccione una opción: ", (opcion) => {
        switch(opcion) {
            case "1":
                agregar();
                break;
            case "2":
                service.listarPeliculas();
                mostrarMenu();
                break;
            case "3":
                rl.question("Ingrese ID a eliminar: ", (id) => {
                    service.eliminarPelicula(parseInt(id));
                    mostrarMenu();
                });
                break;
            case "4":
                rl.close();
                break;
            default:
                console.log("Opción inválida.");
                mostrarMenu();
        }
    });
}

function agregar() {
    rl.question("Título: ", (titulo) => {
        rl.question("Director: ", (director) => {
            rl.question("Año: ", (anio) => {
                service.agregarPelicula(titulo, director, parseInt(anio));
                mostrarMenu();
            });
        });
    });
}

mostrarMenu();
