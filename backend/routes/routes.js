const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Obtener todas las rutas logísticas
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM routes');
    // Transformar los datos para que coincidan con la estructura esperada por el frontend
    const formattedRoutes = rows.map(route => ({
      id: route.id,
      name: route.name,
      driverName: route.driver_name,
      status: route.status,
      coordinates: {
        lat: route.lat,
        lng: route.lng
      },
      distanceInKm: route.distance_km
    }));
    
    res.json(formattedRoutes);
  } catch (error) {
    console.error('Error al obtener las rutas:', error);
    res.status(500).json({ message: 'Error interno del servidor al obtener rutas' });
  }
});

module.exports = router;
