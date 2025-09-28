import React, { useState } from 'react';
import EmployeeRecords from './EmployeeRecords';
import AdminHome from './AdminHome';
import { Home, User, Users, UserMinus, UserPlus, Smartphone, Calendar, ListChecks, BarChart2, Bell } from 'lucide-react';

// Tipagem das props
interface AdminDashboardProps {
  user: { name: string };
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Dados de exemplo para administrador
  const adminStats = {
    totalFuncionarios: 45,
    presentesHoje: 38,
    ausentesHoje: 7,
    horasTrabalhadasTotal: '1,840h'
  };

  const employees = [
    {
      id: 1,
      name: 'Ivan Junior',
      email: 'ivan@byte.com',
      department: 'TI',
      horasHoje: '8h 15m',
      horasMes: '168h',
      status: 'presente',
      ultimoRegistro: '08:15'
    },
    {
      id: 2,
      name: 'Maria Santos',
      email: 'maria@byte.com',
      department: 'RH',
      horasHoje: '7h 45m',
      horasMes: '165h',
      status: 'presente',
      ultimoRegistro: '08:30'
    },
    {
      id: 3,
      name: 'Pedro Costa',
      email: 'pedro@byte.com',
      department: 'Vendas',
      horasHoje: '0h',
      horasMes: '152h',
      status: 'ausente',
      ultimoRegistro: '17:30 (ontem)'
    },
    {
      id: 4,
      name: 'Ana Oliveira',
      email: 'ana@byte.com',
      department: 'Marketing',
      horasHoje: '6h 30m',
      horasMes: '170h',
      status: 'presente',
      ultimoRegistro: '09:00'
    }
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
        <div className="mobile-title">PontoByte - Admin</div>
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
            <span>AlienByte</span>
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
            <a href="#" className={`sidebar-link ${activeTab === 'contas' ? 'active' : ''}`} onClick={() => { setActiveTab('contas'); setSidebarOpen(false); }}>
              <User size={22} className="sidebar-icon" />
              <span>Contas</span>
            </a>
          </li>

          <li className="sidebar-item">
            <a href="#" className={`sidebar-link ${activeTab === 'equipes' ? 'active' : ''}`} onClick={() => { setActiveTab('equipes'); setSidebarOpen(false); }}>
              <Users size={22} className="sidebar-icon" />
              <span>Equipes</span>
            </a>
          </li>

          <li className="sidebar-item">
            <a href="#" className={`sidebar-link ${activeTab === 'controle-pausa' ? 'active' : ''}`} onClick={() => { setActiveTab('controle-pausa'); setSidebarOpen(false); }}>
              <UserMinus size={22} className="sidebar-icon" />
              <span>Controle de Pausa</span>
            </a>
          </li>

          <li className="sidebar-item">
            <a href="#" className={`sidebar-link ${activeTab === 'eventos' ? 'active' : ''}`} onClick={() => { setActiveTab('eventos'); setSidebarOpen(false); }}>
              <Calendar size={22} className="sidebar-icon" />
              <span>Eventos</span>
            </a>
          </li>

          <li className="sidebar-item">
            <a href="#" className={`sidebar-link ${activeTab === 'lista-presenca' ? 'active' : ''}`} onClick={() => { setActiveTab('lista-presenca'); setSidebarOpen(false); }}>
              <ListChecks size={22} className="sidebar-icon" />
              <span>Lista de Presença</span>
            </a>
          </li>
          
          <li className="sidebar-item">
            <a href="#" className={`sidebar-link ${activeTab === 'records' ? 'active' : ''}`} onClick={() => { setActiveTab('records'); setSidebarOpen(false); }}>
              <BarChart2 size={22} className="sidebar-icon" />
              <span>Registros</span>
            </a>
          </li>
        </ul>

        <div className="sidebar-footer">
          <button className="logout-button" onClick={onLogout}>
            Sair
          </button>
        </div>
      </div>

      {/* Header superior */}
      <div className="top-header">
        <div className="header-right">
          <button className="notification-btn">
            <Bell size={20} className="notification-icon" />
            <span className="notification-badge">3</span>
          </button>
          <div className="user-info">
            <span className="user-name">{user.name}</span>
            <div className="user-avatar">{user.name.charAt(0)}</div>
          </div>
        </div>
      </div>

      <div className="main-content">
        {activeTab === 'home' && (
          <AdminHome setActiveTab={setActiveTab} setSidebarOpen={setSidebarOpen} />
        )}

        {activeTab === 'contas' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Contas</h1>
              <p className="page-subtitle">Gerenciar contas de usuários</p>
            </div>
            <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>👤</div>
              <h3 style={{ marginBottom: '10px', color: '#080f15' }}>Gerenciamento de Contas</h3>
              <p>Funcionalidade em desenvolvimento</p>
            </div>
          </>
        )}

        {activeTab === 'equipes' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Equipes</h1>
              <p className="page-subtitle">Gerenciar equipes e departamentos</p>
            </div>
            <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>👥</div>
              <h3 style={{ marginBottom: '10px', color: '#080f15' }}>Gerenciamento de Equipes</h3>
              <p>Funcionalidade em desenvolvimento</p>
            </div>
          </>
        )}

        {activeTab === 'controle-pausa' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Controle de Pausa</h1>
              <p className="page-subtitle">Monitorar pausas e intervalos</p>
            </div>
            <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏸️</div>
              <h3 style={{ marginBottom: '10px', color: '#080f15' }}>Controle de Pausas</h3>
              <p>Funcionalidade em desenvolvimento</p>
            </div>
          </>
        )}

        {activeTab === 'eventos' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Eventos</h1>
              <p className="page-subtitle">Gerenciar eventos e ocorrências</p>
            </div>
            <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>📅</div>
              <h3 style={{ marginBottom: '10px', color: '#080f15' }}>Gerenciamento de Eventos</h3>
              <p>Funcionalidade em desenvolvimento</p>
            </div>
          </>
        )}

        {activeTab === 'lista-presenca' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Lista de Presença</h1>
              <p className="page-subtitle">Controlar presença dos funcionários</p>
            </div>
            <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>📋</div>
              <h3 style={{ marginBottom: '10px', color: '#080f15' }}>Lista de Presença</h3>
              <p>Funcionalidade em desenvolvimento</p>
            </div>
          </>
        )}

        {activeTab === 'records' && (
          <EmployeeRecords />
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;