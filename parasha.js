import {getLeyningForParsha} from '@hebcal/leyning';
console.log(getLeyningForParsha('Noach'));

import {HDate} from '@hebcal/hdate';
//import {getLeyningOnDate} from '../dist/esm/getLeyningOnDate';
import {getLeyningOnDate} from '@hebcal/leyning';
console.log(getLeyningOnDate(new HDate(1, 6, 5785), false));