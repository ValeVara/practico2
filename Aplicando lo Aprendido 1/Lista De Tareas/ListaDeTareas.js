import { createInterface } from 'readline';

const rl = createInterface({
  input: process.stdin,
  output: process.stdout
});

function input(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

let tareas = [];
let tareaCompletada = [];

async function agregarTarea() {
    const tarea = await input("Ingrese la tarea que desea agregar: ");
    const descripcion = await input("Ingrese la descripción de la tarea: ");
    const dificultad = await input("Ingrese la dificultad de la tarea (baja/media/alta): ");
    const fechaCreacion = new Date().toISOString().split("T")[0]; // Fecha actual en formato YYYY-MM-DD

    const nuevaTarea = {
        tarea,
        descripcion,
        dificultad,
        fechaCreacion
    };

    tareas[tareas.length] = nuevaTarea;
    console.log(`Tarea "${tarea}" agregada a la lista.`);
}

async function mostrarTareas() {
    if (tareas.length === 0) {
        console.log("No hay tareas en la lista.");
        return;
    }
    console.log("Tareas pendientes:"); 
    for (let index = 0; index < tareas.length; index++) {
        const tarea = tareas[index];
        console.log(`${index + 1}. ${tarea.tarea} - ${tarea.descripcion} [${tarea.dificultad}] (Creada: ${tarea.fechaCreacion})`);
    }
}

async function completarTarea() {
    if (tareas.length === 0) {
        console.log("No hay tareas para completar.");
        return;
    }
    await mostrarTareas();
    const indice = await input("Ingrese el número de la tarea que ha completado: ");
    const index = parseInt(indice) - 1;
    if (index >= 0 && index < tareas.length) {
        const tareaCompletadaItem = tareas.splice(index, 1)[0];
        tareaCompletada[tareaCompletada.length] = tareaCompletadaItem;
        console.log(`Tarea "${tareaCompletadaItem.tarea}" marcada como completada.`);
    } else {
        console.log("Número de tarea inválido.");
    }
}

async function mostrarTareasCompletadas() {
    if (tareaCompletada.length === 0) {
        console.log("No hay tareas completadas.");
        return;
    }
    //en ves de usar forEach usar un for normal//
    console.log("Tareas completadas:");
    for (let index = 0; index < tareaCompletada.length; index++) {
        const tarea = tareaCompletada[index];
        console.log(`${index + 1}. ${tarea.tarea} - ${tarea.descripcion} [${tarea.dificultad}] (Creada: ${tarea.fechaCreacion})`);
    }
}
async function main() {
    while (true) {
        console.log("\nOpciones:");
        console.log("1. Agregar tarea");
        console.log("2. Mostrar tareas");
        console.log("3. Completar tarea");
        console.log("4. Mostrar tareas completadas");
        console.log("5. Salir");
        const opcion = await input("Seleccione una opción: ");
        switch (opcion) {
            case "1":
                await agregarTarea();
                break;
            case "2":
                await mostrarTareas();
                break;
            case "3":
                await completarTarea();
                break;
            case "4":
                await mostrarTareasCompletadas();
                break;
            case "5":
                console.log("Saliendo...");
                rl.close();
                return;
            default:
                console.log("Opción inválida. Intente de nuevo.");
        }
    }
}
main();

