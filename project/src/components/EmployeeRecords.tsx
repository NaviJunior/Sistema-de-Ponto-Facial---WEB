import React, { useState } from 'react';

const EmployeeRecords = () => {
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [startDate, setStartDate] = useState('2025-09-01');
  const [endDate, setEndDate] = useState('2025-09-04');

  const employees = [
    { id: 1, name: 'Ivan Junior', matricula: '101013' },
    { id: 2, name: 'Maria Santos', matricula: '101014' },
    { id: 3, name: 'Pedro Costa', matricula: '101015' },
    { id: 4, name: 'Ana Oliveira', matricula: '101016' }
  ];

  const allRecords = [
    {
      employee: 'Ivan Junior',
      matricula: '101013',
      date: '04/09/2025',
      entries: ['08:13'],
      totalHours: 'Em andamento'
    },
    {
      employee: 'João Silva',
      matricula: '101013',
      date: '03/09/2025',
      entries: ['08:12', '12:16', '13:53', '18:28'],
      totalHours: '8h 23m'
    },
    {
      employee: 'Maria Santos',
      matricula: '101014',
      date: '04/09/2025',
      entries: ['08:30', '12:30', '14:00', '18:15'],
      totalHours: '8h 15m'
    },
    {
      employee: 'Maria Santos',
      matricula: '101014',
      date: '03/09/2025',
      entries: ['08:25', '12:25', '13:55', '18:20'],
      totalHours: '8h 25m'
    },
    {
      employee: 'Pedro Costa',
      matricula: '101015',
      date: '03/09/2025',
      entries: ['09:00', '12:00', '14:30', '19:00'],
      totalHours: '8h 30m'
    },
    {
      employee: 'Ana Oliveira',
      matricula: '101016',
      date: '04/09/2025',
      entries: ['09:00'],
      totalHours: 'Em andamento'
    }
  ];

  const filteredRecords = selectedEmployee 
    ? allRecords.filter(record => record.employee === selectedEmployee)
    : allRecords;

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Registros por Pessoa</h1>
        <p className="page-subtitle">Consulte os registros individuais dos funcionários</p>
      </div>

      <div className="table-container">
        <div className="table-header">
          <h2 className="table-title">Filtros de Consulta</h2>
          <button className="export-button">
            📊 Exportar relatório
          </button>
        </div>

        <div className="filters" style={{ padding: '20px', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', minWidth: '150px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600' }}>Início:</label>
            <input 
              type="date" 
              className="filter-input" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', minWidth: '150px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600' }}>Término:</label>
            <input 
              type="date" 
              className="filter-input" 
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', minWidth: '200px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600' }}>Pessoa/CPF:</label>
            <select 
              className="filter-select" 
              style={{ minWidth: '250px' }}
              value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
            >
              <option value="">Todos os funcionários</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.name}>
                  {emp.name} ({emp.matricula})
                </option>
              ))}
            </select>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', minWidth: '180px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600' }}>Exibir inativos:</label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" />
              <span style={{ fontSize: '14px' }}>Incluir funcionários inativos</span>
            </label>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'end' }}>
            <button className="filter-button">
              🔍︎ Consultar
            </button>
          </div>
        </div>
      </div>

      {selectedEmployee && (
        <div className="table-container">
          <div className="table-header">
            <h2 className="table-title">Informações do Funcionário</h2>
          </div>
          
          <div style={{ padding: '20px' }}>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '20px', 
              marginBottom: '20px' 
            }}>
              <div>
                <strong>Nome:</strong> {selectedEmployee}
              </div>
              <div>
                <strong>Matrícula:</strong> {employees.find(e => e.name === selectedEmployee)?.matricula}
              </div>
              <div>
                <strong>Líder(es):</strong> -
              </div>
              <div>
                <strong>Tipo de funcionário:</strong> Regular
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="table-container">
        <div className="table-header">
          <h2 className="table-title">Registros</h2>
          <span style={{ color: '#666', fontSize: '14px' }}>
            {filteredRecords.length} registro(s) encontrado(s)
          </span>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Funcionário</th>
              <th>Matrícula</th>
              <th>Registros</th>
              <th>Total Horas</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record, index) => (
              <tr key={index}>
                <td>{record.date}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div className="employee-avatar" style={{ width: '30px', height: '30px', fontSize: '12px' }}>
                      {record.employee.charAt(0)}
                    </div>
                    {record.employee}
                  </div>
                </td>
                <td>{record.matricula}</td>
                <td>
                  <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    {record.entries.map((entry, entryIndex) => (
                      <span key={entryIndex} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {entry}
                        <span style={{ fontSize: '12px' }}></span>
                      </span>
                    ))}
                  </div>
                </td>
                <td>
                  <span style={{ fontWeight: '600', color: record.totalHours === 'Em andamento' ? '#f39c12' : '#156053' }}>
                    {record.totalHours}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default EmployeeRecords;