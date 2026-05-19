import React from 'react';
import './StatusBadge.css';

/**
 * Componente reutilizable para mostrar estados de diferentes entidades.
 * @param {string|number} status - El identificador del estado.
 * @param {Object} config - Configuración de mapeo de estados. Ej: { 1: { label: 'Pendiente', color: 'warning' } }
 */
const StatusBadge = ({ status, config }) => {
  const currentConfig = config[status] || { label: 'Desconocido', color: 'default' };

  return (
    <span className={`status-badge status-badge--${currentConfig.color}`}>
      {currentConfig.label}
    </span>
  );
};

export default StatusBadge;
