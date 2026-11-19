// --------------------------------------
// ELEMENTOS DEL HTML
// --------------------------------------

const selectorMes = document.getElementById('mes');
const selectorAnio = document.getElementById('anio');
const contenedorDias = document.getElementById('dias-calendario');


// --------------------------------------
// VARIABLES
// --------------------------------------

let eventos = [];
let funcionSeleccionarDia;


// Fecha seleccionada inicialmente: hoy
const hoy = new Date();

let fechaSeleccionada = formatearFecha(hoy);


// --------------------------------------
// FORMATEAR FECHA COMO YYYY-MM-DD
// --------------------------------------

function formatearFecha(fecha) {

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');

    return `${anio}-${mes}-${dia}`;
}


// --------------------------------------
// INICIALIZAR CALENDARIO
// --------------------------------------

export function iniciarCalendario(datos, callback) {

    eventos = datos;
    funcionSeleccionarDia = callback;

    selectorMes.value = hoy.getMonth();
    selectorAnio.value = hoy.getFullYear();

    selectorMes.addEventListener('change', generarCalendario);
    selectorAnio.addEventListener('change', generarCalendario);

    contenedorDias.addEventListener('click', (e) => {

        const boton = e.target.closest('[data-fecha]');

        if (!boton) return;

        fechaSeleccionada = boton.dataset.fecha;

        generarCalendario();

        funcionSeleccionarDia(fechaSeleccionada);

    });

    generarCalendario();

    funcionSeleccionarDia(fechaSeleccionada);
}


// --------------------------------------
// ACTUALIZAR DATOS DE EVENTOS
// --------------------------------------

export function actualizarCalendario(datos) {

    eventos = datos;

    generarCalendario();

}


// --------------------------------------
// GENERAR CALENDARIO
// --------------------------------------

function generarCalendario() {

    const anio = Number(selectorAnio.value);
    const mes = Number(selectorMes.value);

    if (!Number.isInteger(anio) || anio < 1900 || anio > 2100) {
        return;
    }

    // Primer día del mes
    const primerDia = new Date(anio, mes, 1);

    // Día de la semana: lunes = 0, domingo = 6
    const diaSemana = (primerDia.getDay() + 6) % 7;

    // Último día del mes anterior
    const ultimoDiaAnterior = new Date(anio, mes, 0).getDate();

    // Número de días del mes actual
    const diasMes = new Date(anio, mes + 1, 0).getDate();

    contenedorDias.innerHTML = '';

    // Generamos las 42 celdas
    for (let i = 0; i < 42; i++) {

        let fecha;

        if (i < diaSemana) {

            // Días del mes anterior
            const dia = ultimoDiaAnterior - diaSemana + i + 1;

            fecha = new Date(anio, mes - 1, dia);

        } else if (i >= diaSemana + diasMes) {

            // Días del mes siguiente
            const dia = i - diaSemana - diasMes + 1;

            fecha = new Date(anio, mes + 1, dia);

        } else {

            // Días del mes actual
            const dia = i - diaSemana + 1;

            fecha = new Date(anio, mes, dia);

        }

        const fechaTexto = formatearFecha(fecha);

        // Eventos correspondientes a este día
        const eventosDia = eventos.filter(
            evento => evento.fecha === fechaTexto
        );

        const boton = document.createElement('button');

        boton.type = 'button';
        boton.className = 'dia';
        boton.dataset.fecha = fechaTexto;

        const esOtroMes = fecha.getMonth() !== mes;

        if (esOtroMes) {
            boton.classList.add('otro-mes');
        }

        if (fechaTexto === formatearFecha(hoy)) {
            boton.classList.add('hoy');
        }

        if (fechaTexto === fechaSeleccionada) {
            boton.classList.add('seleccionado');
        }

        if (eventosDia.length > 0) {
            boton.classList.add('tiene-eventos');
        }

        // Número del día
        const numero = document.createElement('span');
        numero.textContent = fecha.getDate();

        boton.appendChild(numero);

        // Número de eventos
        if (eventosDia.length > 0) {

            const cantidad = document.createElement('small');

            cantidad.textContent = eventosDia.length;

            boton.appendChild(cantidad);

        }

        contenedorDias.appendChild(boton);

    }

}