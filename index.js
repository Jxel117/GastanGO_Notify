import express from 'express';
import dotenv from 'dotenv';
import notifyRoutes from './src/routes/notify.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1/notify', notifyRoutes);

app.get('/', (req, res) => {
  res.status(200).json({ 
    message: 'Microservicio GastanGO-Notify está activo.' 
  });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 [Notify MS] corriendo en http://localhost:${PORT}`);
});