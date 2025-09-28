import React, { useState } from 'react';

interface User {
  email: string;
  password: string;
  role: 'admin' | 'employee';
  name: string;
  id: number;
}

interface LoginProps {
  onLogin: (user: User) => void; // agora o onLogin recebe o usuário inteiro
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Usuários pré-definidos para demonstração
  const users: User[] = [
    {
      email: 'admin@byte.com',
      password: 'admin123',
      role: 'admin',
      name: 'Administrador',
      id: 1
    },
    {
      email: 'funcionario@byte.com',
      password: 'func123',
      role: 'employee', 
      name: 'Ivan Junior',
      id: 2
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        onLogin(user);
      } else {
        setError('Email ou senha inválidos');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo">
          <img src="/src/assets/Logo-Alien.png" alt="AlienByte" className="login-logo-img" />
        </div>
        <h1 className="login-title">PontoByte</h1>
        <p className="login-subtitle">Faça login para acessar o sistema</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="password"
              placeholder="Senha"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="login-button"
            disabled={loading}
          >
            {loading ? '⏳ Entrando...' : 'Entrar'}
          </button>
          
          {error && <div className="error-message">{error}</div>}
        </form>

        <div className="credentials-info">
          <div className="credentials-title">Credenciais para teste:</div>
          <div><strong>Admin:</strong> admin@byte.com / admin123</div>
          <div><strong>Funcionário:</strong> funcionario@byte.com / func123</div>
        </div>
      </div>
    </div>
  );
};

export default Login;