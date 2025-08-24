// archivo: psalms.js
import { HDate, DailyLearning } from '@hebcal/core';
import '@hebcal/learning';

const dt = new Date();
const hd = new HDate(dt);
const ev = DailyLearning.lookup('psalms', hd);

if (ev) {
  console.log(`Psalms (Tehillim) para ${dt.toLocaleDateString()} (${hd.toString()}):`);
  console.log(ev.render('en'));
} else {
  console.log('No se encontró Tehillim para esta fecha.');
}