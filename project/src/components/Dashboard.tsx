import React, { useState } from 'react';
import TimeRecords from './TimeRecords';
import { Home } from 'lucide-react';

// Tipagem das props
interface DashboardProps {
  user: { name: string }; 
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Dados de exemplo para o colaborador
  const userStats = {
    horasTrabalhadasHoje: '8h 15m',
    horasTrabalhadasSemana: '42h 30m',
    horasTrabalhadasMes: '168h 45m',
    diasPresentes: 22,
    diasAusentes: 2,
    pontualidade: '96%'
  };

  const recentRecords = [
    { date: '04/09/2025', entries: ['08:13'] },
    { date: '03/09/2025', entries: ['08:12', '12:16', '13:53', '18:28'] },
    { date: '02/09/2025', entries: ['08:06', '12:06', '13:51', '18:32'] },
    { date: '01/09/2025', entries: ['08:10', '10:49', '12:48', '18:29'] },
  ];

  return (
    <div className="dashboard">
      {/* Mobile Header */}
      <div className="mobile-header">
        <button 
          className="mobile-menu-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </button>
        <div className="mobile-title">PontoByte</div>
        <div></div>
      </div>

      {/* Mobile Overlay */}
      <div 
        className={`mobile-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={() => setSidebarOpen(false)}
      ></div>

      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <img src="/src/assets/Logo-Alien.png" alt="AlienByte" className="sidebar-logo-img" />
            <span>PontoByte</span>
          </div>
        </div>
        
        <ul className="sidebar-menu">
          <li className="sidebar-item">
            <a href="#" className={`sidebar-link ${activeTab === 'home' ? 'active' : ''}`} onClick={() => { setActiveTab('home'); setSidebarOpen(false); }}>
              <Home size={22} className="sidebar-icon" />
              <span>Home</span>
            </a>
          </li>
          
          <li className="sidebar-item">
            <a 
              href="#" 
              className={`sidebar-link ${activeTab === 'records' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('records');
                setSidebarOpen(false);
              }}
            >
              <span className="sidebar-icon">📊</span>
              Meus Registros
            </a>
          </li>
          <li className="sidebar-item">
            <a 
              href="#" 
              className={`sidebar-link ${activeTab === 'reports' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('reports');
                setSidebarOpen(false);
              }}
            >
              <span className="sidebar-icon">📋</span>
              Relatórios
            </a>
          </li>
        </ul>

        <div className="sidebar-footer">
          <button className="logout-button" onClick={onLogout}>
            Sair
          </button>
        </div>
      </div>

      <div className="main-content">
        {activeTab === 'overview' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Olá, {user.name}!</h1>
              <p className="page-subtitle">Acompanhe seu registro de ponto e estatísticas</p>
            </div>

            <div className="dashboard-cards">
              <div className="dashboard-card">
                <div className="card-header">
                  <div className="card-icon presence">⏱️</div>
                </div>
                <div className="card-title">Horas Hoje</div>
                <div className="card-value">{userStats.horasTrabalhadasHoje}</div>
                <div className="card-subtitle">Trabalhadas hoje</div>
              </div>

              <div className="dashboard-card">
                <div className="card-header">
                  <div className="card-icon devices">📅</div>
                </div>
                <div className="card-title">Esta Semana</div>
                <div className="card-value">{userStats.horasTrabalhadasSemana}</div>
                <div className="card-subtitle">Horas trabalhadas</div>
              </div>

              <div className="dashboard-card">
                <div className="card-header">
                  <div className="card-icon reports">📈</div>
                </div>
                <div className="card-title">Este Mês</div>
                <div className="card-value">{userStats.horasTrabalhadasMes}</div>
                <div className="card-subtitle">Total mensal</div>
              </div>

              <div className="dashboard-card">
                <div className="card-header">
                  <div className="card-icon presence">🎯</div>
                </div>
                <div className="card-title">Pontualidade</div>
                <div className="card-value">{userStats.pontualidade}</div>
                <div className="card-subtitle">Média mensal</div>
              </div>
            </div>

            <div className="table-container">
              <div className="table-header">
                <h2 className="table-title">Registros Recentes</h2>
                <button 
                  className="filter-button"
                  onClick={() => {
                    setActiveTab('records');
                    setSidebarOpen(false);
                  }}
                >
                  Ver Todos →
                </button>
              </div>
              
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Registros</th>
                    <th>Total Horas</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentRecords.map((record, index) => (
                    <tr key={index}>
                      <td>{record.date}</td>
                      <td>{record.entries.join(' • ')}</td>
                      <td>
                        {record.entries.length >= 4 ? '8h 15m' : 
                         record.entries.length === 1 ? 'Em andamento' : 'Incompleto'}
                      </td>
                      <td>
                        <span className={`status-badge ${record.entries.length >= 4 ? 'presente' : 'entrada'}`}>
                          {record.entries.length >= 4 ? 'Completo' : 'Parcial'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab == 'records' && (
          <TimeRecords user={user} />
        )}

        {activeTab === 'reports' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Relatórios</h1>
              <p className="page-subtitle">Exporte seus registros de ponto</p>
            </div>

            <div className="table-container">
              <div className="table-header">
                <h2 className="table-title">Exportar Relatórios</h2>
                <div className="filters">
                  <input type="date" className="filter-input" defaultValue="2025-09-01" />
                  <input type="date" className="filter-input" defaultValue="2025-09-04" />
                  <button className="export-button">📄 Exportar PDF</button>
                  <button className="export-button secondary">📊 Exportar CSV</button>
                </div>
              </div>

              <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>📊</div>
                <h3 style={{ marginBottom: '10px', color: '#080f15' }}>Selecione o período</h3>
                <p>Escolha as datas acima e clique em exportar para gerar seus relatórios</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;