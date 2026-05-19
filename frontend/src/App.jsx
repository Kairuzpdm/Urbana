import React from 'react';
import RouteManager from './views/RouteManager';
import LegacyRouteManager from './views/LegacyRouteManager';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Plataforma de Logística Urbana</h1>
        <p>Línea de Producto: Gestión de Rutas</p>
      </header>

      <main className="app-main">
        <section className="demo-section">
          <div className="demo-header">
            <span className="badge-new">Refactorizado</span>
            <p>Componente utilizando InfoCard, StatusBadge y aplicando técnicas de Clean Code.</p>
          </div>
          <RouteManager />
        </section>

        <hr className="divider" />

        <section className="demo-section">
          <div className="demo-header">
            <span className="badge-legacy">Legacy (Deuda Técnica)</span>
            <p>Componente original con código monolítico y números mágicos.</p>
          </div>
          <LegacyRouteManager />
        </section>
      </main>
    </div>
  );
}

export default App;
