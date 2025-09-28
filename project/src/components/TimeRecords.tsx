import React, { useState } from 'react';


interface User {
  email: string;
  password: string;
  role: 'admin' | 'employee';
  name: string;
  id: number;
}

interface TimeRecordsProps {
  user: User;
}

const TimeRecords: React.FC<TimeRecordsProps> = ({ user }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('mes');
  const [startDate, setStartDate] = useState('2025-09-01');
  const [endDate, setEndDate] = useState('2025-09-04');

  const records = [
    {
      date: '04/09/2025',
      entries: [
        { time: '08:13', type: 'entrada' },
      ],
      totalHours: 'Em andamento'
    },
    {
      date: '03/09/2025',
      entries: [
        { time: '08:12', type: 'entrada' },
        { time: '12:16', type: 'saida' },
        { time: '13:53', type: 'entrada' },
        { time: '18:28', type: 'saida' }
      ],
      totalHours: '8h 23m'
    },
    {
      date: '02/09/2025',
      entries: [
        { time: '08:06', type: 'entrada' },
        { time: '12:06', type: 'saida' },
        { time: '13:51', type: 'entrada' },
        { time: '18:32', type: 'saida' }
      ],
      totalHours: '8h 41m'
    },
    {
      date: '01/09/2025',
      entries: [
        { time: '08:10', type: 'entrada' },
        { time: '10:49', type: 'saida' },
        { time: '12:48', type: 'entrada' },
        { time: '18:29', type: 'saida' }
      ],
      totalHours: '8h 20m'
    }
  ];

  const handleExportPDF = () => {
    alert('Funcionalidade de exportação PDF será implementada');
  };

  const handleExportCSV = () => {
    alert('Funcionalidade de exportação CSV será implementada');
  };

  const handleSendEmail = () => {
    alert('Funcionalidade de envio por email será implementada');
  };

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Meus Registros</h1>
        <p className="page-subtitle">Acompanhe seus horários de entrada e saída</p>
      </div>

      <div className="table-container">
        <div className="table-header">
          <div>
            <h2 className="table-title">Registros de Ponto</h2>
            <div className="period-tabs">
              <button 
                className={`period-tab ${selectedPeriod === 'dia' ? 'active' : ''}`}
                onClick={() => setSelectedPeriod('dia')}
              >
                Dia
              </button>
              <button 
                className={`period-tab ${selectedPeriod === 'semana' ? 'active' : ''}`}
                onClick={() => setSelectedPeriod('semana')}
              >
                Semana
              </button>
              <button 
                className={`period-tab ${selectedPeriod === 'mes' ? 'active' : ''}`}
                onClick={() => setSelectedPeriod('mes')}
              >
                Mês
              </button>
            </div>
          </div>
          
          <div className="filters">
            <label style={{ fontSize: '14px', fontWeight: '600', marginBottom: '5px', display: 'block' }}>
              Período de realização:
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
              <input 
                type="date" 
                className="filter-input" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <input 
                type="date" 
                className="filter-input" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <button className="export-button" onClick={handleSendEmail}>
              ✉︎ Receber planilha por email
            </button>
            <button className="export-button secondary" onClick={handleExportPDF}>
              🗒 Exportar via PDF
            </button>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Registros</th>
              <th>Total de Horas</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record, index) => (
              <tr key={index}>
                <td>{record.date}</td>
                <td>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {record.entries.map((entry, entryIndex) => (
                      <span key={entryIndex} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {entry.time}
                        <span style={{ fontSize: '12px' }}>
                          {entry.type === 'entrada' ? '' : ''}
                        </span>
                      </span>
                    ))}
                  </div>
                </td>
                <td>{record.totalHours}</td>
                <td>
                  <span className={`status-badge ${record.totalHours === 'Em andamento' ? 'entrada' : 'presente'}`}>
                    {record.totalHours === 'Em andamento' ? 'Em andamento' : 'Completo'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-container">
        <div className="table-header">
          <h2 className="table-title">Resumo do Período</h2>
        </div>
        
        <div className="dashboard-cards" style={{ margin: '20px' }}>
          <div className="dashboard-card">
            <div className="card-title">Total de Horas</div>
            <div className="card-value">25h 24m</div>
            <div className="card-subtitle">Período selecionado</div>
          </div>
          
          <div className="dashboard-card">
            <div className="card-title">Dias Trabalhados</div>
            <div className="card-value">4</div>
            <div className="card-subtitle">De 4 dias úteis</div>
          </div>
          
          <div className="dashboard-card">
            <div className="card-title">Média Diária</div>
            <div className="card-value">6h 21m</div>
            <div className="card-subtitle">Por dia trabalhado</div>
          </div>
          
          <div className="dashboard-card">
            <div className="card-title">Pontualidade</div>
            <div className="card-value">100%</div>
            <div className="card-subtitle">Entrada no horário</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TimeRecords;
