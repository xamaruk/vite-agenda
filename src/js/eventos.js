import {
    crearEvento,
    actualizarEvento,
    eliminarEvento
} from './api.js';


// --------------------------------------
// ELEMENTOS DEL HTML
// --------------------------------------

const tituloPanel = document.getElementById('titulo-panel');
const listaEventos = document.getElementById('lista-eventos');

const formulario = document.getElementById('form-evento');

const campoId = document.getElementById('evento-id');
const campoTitulo = document.getElementById('evento-titulo');
const campoDescripcion = document.getElementById('evento-descripcion');

const tituloFormulario = document.getElementById('titulo-formulario');

const botonGuardar = document.getElementById('btn-guardar');
const botonCancelar = document.getElementById('btn-cancelar');

const mensaje = document.getElementById('mensaje');


// --------------------------------------
// VARIABLES
// --------------------------------------

let eventos = [];
let fechaSeleccionada = '';

let funcionActualizar;


// --------------------------------------
// INICIALIZAR MÓDULO
// --------------------------------------

export function iniciarEventos(datos, callback) {

    eventos = datos;
    funcionActualizar = callback;

    formulario.addEventListener('submit', guardarFormulario);

    botonCancelar.addEventListener('click', cancelarEdicion);

    listaEventos.addEventListener('click', gestionarBotones);

}


// --------------------------------------
// MOSTRAR EVENTOS DE UN DÍA
// --------------------------------------

export function mostrarEventosDia(fecha) {

    fechaSeleccionada = fecha;

    tituloPanel.textContent = `Eventos del ${fecha}`;

    listaEventos.innerHTML = '';

    const eventosDia = eventos.filter(
        evento => evento.fecha === fecha
    );

    if (eventosDia.length === 0) {

        const texto = document.createElement('p');

        texto.textContent = 'No hay eventos para este día.';

        listaEventos.appendChild(texto);

    } else {

        eventosDia.forEach(evento => {

            const elemento = document.createElement('article');
            elemento.className = 'evento';

            const titulo = document.createElement('h3');
            titulo.textContent = evento.titulo;

            const descripcion = document.createElement('p');
            descripcion.textContent = evento.descripcion || '';

            const acciones = document.createElement('div');
            acciones.className = 'acciones-evento';

            const botonEditar = document.createElement('button');

            botonEditar.type = 'button';
            botonEditar.textContent = 'Editar';
            botonEditar.dataset.accion = 'editar';
            botonEditar.dataset.id = evento.id;

            const botonEliminar = document.createElement('button');

            botonEliminar.type = 'button';
            botonEliminar.textContent = 'Eliminar';
            botonEliminar.dataset.accion = 'eliminar';
            botonEliminar.dataset.id = evento.id;

            acciones.append(botonEditar, botonEliminar);

            elemento.append(titulo, descripcion, acciones);

            listaEventos.appendChild(elemento);

        });

    }

    // Al cambiar de día, limpiamos el formulario
    cancelarEdicion();

}


// --------------------------------------
// GESTIONAR BOTONES EDITAR Y ELIMINAR
// --------------------------------------

async function gestionarBotones(e) {

    const boton = e.target.closest('button[data-accion]');

    if (!boton) return;

    const id = boton.dataset.id;
    const accion = boton.dataset.accion;

    if (accion === 'editar') {

        editarEvento(id);

    }

    if (accion === 'eliminar') {

        const confirmar = confirm('¿Quieres eliminar este evento?');

        if (!confirmar) return;

        try {

            mostrarMensaje('');

            eventos = await eliminarEvento(id);

            funcionActualizar(eventos);

            mostrarEventosDia(fechaSeleccionada);

        } catch (error) {

            mostrarMensaje(error.message);

        }

    }

}


// --------------------------------------
// CARGAR EVENTO EN EL FORMULARIO
// --------------------------------------

function editarEvento(id) {

    const evento = eventos.find(
        item => String(item.id) === String(id)
    );

    if (!evento) return;

    campoId.value = evento.id;
    campoTitulo.value = evento.titulo;
    campoDescripcion.value = evento.descripcion || '';

    tituloFormulario.textContent = 'Modificar evento';

    botonGuardar.textContent = 'Actualizar evento';

    botonCancelar.hidden = false;

    mostrarMensaje('');

}


// --------------------------------------
// GUARDAR FORMULARIO
// --------------------------------------

async function guardarFormulario(e) {

    e.preventDefault();

    const titulo = campoTitulo.value.trim();

    if (!titulo) {

        mostrarMensaje('El título es obligatorio.');

        return;

    }

    const evento = {

        fecha: fechaSeleccionada,

        titulo: titulo,

        descripcion: campoDescripcion.value.trim()

    };

    try {

        botonGuardar.disabled = true;

        mostrarMensaje('');

        if (campoId.value) {

            // MODIFICAR EVENTO
            eventos = await actualizarEvento(
                campoId.value,
                evento
            );

        } else {

            // CREAR EVENTO
            eventos = await crearEvento(evento);

        }

        funcionActualizar(eventos);

        mostrarEventosDia(fechaSeleccionada);

        mostrarMensaje('Evento guardado correctamente.');

    } catch (error) {

        mostrarMensaje(error.message);

    } finally {

        botonGuardar.disabled = false;

    }

}


// --------------------------------------
// CANCELAR EDICIÓN
// --------------------------------------

function cancelarEdicion() {

    formulario.reset();

    campoId.value = '';

    tituloFormulario.textContent = 'Añadir evento';

    botonGuardar.textContent = 'Guardar evento';

    botonCancelar.hidden = true;

}


// --------------------------------------
// MOSTRAR MENSAJES
// --------------------------------------

function mostrarMensaje(texto) {

    mensaje.textContent = texto;

}