import React, { useState } from 'react';
import DayCell from './DayCell';
import '../styles/MonthTab.css';

const MonthTab = ({ month, year, medicationDates, onToggle, onDelete }) => {
  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  
  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
  
  // Obter o primeiro dia do mês e o número de dias
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  
  // Calcular estatísticas do mês
  const takenDays = Object.keys(medicationDates).filter(dateKey => {
    const [y, m] = dateKey.split('-');
    return parseInt(y) === year && parseInt(m) === month;
  }).length;
  
  // Criar o grid do calendário
  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  return (
    <div className="month-tab">
      <div className="month-header">
        <h2 className="month-title">
          {monthNames[month - 1]} de {year}
        </h2>
        <div className="month-stats">
          <span className="stat">📊 {takenDays} de {daysInMonth} dias</span>
        </div>
      </div>

      <div className="calendar-grid">
        <div className="weekday-header">
          {dayNames.map(day => (
            <div key={day} className="weekday-name">
              {day}
            </div>
          ))}
        </div>

        <div className="days-grid">
          {calendarDays.map((day, index) => {
            const dateKey = day ? `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}` : null;
            const isTaken = dateKey ? medicationDates[dateKey] : false;
            
            return (
              <DayCell
                key={index}
                day={day}
                dateKey={dateKey}
                isTaken={isTaken}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MonthTab;
