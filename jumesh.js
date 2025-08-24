// Importa todo el módulo como un objeto
import hebcal from 'hebcal';

// Accede a HDate desde el objeto importado
const { HDate } = hebcal;

// Usa HDate para crear una fecha hebrea
const hoyHebreo = new HDate();
console.log(hoyHebreo.toString()); // Ejemplo: "12 Nisan 5785"

//funcion para jumash
// Obtener el día de la semana
const diaSemanaNumerico = hoyHebreo.getDay(); // Devuelve un número del 0 al 6

// Mapea el número del día de la semana a su nombre correspondiente
const diasDeLaSemana = [
    "1era",
    "2da",
    "3ra",
    "4ta",
    "5ta",
    "6ta",
    "Shabat"
];
const diaSemana = diasDeLaSemana[diaSemanaNumerico];

//llamada a jitas
// Obtener la parashá de hoy
const parsha = hoyHebreo.getSedra('en'); // 'h' para hebreo, 'en' para inglés

console.log(`El jumash de hoy es: ${diaSemana} alia de ${parsha}`);