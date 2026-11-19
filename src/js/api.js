// --------------------------------------
// OBJETO LOCAL DE DATOS
// --------------------------------------

const datosAgenda = {

    eventos: []

};


// --------------------------------------
// OBTENER TODOS LOS EVENTOS
// --------------------------------------

export async function obtenerEventos() {

    return datosAgenda.eventos;

}


// --------------------------------------
// CREAR EVENTO
// --------------------------------------

export async function crearEvento(evento) {

    // Generar un identificador nuevo
    const nuevoId = Date.now();

    const nuevoEvento = {
        ...evento,
        id: nuevoId
    };

    // Añadir el evento al objeto local
    datosAgenda.eventos.push(nuevoEvento);

    // Devolver el array actualizado
    return datosAgenda.eventos;

}


// --------------------------------------
// ACTUALIZAR EVENTO
// --------------------------------------

export async function actualizarEvento(id, evento) {

    // Buscar la posición del evento
    const indice = datosAgenda.eventos.findIndex(
        item => String(item.id) === String(id)
    );

    if (indice === -1) {
        throw new Error('No se ha encontrado el evento.');
    }

    // Sustituir el evento anterior por el actualizado
    datosAgenda.eventos[indice] = {
        ...datosAgenda.eventos[indice],
        ...evento,
        id: datosAgenda.eventos[indice].id
    };

    // Devolver el array actualizado
    return datosAgenda.eventos;

}


// --------------------------------------
// ELIMINAR EVENTO
// --------------------------------------

export async function eliminarEvento(id) {

    // Buscar la posición del evento
    const indice = datosAgenda.eventos.findIndex(
        item => String(item.id) === String(id)
    );

    if (indice === -1) {
        throw new Error('No se ha encontrado el evento.');
    }

    // Eliminar el evento
    datosAgenda.eventos.splice(indice, 1);

    // Devolver el array actualizado
    return datosAgenda.eventos;

}