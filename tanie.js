const estudio = 15;

/*
Significado de algunos valores de order:

order 1  = Tanakh (Biblia Hebrea)
order 2  = Tanakh (continuación de textos)
order 3  = Talmud (daf yomi)
order 6  = Halakhah (Rambam 1)
order 7  = Halakhah (Rambam 3)
order 15 = Chasidut (Tanya)
*/

const options = { method: 'GET', headers: { accept: 'application/json' } };

async function getCalendarItemsByDate(date = new Date(), order = null) {
  try {
    // Convertimos la fecha a formato YYYY-MM-DD
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0'); // Enero es 0
    const dd = String(date.getDate()).padStart(2, '0');
    const formattedDate = `${yyyy}-${mm}-${dd}`;

    // Llamamos a la API
    const response = await fetch('https://www.sefaria.org/api/calendars', options);
    const data = await response.json();

    // Filtramos por fecha
    if (data.date !== formattedDate) {
      console.warn(`No hay datos para la fecha ${formattedDate}`);
      return [];
    }

    // Filtramos por order si se pasó
    let items = data.calendar_items;
    if (order !== null) {
      items = items.filter(item => item.order === order);
    }

    return items;
  } catch (err) {
    console.error(err);
    return [];
  }
}

// Ejemplo de uso
(async () => {
  const today = new Date(); // o new Date('2025-08-28')
  const order = estudio;
  const items = await getCalendarItemsByDate(today, order);
  console.log(items);
})();