// archivo: dafYomi.js
import { HDate } from '@hebcal/core';
import { DafYomi } from '@hebcal/learning';

const dt = new Date();
const hd = new HDate(dt);

console.log('Fecha actual:', dt.toLocaleDateString());
console.log('Fecha hebrea:', hd.toString());
console.log();

try {
  // Create DafYomi instance directly
  const dafYomi = new DafYomi(dt);
  
  console.log(`Daf Yomi para hoy (${dt.toLocaleDateString()}):`);
  console.log(`Inglés: ${dafYomi.render('en')}`);
  console.log(`Hebreo: ${dafYomi.render('he')}`);
  console.log(`Tratado: ${dafYomi.getName()}`);
  console.log(`Página: ${dafYomi.getBlatt()}`);
  
} catch (error) {
  console.error('Error al obtener Daf Yomi:', error.message);
}