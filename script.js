const map = L.map('map').setView([-34.6200, -58.4300], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);



// =======================
// RECORRIDO LINEA A
// =======================

const lineaA = [

    // SAN PEDRITO
    [-34.630706, -58.469639],

    // SAN JOSÉ DE FLORES
    [-34.629086, -58.463541],

    // CARABOBO
    [-34.626300, -58.456800],

    // PUAN
    [-34.623556, -58.448611],

    // PRIMERA JUNTA
    [-34.620404, -58.441179],

    // ACOYTE
    [-34.61827997, -58.43642853],

    // RÍO DE JANEIRO
    [-34.615205, -58.429500],

    // CASTRO BARROS
    [-34.611700, -58.421800],

    // LORIA
    [-34.610780851367856, -58.41518802065098],

    // PLAZA MISERERE
    [-34.610300, -58.409500],

    // ALBERTI
    [-34.60983269, -58.40121044],

    // PASCO
    [-34.609645, -58.398430],

    // CONGRESO
    [-34.609200, -58.392700],

    // SÁENZ PEÑA
    [-34.60941259, -58.38677719],

    // LIMA
    [-34.60909981, -58.3822324],

    // PIEDRAS
    [-34.60888172, -58.37908515],

    // PERÚ
    [-34.60888172, -58.37908515],

    // PLAZA DE MAYO
    [-34.608809, -58.370973]

];



// =======================
// LINEA CELESTE
// =======================

L.polyline(lineaA, {

    color: '#40cfff',
    weight: 8,
    opacity: 1,
    lineJoin: 'round'

}).addTo(map);



// =======================
// ESTACIONES
// =======================

const estaciones = [

    {
        coords: [-34.630706, -58.469639],
        nombre: "San Pedrito"
    },

    {
        coords: [-34.629086, -58.463541],
        nombre: "San José de Flores"
    },

    {
        coords: [-34.626300, -58.456800],
        nombre: "Carabobo"
    },

    {
        coords: [-34.623556, -58.448611],
        nombre: "Puan"
    },

    {
        coords: [-34.620404, -58.441179],
        nombre: "Primera Junta"
    },

    {
        coords: [-34.61827997, -58.43642853],
        nombre: "Acoyte"
    },

    {
        coords: [-34.615205, -58.429500],
        nombre: "Rio de Janeiro"
    },

    {
        coords: [-34.611700, -58.421800],
        nombre: "Castro Barros"
    },

    {
        coords: [-34.610780851367856, -58.41518802065098],
        nombre: "Loria"
    },

    {
        coords: [-34.610300, -58.409500],
        nombre: "Plaza Miserere"
    },

    {
        coords: [-34.60983269, -58.40121044],
        nombre: "Alberti"
    },

    {
        coords: [-34.609645, -58.398430],
        nombre: "Pasco"
    },

    {
        coords: [-34.609200, -58.392700],
        nombre: "Congreso"
    },

    {
        coords: [-34.60941259, -58.38677719],
        nombre: "Saenz Peña"
    },

    {
        coords: [-34.60909981, -58.3822324],
        nombre: "Lima"
    },

    {
        coords: [-34.60888172, -58.37908515],
        nombre: "Piedras"
    },

    {
        coords: [-34.60888172, -58.37908515],
        nombre: "Perú"
    },

    {
        coords: [-34.608809, -58.370973],
        nombre: "Plaza de Mayo"
    }

];



// =======================
// CIRCULOS ESTACIONES
// =======================

estaciones.forEach(estacion => {

    L.circleMarker(estacion.coords, {

        radius: 8,
        fillColor: '#40cfff',
        color: '#ffffff',
        weight: 2,
        opacity: 1,
        fillOpacity: 1

    })

    .addTo(map)

    .bindPopup(`<b>${estacion.nombre}</b>`);

});



// =======================
// AJUSTAR MAPA
// =======================

map.fitBounds(lineaA);