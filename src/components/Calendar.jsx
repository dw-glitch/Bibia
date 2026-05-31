import React, { useState, useEffect } from 'react';
import MonthTab from './MonthTab';
import '../styles/Calendar.css';
import { loadMedicationDates, toggleMedicationDate, saveMedicationDates } from '../utils/storage';

const Calendar = () => {
  const [medicationDates, setMedicationDates] = useState({});
  const [currentMonthIndex, setCurrentMonthIndex] = useState(0);
  const [showStats, setShowStats] = useState(false);

  // Carregar dados ao inicializar
  useEffect(() => {
    const dates = loadMedicationDates();
    setMedicationDates(dates);
    
    // Definir mês inicial: hoje ou primeiro mês disponível
    const now = new Date();
    const startMonth = new Date(2026, 4); // Começar em maio de 2026
    const startMonthIndex = startMonth.getFullYear() * 12 + startMonth.getMonth();
    const monthIndex = now.getFullYear() * 12 + now.getMonth();
    const index = Math.max(0, monthIndex - startMonthIndex);
    const safeIndex = Math.min(index, months.length - 1);
    setCurrentMonthIndex(safeIndex);
  }, []);

  // Gerar todos os meses de maio de 2026 até dezembro de 2027
  const months = [];
  const startDate = new Date(2026, 4);
  const endDate = new Date(2027, 11);
  
  for (let date = new Date(startDate); date <= endDate; date.setMonth(date.getMonth() + 1)) {
    months.push({
      year: date.getFullYear(),
      month: date.getMonth() + 1
    });
  }

  const handleToggle = (dateKey) => {
    const newDates = { ...medicationDates };
    if (newDates[dateKey]) {
      delete newDates[dateKey];
    } else {
      newDates[dateKey] = {
        date: dateKey,
        timestamp: new Date().toISOString()
      };
    }
    setMedicationDates(newDates);
    saveMedicationDates(newDates);
  };

  const handleDelete = (dateKey) => {
    const newDates = { ...medicationDates };
    delete newDates[dateKey];
    setMedicationDates(newDates);
    saveMedicationDates(newDates);
  };

  const currentMonth = months[currentMonthIndex];
  const totalDays = Object.keys(medicationDates).length;
  const monthsWithDates = new Set(
    Object.keys(medicationDates).map(date => date.substring(0, 7))
  ).size;

  return (
    <div className="calendar-container">
      <div className="header">
        <div className="header-content">
          <h1 className="app-title">
            💗 Acompanhamento de Anticoncepcional
          </h1>
          <p className="personalized-message">
            Olá, <span className="user-name">Biazinha</span>! 💕
          </p>
          <p className="subtitle">
            Acompanhe aqui suas datas de medicação de forma prática e segura.
          </p>
        </div>
        
        <button
          className="stats-btn"
          onClick={() => setShowStats(!showStats)}
          title="Ver estatísticas"
        >
          📈
        </button>
      </div>

      {showStats && (
        <div className="stats-panel">
          <h3>✨ Seu Progresso</h3>
          <div className="stats-content">
            <div className="stat-item">
              <span className="stat-label">Total de medicações:</span>
              <span className="stat-value">{totalDays}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Meses rastreados:</span>
              <span className="stat-value">{monthsWithDates}</span>
            </div>
          </div>
        </div>
      )}

      <div className="tabs-container">
        <div className="tab-navigation">
          {months.map((m, index) => (
            <button
              key={index}
              className={`tab-btn ${index === currentMonthIndex ? 'active' : ''}`}
              onClick={() => setCurrentMonthIndex(index)}
            >
              {new Date(m.year, m.month - 1).toLocaleDateString('pt-BR', {
                month: 'short',
                year: '2-digit'
              })}
            </button>
          ))}
        </div>

        <div className="month-content">
          {currentMonth && (
            <MonthTab
              month={currentMonth.month}
              year={currentMonth.year}
              medicationDates={medicationDates}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      <div className="navigation-controls">
        <button
          className="nav-btn prev-btn"
          onClick={() => setCurrentMonthIndex(Math.max(0, currentMonthIndex - 1))}
          disabled={currentMonthIndex === 0}
          title="Mês anterior"
        >
          ← Anterior
        </button>
        <span className="current-month-display">
          {currentMonth && `${new Date(currentMonth.year, currentMonth.month - 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}`}
        </span>
        <button
          className="nav-btn next-btn"
          onClick={() => setCurrentMonthIndex(Math.min(months.length - 1, currentMonthIndex + 1))}
          disabled={currentMonthIndex === months.length - 1}
          title="Próximo mês"
        >
          Próximo →
        </button>
      </div>

      <footer className="app-footer">
        <p>💕 Cuidar é amar a si mesma! - Bia, você é incrível! 💕</p>
      </footer>
    </div>
  );
};

export default Calendar;
