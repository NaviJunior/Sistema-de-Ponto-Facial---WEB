import React from 'react';

interface AdminHomeProps {
  setActiveTab: (tab: string) => void;
  setSidebarOpen: (open: boolean) => void;
}


const AdminHome: React.FC<AdminHomeProps> = ({ setActiveTab, setSidebarOpen }) => {
  const handleCardClick = (tab: string) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Dashboard Administrativo</h1>
        <p className="page-subtitle">Visão geral do sistema de ponto</p>
      </div>

      <div className="home-cards-grid">
        <div 
          className="home-card" 
          onClick={() => handleCardClick('lista-presenca')}
        >
          <div className="home-card-icon absence-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.58L19 8l-9 9z" fill="currentColor"/>
            </svg>
          </div>
          <div className="home-card-content">
            <h3 className="home-card-title">Ausência</h3>
          </div>
          <div className="home-card-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" fill="currentColor"/>
            </svg>
          </div>
        </div>

        <div 
          className="home-card" 
          onClick={() => handleCardClick('lista-presenca')}
        >
          <div className="home-card-icon presence-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div className="home-card-content">
            <h3 className="home-card-title">Presença</h3>
          </div>
          <div className="home-card-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" fill="currentColor"/>
            </svg>
          </div>
        </div>

        <div 
          className="home-card" 
          onClick={() => handleCardClick('equipes')}
        >
          <div className="home-card-icon devices-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M7 20h10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 16v4" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="home-card-content">
            <h3 className="home-card-title">Status dos</h3>
            <h3 className="home-card-title">dispositivos</h3>
          </div>
          <div className="home-card-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" fill="currentColor"/>
            </svg>
          </div>
        </div>

        <div 
          className="home-card" 
          onClick={() => handleCardClick('records')}
        >
          <div className="home-card-icon inconsistent-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <div className="home-card-content">
            <h3 className="home-card-title">Registros</h3>
            <h3 className="home-card-title">inconsistentes</h3>
          </div>
          <div className="home-card-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" fill="currentColor"/>
            </svg>
          </div>
        </div>

        <div 
          className="home-card" 
          onClick={() => handleCardClick('eventos')}
        >
          <div className="home-card-icon performance-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M7 12l3-3 4 4 5-5" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div className="home-card-content">
            <h3 className="home-card-title">Performance</h3>
            <h3 className="home-card-title">dos dispositivos</h3>
          </div>
          <div className="home-card-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminHome;