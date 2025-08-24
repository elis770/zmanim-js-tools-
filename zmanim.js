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

//tehilim
//TODO: dias de elul
const dayOfMonth = hoyHebreo.getDate(); // Día del mes (1-30)
// Función para obtener el texto correspondiente al día del mes hebreo
function getTextForHebrewDay(dayOfMonthHebrew, data) {
  // Buscar la clave en el JSON que coincida con el día del mes hebreo
  if (data[dayOfMonthHebrew]) {
      return data[dayOfMonthHebrew];
  } else {
      return "No se encontró ninguna entrada para este día.";
  }
}

//TODO: tanie

function obtenerNumero() {
  // Fecha inicial: 23 de Nisan 5785 (21 de abril de 2025)
  const fechaInicial = new HDate(23, Nisan, 5785); // Meses base 0 (3 = abril)
  
  // Fecha actual
  const fechaActual = new Date();

  // Calcular la diferencia en milisegundos
  const diferenciaMilisegundos = fechaActual - fechaInicial;

  // Convertir la diferencia a días
  const diasTranscurridos = Math.floor(diferenciaMilisegundos / (1000 * 60 * 60 * 24));

  // Valor inicial: 146
  const valorInicial = 51;

  // Calcular el día actual en el ciclo
  const diaActualEnCiclo = valorInicial + diasTranscurridos;

  // Devolver el número actualizado
  return diaActualEnCiclo;
}

//rambam 3 prokim
async function cargarJSON() {
  try {
    //esperar res del servidor
    const respuesta = await fetch('/data3.json');
    const palabras = await respuesta.json();
    //elige una de un indice random
    return
  } catch (error) {
    console.log(error);
    return
  }
}
// Ejemplo de uso:
const numeroActual = obtenerNumero();
cargarJSON(numeroActual)
console.log("Número actualizado:", numeroActual);

//console.log("Día actual en el ciclo:", diaActualEnCiclo);

// Función para obtener la entrada correspondiente al día
function obtenerEntradaPorDia(json, diaEnCiclo) {
    const claves = Object.keys(json); // Obtener todas las claves del JSON
    const indiceMaximo = claves.length; // Número total de entradas
  
    // Ajustar el día si supera el rango (ciclo anual)
    const indice = ((diaEnCiclo - 1) % indiceMaximo + indiceMaximo) % indiceMaximo;
  
    // Obtener la clave correspondiente
    const clave = claves[indice];
  
    // Devolver la entrada
    return json[clave];
  }

// // Fecha de inicio del ciclo (Simjat Torá)
// const simjatTora = new hebcal.HDate(23, 'Tishrei', today.getFullYear());

// // Diferencia en días desde Simjat Torá
// let diasTranscurridos = today.abs() - simjatTora.abs();
// if (diasTranscurridos < 0) {
//   // Si estamos antes de Simjat Torá, ajustamos al año anterior
//   const simjatToraAnterior = new hebcal.HDate(23, 'Tishrei', today.getFullYear() - 1);
//   diasTranscurridos = today.abs() - simjatToraAnterior.abs();
// }

// // Total de días en el ciclo de Tania
// const totalDiasTania = 365;

// // Calcular el capítulo correspondiente
// const capitulo = (diasTranscurridos % totalDiasTania) + 1;

// console.log(`Hoy estudiamos Tania: Capítulo ${capitulo}`);


//TODO: el json para tehilim de elul y el de tanie

const TehilimNormal = {
  "1": "1-9",
  "2": "10-17",
  "3": "18-22",
  "4": "23-28",
  "5": "29-34",
  "6": "35-38",
  "7": "39-43",
  "8": "44-48",
  "9": "49-54",
  "10": "55-59",
  "11": "60-65",
  "12": "66-68",
  "13": "69-71",
  "14": "72-76",
  "15": "77-78",
  "16": "79-82",
  "17": "83-87",
  "18": "88-89",
  "19": "90-96",
  "20": "97-103",
  "21": "104-105",
  "22": "106-107",
  "23": "108-112",
  "24": "113-118",
  "25": "1era parte 119",
  "26": "2da parte 119",
  "27": "120-134",
  "28": "135-139",
  "29": "140-144",
  "30": "145-150",
}

//llamada a jitas
// Obtener la parashá de hoy
const parsha = hoyHebreo.getSedra('en'); // 'h' para hebreo, 'en' para inglés

console.log(`El jumash de hoy es: ${diaSemana} alia de ${parsha}`);

//llamada a tehilim
const TehilimHoy= getTextForHebrewDay(dayOfMonth, TehilimNormal)

console.log(`Hoy es en Tehilim: Capítulos ${TehilimHoy}`);

//llamar rambam 3 prokim
// Llamar a la función y guardar el resultado
// const rambam3Invertido = invertirValores(rambam3);
  // Usar la función con el día actual en el ciclo
  // const entradaDelDia = obtenerEntradaPorDia(rambam3Invertido, diaActualEnCiclo);
  const entradaDelDia = obtenerEntradaPorDia(rambam3, diaActualEnCiclo);
  console.log("El rambam de hoy es 3 prokim:", entradaDelDia);