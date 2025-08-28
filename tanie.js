fetch('https://www.sefaria.org/api/calendars/tanya?date=2025-08-28')
  .then(response => response.json())
  .then(data => {
    console.log('Estudio de Tanya para el 28 de agosto de 2025:', data);
  })
  .catch(error => {
    console.error('Error al obtener el estudio de Tanya:', error);
  });