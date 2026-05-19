import React from 'react';
import './InfoCard.css';

/**
 * Componente genérico tipo tarjeta para mostrar información de entidades (Rutas, Repartidores, Productos)
 * @param {string} title - El título principal de la tarjeta.
 * @param {string} subtitle - Subtítulo o información secundaria.
 * @param {React.ReactNode} action - Componente o botón de acción (opcional).
 * @param {React.ReactNode} children - Contenido adicional de la tarjeta.
 */
const InfoCard = ({ title, subtitle, action, children }) => {
  return (
    <div className="info-card">
      <div className="info-card__header">
        <div>
          <h3 className="info-card__title">{title}</h3>
          {subtitle && <p className="info-card__subtitle">{subtitle}</p>}
        </div>
        {action && <div className="info-card__action">{action}</div>}
      </div>
      <div className="info-card__content">
        {children}
      </div>
    </div>
  );
};

export default InfoCard;
