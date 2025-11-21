import React, { useState } from 'react';
import EmployeeRecords from './EmployeeRecords';
import AdminHome from './AdminHome';
import { Home, User, Users, UserMinus, UserPlus, Smartphone, Calendar, ListChecks, BarChart2, Bell, Info, UploadCloud, CheckCircle2 } from 'lucide-react';

// Tipagem das props
interface AdminDashboardProps {
  user: { name: string };
  onLogout: () => void;
}

const initialRegisterForm = {
  name: '',
  email: '',
  cpf: '',
  senha: '',
  image: null as File | null,
};

type RegisterFormState = typeof initialRegisterForm;
type RegisterField = keyof RegisterFormState;

const quickFaceTips = [
  'Use iluminação frontal suave',
  'Mantenha o rosto centralizado',
  'Evite acessórios que cubram o rosto',
  'Olhe diretamente para a câmera',
];

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [registerForm, setRegisterForm] = useState<RegisterFormState>(initialRegisterForm);
  const [formErrors, setFormErrors] = useState<Partial<Record<RegisterField, string>>>({});
  const [registerStatus, setRegisterStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);

  const formatCpf = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    const parts = [];
    if (digits.length > 0) parts.push(digits.slice(0, 3));
    if (digits.length >= 4) parts.push(digits.slice(3, 6));
    if (digits.length >= 7) parts.push(digits.slice(6, 9));
    const suffix = digits.length >= 10 ? digits.slice(9, 11) : '';
    return [
      parts[0] || '',
      parts[1] ? `.${parts[1]}` : '',
      parts[2] ? `.${parts[2]}` : '',
      suffix ? `-${suffix}` : ''
    ].join('');
  };

  const validateField = (field: RegisterField, value: RegisterFormState[RegisterField]) => {
    switch (field) {
      case 'name':
        if (!value || !(value as string).trim()) return 'Informe o nome completo.';
        if ((value as string).trim().length < 3) return 'Use pelo menos 3 caracteres.';
        return '';
      case 'email':
        if (!value) return 'Informe o email corporativo.';
        if (!/^\S+@\S+\.\S+$/.test(value as string)) return 'Formato de email inválido.';
        return '';
      case 'cpf':
        if (!value) return 'CPF é obrigatório.';
        if ((value as string).replace(/\D/g, '').length !== 11) return 'Digite os 11 dígitos do CPF.';
        return '';
      case 'senha':
        if (!value) return 'Defina uma senha provisória.';
        if ((value as string).length < 6) return 'Use ao menos 6 caracteres.';
        return '';
      case 'image':
        if (!value) return 'Selecione uma foto nítida do rosto.';
        const file = value as File;
        if (file.size > 5 * 1024 * 1024) return 'A imagem deve ter no máximo 5MB.';
        return '';
      default:
        return '';
    }
  };

  const handleRegisterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name } = event.target;
    let { value } = event.target;
    const fieldName = name as RegisterField;

    if (fieldName === 'cpf') {
      value = formatCpf(value);
    }

    setRegisterForm((prev) => ({ ...prev, [fieldName]: value }));
    setFormErrors((prev) => ({ ...prev, [fieldName]: validateField(fieldName, value) }));
  };

  const handleRegisterBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    const fieldName = event.target.name as RegisterField;
    setFormErrors((prev) => ({ ...prev, [fieldName]: validateField(fieldName, registerForm[fieldName]) }));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    event.target.value = '';
    setRegisterForm((prev) => ({ ...prev, image: file }));
    setFormErrors((prev) => ({ ...prev, image: validateField('image', file) }));
  };

  const handleResetForm = () => {
    setRegisterForm(initialRegisterForm);
    setFormErrors({});
    setRegisterStatus(null);
  };

  const validateForm = () => {
    const fields: RegisterField[] = ['name', 'email', 'cpf', 'senha', 'image'];
    const newErrors: Partial<Record<RegisterField, string>> = {};
    fields.forEach((field) => {
      const error = validateField(field, registerForm[field]);
      if (error) {
        newErrors[field] = error;
      }
    });
    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegisterSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) {
      setRegisterStatus({ type: 'error', message: 'Revise os campos destacados antes de continuar.' });
      return;
    }

    try {
      setIsRegistering(true);
      setRegisterStatus(null);

      const formData = new FormData();
      formData.append('name', registerForm.name.trim());
      formData.append('email', registerForm.email.trim());
      formData.append('cpf', registerForm.cpf.replace(/\D/g, ''));
      formData.append('senha', registerForm.senha);
      if (registerForm.image) {
        formData.append('image', registerForm.image);
      }

      const response = await fetch('/api/face/register-face', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Falha ao registrar rosto');
      }

      setRegisterStatus({ type: 'success', message: result.message || 'Pessoa cadastrada com sucesso!' });
      setRegisterForm(initialRegisterForm);
      setFormErrors({});
    } catch (error) {
      console.error(error);
      setRegisterStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Erro inesperado ao registrar rosto.',
      });
    } finally {
      setIsRegistering(false);
    }
  };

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
              <h1 className="page-title">Gestão de Contas</h1>
              <p className="page-subtitle">Cadastrar colaboradores e configurar reconhecimento facial</p>
            </div>

            <div className="contas-container">
              <div className="contas-grid">
                {/* Formulário Principal */}
                <div className="form-section">
                  <div className="form-header">
                    <div className="form-header-content">
                      <UserPlus size={24} className="form-icon" />
                      <div>
                        <h2 className="form-title">Novo Colaborador</h2>
                        <p className="form-description">Preencha os dados para ativar o reconhecimento facial</p>
                      </div>
                    </div>
                    <div className={`status-indicator ${isRegistering ? 'processing' : Object.values(formErrors).some(Boolean) ? 'warning' : 'ready'}`}>
                      <div className="status-dot"></div>
                      <span className="status-text">
                        {isRegistering ? 'Processando...' : Object.values(formErrors).some(Boolean) ? 'Revisar campos' : 'Pronto'}
                      </span>
                    </div>
                  </div>

                  <form onSubmit={handleRegisterSubmit} className="register-form" noValidate>
                    <div className="form-row">
                      <div className={`input-group ${formErrors.name ? 'error' : ''}`}>
                        <label className="input-label">
                          Nome completo <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={registerForm.name}
                          onChange={handleRegisterChange}
                          onBlur={handleRegisterBlur}
                          className="form-input"
                          placeholder="Ex.: João Silva Santos"
                          autoComplete="off"
                        />
                        <span className="input-hint">Nome conforme documento de identidade</span>
                        {formErrors.name && <span className="error-message">{formErrors.name}</span>}
                      </div>

                      <div className={`input-group ${formErrors.email ? 'error' : ''}`}>
                        <label className="input-label">
                          Email corporativo <span className="required">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={registerForm.email}
                          onChange={handleRegisterChange}
                          onBlur={handleRegisterBlur}
                          className="form-input"
                          placeholder="joao.silva@empresa.com"
                          autoComplete="off"
                        />
                        <span className="input-hint">Email ativo da organização</span>
                        {formErrors.email && <span className="error-message">{formErrors.email}</span>}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className={`input-group ${formErrors.cpf ? 'error' : ''}`}>
                        <label className="input-label">
                          CPF <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          name="cpf"
                          inputMode="numeric"
                          value={registerForm.cpf}
                          onChange={handleRegisterChange}
                          onBlur={handleRegisterBlur}
                          className="form-input"
                          placeholder="000.000.000-00"
                        />
                        <span className="input-hint">Documento válido brasileiro</span>
                        {formErrors.cpf && <span className="error-message">{formErrors.cpf}</span>}
                      </div>

                      <div className={`input-group ${formErrors.senha ? 'error' : ''}`}>
                        <label className="input-label">
                          Senha temporária <span className="required">*</span>
                        </label>
                        <input
                          type="password"
                          name="senha"
                          value={registerForm.senha}
                          onChange={handleRegisterChange}
                          onBlur={handleRegisterBlur}
                          className="form-input"
                          placeholder="Mínimo 6 caracteres"
                          autoComplete="new-password"
                        />
                        <span className="input-hint">Colaborador deve alterar no primeiro acesso</span>
                        {formErrors.senha && <span className="error-message">{formErrors.senha}</span>}
                      </div>
                    </div>

                    <div className={`input-group upload-group ${formErrors.image ? 'error' : ''}`}>
                      <label className="input-label">
                        Foto facial <span className="required">*</span>
                      </label>
                      <div className="upload-container">
                        <input
                          id="face-upload"
                          type="file"
                          accept="image/png,image/jpeg,image/jpg"
                          onChange={handleFileChange}
                          className="upload-input"
                        />
                        <label htmlFor="face-upload" className={`upload-area ${registerForm.image ? 'has-file' : ''}`}>
                          <div className="upload-content">
                            {registerForm.image ? (
                              <>
                                <CheckCircle2 size={32} className="upload-success-icon" />
                                <div className="upload-file-info">
                                  <strong>{registerForm.image.name}</strong>
                                  <span>{(registerForm.image.size / 1024).toFixed(0)} KB • {registerForm.image.type.split('/')[1].toUpperCase()}</span>
                                </div>
                              </>
                            ) : (
                              <>
                                <UploadCloud size={32} className="upload-icon" />
                                <div className="upload-text">
                                  <strong>Clique para selecionar ou arraste aqui</strong>
                                  <span>PNG, JPG ou JPEG até 5MB</span>
                                </div>
                              </>
                            )}
                          </div>
                        </label>
                      </div>
                      {formErrors.image && <span className="error-message">{formErrors.image}</span>}
                    </div>

                    {registerStatus && (
                      <div className={`form-status ${registerStatus.type}`}>
                        <div className="status-content">
                          {registerStatus.type === 'success' ? (
                            <CheckCircle2 size={20} className="status-icon" />
                          ) : (
                            <Info size={20} className="status-icon" />
                          )}
                          <span>{registerStatus.message}</span>
                        </div>
                      </div>
                    )}

                    <div className="form-actions">
                      <button 
                        type="button" 
                        className="btn-secondary" 
                        onClick={handleResetForm} 
                        disabled={isRegistering}
                      >
                        Limpar formulário
                      </button>
                      <button 
                        type="submit" 
                        className="btn-primary" 
                        disabled={isRegistering}
                      >
                        {isRegistering ? (
                          <>
                            <div className="btn-spinner"></div>
                            Cadastrando...
                          </>
                        ) : (
                          <>
                            <UserPlus size={18} />
                            Cadastrar colaborador
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Painel de Orientações */}
                <div className="guidelines-section">
                  <div className="guidelines-card">
                    <div className="guidelines-header">
                      <Smartphone size={24} className="guidelines-icon" />
                      <h3>Orientações para Foto</h3>
                    </div>
                    
                    <div className="guidelines-content">
                      <p className="guidelines-intro">
                        Para garantir o melhor reconhecimento facial, siga estas recomendações:
                      </p>
                      
                      <ul className="guidelines-list">
                        {quickFaceTips.map((tip, index) => (
                          <li key={index} className="guideline-item">
                            <CheckCircle2 size={16} className="guideline-check" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="info-card">
                    <div className="info-header">
                      <Info size={20} className="info-icon" />
                      <h4>Processo de Cadastro</h4>
                    </div>
                    <div className="info-content">
                      <div className="process-step">
                        <span className="step-number">1</span>
                        <span>Dados são validados em tempo real</span>
                      </div>
                      <div className="process-step">
                        <span className="step-number">2</span>
                        <span>Foto é processada pelo sistema de IA</span>
                      </div>
                      <div className="process-step">
                        <span className="step-number">3</span>
                        <span>Perfil facial é criado e armazenado</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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