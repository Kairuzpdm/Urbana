import { useState, useEffect } from 'react';

/**
 * Custom hook para obtener y rastrear la geolocalización del dispositivo.
 * @returns {Object} { location, error, loading }
 */
const useGeolocation = () => {
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('La geolocalización no es soportada por tu navegador');
      setLoading(false);
      return;
    }

    const success = (position) => {
      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
      setLoading(false);
    };

    const handleError = (error) => {
      setError(error.message);
      setLoading(false);
    };

    // Obtenemos la posición actual
    navigator.geolocation.getCurrentPosition(success, handleError);

    // Rastreamos los cambios
    const watchId = navigator.geolocation.watchPosition(success, handleError);

    // Limpiamos el watcher cuando el componente se desmonta
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return { location, error, loading };
};

export default useGeolocation;
