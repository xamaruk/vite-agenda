// --------------------------------------
// CONFIGURACIÓN
// --------------------------------------

// Nombre de la clave donde guardaremos los datos
const CLAVE = 'agendaEventos';


// --------------------------------------
// OBTENER EVENTOS DE LOCALSTORAGE
// --------------------------------------

function leerLocalStorage() {

    const datos = localStorage.getItem(CLAVE);

    // Si todavía no existen datos, devolver array vacío
    if (!datos) {
        return [];
    }

    return JSON.parse(datos);

}


// --------------------------------------
// GUARDAR EVENTOS EN LOCALSTORAGE
// --------------------------------------

function guardarLocalStorage(eventos) {

    localStorage.setItem(
        CLAVE,
        JSON.stringify(eventos)
    );

}


// --------------------------------------
// OBTENER TODOS LOS EVENTOS
// --------------------------------------

export async function obtenerEventos() {

    return leerLocalStorage();

}


// --------------------------------------
// CREAR EVENTO
// --------------------------------------

export async function crearEvento(evento) {

    const eventos = leerLocalStorage();

    // Generar identificador
    const nuevoId = Date.now();

    const nuevoEvento = {
        ...evento,
        id: nuevoId
    };

    eventos.push(nuevoEvento);

    // Guardar el array actualizado
    guardarLocalStorage(eventos);

    return eventos;

}


// --------------------------------------
// ACTUALIZAR EVENTO
// --------------------------------------

export async function actualizarEvento(id, evento) {

    const eventos = leerLocalStorage();

    const indice = eventos.findIndex(
        item => String(item.id) === String(id)
    );

    if (indice === -1) {
        throw new Error('No se ha encontrado el evento.');
    }

    eventos[indice] = {
        ...eventos[indice],
        ...evento,
        id: eventos[indice].id
    };

    guardarLocalStorage(eventos);

    return eventos;

}


// --------------------------------------
// ELIMINAR EVENTO
// --------------------------------------

export async function eliminarEvento(id) {

    const eventos = leerLocalStorage();

    const indice = eventos.findIndex(
        item => String(item.id) === String(id)
    );

    if (indice === -1) {
        throw new Error('No se ha encontrado el evento.');
    }

    eventos.splice(indice, 1);

    guardarLocalStorage(eventos);

    return eventos;

}