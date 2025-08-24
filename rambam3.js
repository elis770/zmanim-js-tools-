// archivo: rambam_mitzvot.js
import { HDate, DailyLearning, HebrewCalendar } from '@hebcal/core';
import { dailyRambam1 } from '@hebcal/learning';
import '@hebcal/learning';

// Crear fechas
const hoyHebreo = new HDate();
console.log('Fecha hebrea:', hoyHebreo.toString());

// Obtener el día de la semana
const diaSemanaNumerico = hoyHebreo.getDay();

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

console.log(`Hoy es ${diaSemana} de la semana`);
console.log();

const dt = new Date();
const hd = new HDate(dt);

console.log('Buscando lectura diaria de Rambam...');

let rambam1Reading = null;
try {
  // Try using dailyRambam1 function directly
  rambam1Reading = dailyRambam1(dt);
  
  if (rambam1Reading) {
    console.log('Rambam 1 capítulo por día:');
    console.log(`- Libro: ${rambam1Reading.name}`);
    console.log(`- Capítulo (Perek): ${rambam1Reading.perek}`);
    console.log(`- Lectura completa: ${rambam1Reading.name}, Capítulo ${rambam1Reading.perek}`);
  } else {
    console.log('No se pudo obtener la lectura de Rambam 1.');
  }
} catch (error) {
  console.log('Error obteniendo Rambam 1:', error.message);
}

console.log();
console.log('='.repeat(50));
console.log('RESUMEN DE HOY:');
console.log(`Fecha: ${dt.toLocaleDateString()} | ${hd.toString()}`);
console.log(`Día de la semana: ${diaSemana}`);
if (rambam1Reading) {
  console.log(`Rambam diario: ${rambam1Reading.name}, Capítulo ${rambam1Reading.perek}`);
} else {
  console.log('Rambam diario: No disponible');
}
console.log('='.repeat(50));
