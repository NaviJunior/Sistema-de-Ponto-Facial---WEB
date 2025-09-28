# Sistema de Ponto Facial - FaceTime Pro

Sistema web para consulta de registros de ponto com reconhecimento facial.

## Estrutura do Projeto

- `src/App.tsx` - Componente principal da aplicação
- `src/App.css` - Estilos principais do sistema
- `src/index.css` - Reset CSS e estilos base
- `src/components/` - Componentes React
  - `Login.tsx` - Tela de login
  - `Dashboard.tsx` - Dashboard do colaborador
  - `AdminDashboard.tsx` - Dashboard do administrador
  - `TimeRecords.tsx` - Registros de ponto do colaborador
  - `EmployeeRecords.tsx` - Registros por funcionário (admin)

## Credenciais de Teste

**Administrador:**
- Email: admin@byte.com
- Senha: admin123

**Funcionário:**
- Email: funcionario@byte.com
- Senha: func123

## Personalização de Estilos

Todos os estilos estão em CSS puro nos arquivos:
- `src/App.css` - Estilos principais do sistema
- `src/index.css` - Reset e estilos base

Você pode modificar livremente estes arquivos para personalizar:
- Cores do sistema
- Tipografia
- Layout e espaçamentos
- Animações e transições
- Responsividade

## Como Executar

```bash
npm install
npm run dev
```

O projeto estará disponível em `http://localhost:5173`