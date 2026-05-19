import React, { useState, useEffect } from 'react';
import InfoCard from '../components/InfoCard';
import StatusBadge from '../components/StatusBadge';

// REFACTORIZACIÓN 1: Replace Magic Number with Symbolic Constant
// Definición de constantes para los estados
export const ROUTE_STATUS = {
  PENDING: 0,
  IN_PROGRESS: 1,
  COMPLETED: 2,
};

// Configuración para el componente reutilizable StatusBadge
const statusBadgeConfig = {
  [ROUTE_STATUS.PENDING]: { label: 'Pendiente', color: 'default' },
  [ROUTE_STATUS.IN_PROGRESS]: { label: 'En Camino', color: 'info' },
  [ROUTE_STATUS.COMPLETED]: { label: 'Completado', color: 'success' },
};

/**
 * Componente Refactorizado (Ahora consume API del Backend)
 * Mejoras aplicadas:
 * - Replace Magic Number (uso de ROUTE_STATUS)
 * - Rename Variable (nombres descriptivos)
 * - Extract Component (Uso de InfoCard genérico)
 * - Decompose Conditional (Lógica extraída a isValidDistance)
 */
const RouteManager = () => {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/routes');
        if (!response.ok) throw new Error('Error al obtener rutas');
        const data = await response.json();
        setRoutes(data);
      } catch (err) {
        console.error(err);
        setError('Error al cargar datos desde el backend (asegúrate de que el servidor y XAMPP estén corriendo).');
      } finally {
        setLoading(false);
      }
    };
    fetchRoutes();
  }, []);

  // REFACTORIZACIÓN 4: Decompose Conditional
  // Se extrae la condición compleja a una función bien nombrada
  const isValidDistance = (distance) => {
    return distance != null && typeof distance === 'number' && distance > 0;
  };

  if (loading) return <p style={{ color: '#6b7280' }}>Cargando rutas desde el backend...</p>;
  if (error) return <p style={{ color: '#ef4444', padding: '1rem', backgroundColor: '#fee2e2', borderRadius: '8px' }}>{error}</p>;

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ color: '#111827', marginBottom: '1.5rem' }}>Gestión de Rutas (Refactorizado)</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
        {/* REFACTORIZACIÓN 3: Extract Component -> Uso de InfoCard */}
        {routes.map((route) => (
          <InfoCard
            key={route.id}
            title={route.name}
            subtitle={`Repartidor: ${route.driverName}`}
            action={<StatusBadge status={route.status} config={statusBadgeConfig} />}
          >
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ margin: '0 0 0.5rem 0' }}>
                <strong>Coordenadas:</strong> {route.coordinates.lat}, {route.coordinates.lng}
              </p>
              {isValidDistance(route.distanceInKm) && (
                <p style={{ margin: '0' }}>
                  <strong>Distancia:</strong> {route.distanceInKm} km
                </p>
              )}
            </div>
            
            <button 
              style={{
                background: '#4f46e5',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
              onClick={() => alert(`Ver detalles de ${route.name}`)}
            >
              Ver Detalles
            </button>
          </InfoCard>
        ))}
      </div>
    </div>
  );
};

export default RouteManager;
