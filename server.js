import express from 'express';
import zmanimRoutes from './routes/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use('/api', zmanimRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
  console.log(`🚀 Prueba la API en:`);
  console.log(`   http://localhost:${PORT}/api`);
  console.log(`   http://localhost:${PORT}/api/zmanim?city=Jerusalem`);
  console.log(`   http://localhost:${PORT}/api/parasha`);
  console.log(`   http://localhost:${PORT}/api/dafyomi`);
  console.log(`   http://localhost:${PORT}/api/rambam`);
  console.log(`   http://localhost:${PORT}/api/tehilim`);
});
