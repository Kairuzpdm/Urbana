import React, { useState } from 'react';
import './LegacyRouteManager.css';

// DATOS MOCK
const initialRoutes = [
  { id: 1, name: 'Ruta Zona Norte', d: 'Carlos Lopez', status: 1, c: { lat: -17.38, lng: -66.15 }, dist: 12.5 },
  { id: 2, name: 'Ruta Centro', d: 'Maria Gomez', status: 2, c: { lat: -17.39, lng: -66.16 }, dist: 5.2 },
  { id: 3, name: 'Ruta Sur', d: 'Juan Perez', status: 0, c: { lat: -17.41, lng: -66.14 }, dist: 8.9 },
];

/**
 * Componente Monolítico y Acoplado (Ejemplo de Deuda Técnica)
 * Problemas:
 * - Números mágicos para estados (0, 1, 2)
 * - Nombres de variables poco descriptivos (d, c, dist)
 * - Lógica de renderizado anidada y compleja
 * - No reutiliza componentes
 */
const LegacyRouteManager = () => {
  const [routes, setRoutes] = useState(initialRoutes);

  return (
    <div className="legacy-container">
      <h2>Gestión de Rutas (Legacy)</h2>
      <div className="legacy-list">
        {routes.map((r) => {
          // Lógica de colores mezclada con la vista (Deuda técnica)
          let badgeColor = '';
          let badgeText = '';
          
          // Uso de números mágicos
          if (r.status === 0) {
            badgeColor = 'grey';
            badgeText = 'Pendiente';
          } else if (r.status === 1) {
            badgeColor = 'blue';
            badgeText = 'En Camino';
          } else if (r.status === 2) {
            badgeColor = 'green';
            badgeText = 'Completado';
          }

          // Lógica condicional compleja para mostrar distancia solo si es válida
          let isDistanceValid = false;
          if (r.dist != null && typeof r.dist === 'number' && r.dist > 0) {
            isDistanceValid = true;
          }

          return (
            <div key={r.id} className="legacy-item">
              <div className="legacy-header">
                <h3>{r.name}</h3>
                <span style={{ backgroundColor: badgeColor, color: 'white', padding: '5px', borderRadius: '5px' }}>
                  {badgeText}
                </span>
              </div>
              <div className="legacy-body">
                <p>Repartidor: <strong>{r.d}</strong></p>
                <p>
                  Coordenadas: {r.c.lat}, {r.c.lng}
                </p>
                {isDistanceValid && (
                  <p>Distancia: {r.dist} km</p>
                )}
              </div>
              <button className="legacy-btn" onClick={() => alert('Ver detalles')}>Ver detalles</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LegacyRouteManager;
