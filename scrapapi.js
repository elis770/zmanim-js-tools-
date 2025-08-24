// const axios = require('axios');
// const cheerio = require('cheerio');
// const fs = require('fs');
// const path = require('path');

// const baseUrl = 'https://www.chabad.org.il/Lessons/Yom.asp?CategoryID=175&DateParam= ';
// const outputDir = 'articulos';

// // Crear directorio si no existe
// if (!fs.existsSync(outputDir)) {
//     fs.mkdirSync(outputDir);
// }

// async function scrapeAndSaveArticles(start, end) {
//     for (let i = start; i <= end; i++) {
//         const url = `${baseUrl}${i}`;
//         try {
//             const response = await axios.get(url, {
//                 headers: {
//                     'User-Agent': 'Mozilla/5.0'
//                 }
//             });

//             const $ = cheerio.load(response.data);

//             // Aquí seleccionas el contenedor principal del texto del artículo
//             // Cambia '.content' por el selector real que encuentres en la página
//             let textContent = $('.content').text().trim();

//             if (!textContent) {
//                 textContent = $('article').text().trim(); // fallback
//             }

//             if (textContent) {
//                 const folderPath = path.join(outputDir, i.toString());
//                 if (!fs.existsSync(folderPath)) {
//                     fs.mkdirSync(folderPath);
//                 }

//                 const filePath = path.join(folderPath, 'texto.txt');
//                 fs.writeFileSync(filePath, textContent, 'utf8');
//                 console.log(`✅ Texto guardado: ${filePath}`);
//             } else {
//                 console.log(`⚪ Sin contenido de texto extraído: ${url}`);
//             }

//         } catch (error) {
//             console.error(`❌ Error descargando ${url}:`, error.message);
//         }

//         // Espera 2 segundos entre solicitudes
//         await new Promise(resolve => setTimeout(resolve, 2000));
//     }
// }

// scrapeAndSaveArticles(0, 201);

const axios = require('axios');
const fs = require('fs');
const path = require('path');

const baseUrl = 'https://www.chabad.org.il/Lessons/Yom.asp?CategoryID=175&DateParam= ';
const outputDir = 'articulos';

// Crear directorio si no existe
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

async function scrapeAndSaveArticles(start, end) {
    for (let i = start; i <= end; i++) {
        const url = `${baseUrl}${i}`;
        try {
            const response = await axios.get(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                }
            });

            // Crear carpeta para cada número si no existe
            const folderPath = path.join(outputDir, i.toString());
            if (!fs.existsSync(folderPath)) {
                fs.mkdirSync(folderPath);
            }

            // Guardar el HTML en index.html dentro de esa carpeta
            const filePath = path.join(folderPath, 'index.html');
            fs.writeFileSync(filePath, response.data, 'utf8');
            console.log(`✅ Guardado: ${filePath}`);

        } catch (error) {
            console.error(`❌ Error descargando ${url}:`, error.message);
        }

        // Pausa entre solicitudes para evitar bloqueos
        await new Promise(resolve => setTimeout(resolve, 2000));
    }
}

// Ejecutar desde 0 hasta 201
scrapeAndSaveArticles(0, 201);