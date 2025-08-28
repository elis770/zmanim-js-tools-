import express from 'express';
import { HDate, GeoLocation, Zmanim, Sedra, DailyLearning } from '@hebcal/core';
import { DafYomi } from '@hebcal/learning';
import { getLeyningForParsha } from '@hebcal/leyning';

const router = express.Router();

// Ruta principal de prueba
router.get('/', (req, res) => {
  res.json({ 
    message: 'API de Zmanim funcionando correctamente',
    endpoints: [
      '/zmanim?city={city}&lat={latitude}&lng={longitude}',
      '/parasha',
      '/dafyomi',
      '/rambam',
      '/tehilim'
    ]
  });
});

// Ruta para obtener Zmanim
router.get('/zmanim', (req, res) => {
  try {
    const { city, lat, lng } = req.query;
    
    // Coordenadas por defecto (Buenos Aires)
    let latitude = lat ? parseFloat(lat) : -34.6037;
    let longitude = lng ? parseFloat(lng) : -58.3816;
    let tzid = 'America/Argentina/Buenos_Aires';
    
    // Si se proporciona una ciudad, ajustar coordenadas
    if (city) {
      switch (city.toLowerCase()) {
        case 'jerusalem':
          latitude = 31.7683;
          longitude = 35.2137;
          tzid = 'Asia/Jerusalem';
          break;
        case 'newyork':
          latitude = 40.7128;
          longitude = -74.0060;
          tzid = 'America/New_York';
          break;
        case 'losangeles':
          latitude = 34.0522;
          longitude = -118.2437;
          tzid = 'America/Los_Angeles';
          break;
        case 'london':
          latitude = 51.5074;
          longitude = -0.1278;
          tzid = 'Europe/London';
          break;
        case 'buenosaires':
        default:
          // Ya están configuradas las coordenadas por defecto
          break;
      }
    }
    
    const gloc = new GeoLocation(city || 'Buenos Aires', latitude, longitude, 0, tzid);
    const date = new Date();
    const zmanim = new Zmanim(gloc, date, false);
    
    const result = {
      date: date.toLocaleDateString(),
      city: city || 'Buenos Aires',
      coordinates: { latitude, longitude },
      timezone: tzid,
      zmanim: {
        sunrise: Zmanim.formatISOWithTimeZone(tzid, zmanim.sunrise()),
        sofZmanShma: Zmanim.formatISOWithTimeZone(tzid, zmanim.sofZmanShma()),
        sunset: Zmanim.formatISOWithTimeZone(tzid, zmanim.sunset()),
        candleLighting: Zmanim.formatISOWithTimeZone(tzid, zmanim.sunsetOffset(-18, true))
      }
    };
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ruta para obtener la parashá semanal
router.get('/parasha', (req, res) => {
  try {
    const hd = new HDate();
    const sedra = new Sedra(hd.getFullYear(), true); // true = diáspora
    const parsha = sedra.get(hd);
    
    if (!parsha || parsha.length === 0) {
      return res.json({ 
        date: new Date().toLocaleDateString(),
        hebrewDate: hd.toString(),
        message: 'No hay parashá esta semana'
      });
    }
    
    const leyning = getLeyningForParsha(parsha[0]);
    const dow = hd.getDay();
    
    let weekdayReading = null;
    if (dow >= 1 && dow <= 5) {
      weekdayReading = leyning.weekday[dow];
    }
    
    res.json({
      date: new Date().toLocaleDateString(),
      hebrewDate: hd.toString(),
      parasha: parsha,
      haftara: leyning.haftara,
      weekdayReading: weekdayReading,
      dayOfWeek: ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'][dow]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ruta para obtener Daf Yomi
router.get('/dafyomi', (req, res) => {
  try {
    const dt = new Date();
    const hd = new HDate(dt);
    const dafYomi = new DafYomi(dt);
    
    res.json({
      date: dt.toLocaleDateString(),
      hebrewDate: hd.toString(),
      dafYomi: {
        english: dafYomi.render('en'),
        hebrew: dafYomi.render('he'),
        tractate: dafYomi.getName(),
        page: dafYomi.getBlatt()
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ruta para obtener estudios de Rambam
router.get('/rambam', (req, res) => {
  try {
    const dt = new Date();
    const hd = new HDate(dt);
    
    const rambam1 = DailyLearning.lookup('rambam1', hd);
    const rambam3 = DailyLearning.lookup('rambam3', hd);
    const seferHaMitzvot = DailyLearning.lookup('seferHaMitzvot', hd);
    
    res.json({
      date: dt.toLocaleDateString(),
      hebrewDate: hd.toString(),
      rambam1: rambam1 ? rambam1.render('en') : 'No disponible',
      rambam3: rambam3 ? rambam3.render('en') : 'No disponible',
      seferHaMitzvot: seferHaMitzvot ? seferHaMitzvot.render('en') : 'No disponible'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ruta para obtener Tehilim diarios
router.get('/tehilim', (req, res) => {
  try {
    const dt = new Date();
    const hd = new HDate(dt);
    const psalms = DailyLearning.lookup('psalms', hd);
    
    res.json({
      date: dt.toLocaleDateString(),
      hebrewDate: hd.toString(),
      psalms: psalms ? psalms.render('en') : 'No hay Tehilim asignado para hoy'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
