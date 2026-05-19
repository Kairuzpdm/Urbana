const express = require('express');
const cors = require('cors');
require('dotenv').config();
const routeRoutes = require('./routes/routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/routes', routeRoutes);

app.get('/', (req, res) => {
  res.send('API de Logística Urbana funcionando');
});

// Start server
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
