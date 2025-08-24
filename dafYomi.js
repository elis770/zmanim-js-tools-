// Archivo: daf-yomi.js
// Uso:
//   node daf-yomi.js                      -> Daf Yomi de HOY (según tu zona horaria del sistema)
//   node daf-yomi.js --date 2025-08-24    -> Daf Yomi de una fecha concreta (YYYY-MM-DD)
//   node daf-yomi.js --locale en|he       -> Idioma para renderizar el nombre (por defecto: en)
//   node daf-yomi.js --both               -> Muestra tanto en inglés como en hebreo
//
// Requisitos:
//   npm i @hebcal/core @hebcal/learning
//   (opcional) ejecutar con Node >= 18 en modo ESM ("type":"module" en package.json)

// import { HDate, DailyLearning } from '@hebcal/core';
// import '@hebcal/learning';

// // --- utilidades CLI simples ---
// function parseArgs(argv) {
//   const args = {};
//   for (let i = 2; i < argv.length; i++) {
//     const k = argv[i];
//     if (k === '--date') {
//       args.date = new Date(argv[++i]);
//     } else if (k === '--locale') {
//       args.locale = argv[++i];
//     } else if (k === '--both') {
//       args.both = true;
//     } else if (k === '--help' || k === '-h') {
//       args.help = true;
//     }
//   }
//   return args;
// }

// function printHelp() {
//   console.log(`\nDaf Yomi – @hebcal/learning\n\nUso:\n  node daf-yomi.js                      -> hoy\n  node daf-yomi.js --date 2025-08-24    -> fecha específica (YYYY-MM-DD)\n  node daf-yomi.js --locale en|he       -> idioma (por defecto: en)\n  node daf-yomi.js --both               -> imprime en inglés y hebreo\n`);
// }

// const { date, locale = 'en', both, help } = parseArgs(process.argv);
// if (help) {
//   printHelp();
//   process.exit(0);
// }

// // Usa la zona horaria local del sistema por defecto
// const dt = date instanceof Date && !isNaN(date) ? date : new Date();
// const hd = new HDate(dt);

// // Busca el evento de estudio diario correspondiente a Daf Yomi
// const ev = DailyLearning.lookup('dafYomi', hd);

// if (!ev) {
//   console.error('No se encontró Daf Yomi para la fecha dada.');
//   process.exit(1);
// }

// // Renderizado
// const gregStr = dt.toLocaleDateString(undefined, { year: 'numeric', month: '2-digit', day: '2-digit' });
// const hebStr = hd.toString();

// let line = `Fecha: ${gregStr} | Fecha hebrea: ${hebStr}\n`;

// if (both) {
//   line += `Daf Yomi: ${ev.render('en')}  |  ${ev.render('he')}\n`;
// } else {
//   line += `Daf Yomi: ${ev.render(locale)}\n`;
// }

// console.log(line);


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