import { obtenerEventos } from './js/api.js';

import {
    iniciarCalendario,
    actualizarCalendario
} from './js/calendario.js';

import {
    iniciarEventos,
    mostrarEventosDia
} from './js/eventos.js';

import './style.css';


// --------------------------------------
// VARIABLE GENERAL
// --------------------------------------

let eventos = [];


// --------------------------------------
// INICIAR APLICACIÓN
// --------------------------------------

async function iniciarAplicacion() {

    try {

        // Obtener todos los eventos del servidor
        eventos = await obtenerEventos();

        if (!Array.isArray(eventos)) {
            throw new Error('Los datos recibidos no tienen el formato esperado.');
        }

        // Inicializar el panel de eventos
        iniciarEventos(eventos, actualizarDatos);

        // Inicializar el calendario
        iniciarCalendario(eventos, mostrarEventosDia);

    } catch (error) {

        console.error(error);

        alert('No se han podido cargar los eventos. Comprueba la conexión con el servidor.');

    }

}


// --------------------------------------
// ACTUALIZAR DATOS TRAS UNA OPERACIÓN
// --------------------------------------

function actualizarDatos(nuevosEventos) {

    eventos = nuevosEventos;

    actualizarCalendario(eventos);

}


// --------------------------------------
// EJECUTAR
// --------------------------------------

iniciarAplicacion();