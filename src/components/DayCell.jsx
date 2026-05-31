import React from 'react';
import '../styles/DayCell.css';

const DayCell = ({ day, dateKey, isTaken, onToggle, onDelete }) => {
  if (!day) {
    return <div className="day-cell empty"></div>;
  }

  return (
    <div
      className={`day-cell ${isTaken ? 'taken' : 'empty'} ${day === new Date().getDate() && new Date().getFullYear() === parseInt(dateKey.split('-')[0]) && new Date().getMonth() === parseInt(dateKey.split('-')[1]) - 1 ? 'today' : ''}`}
      onClick={() => onToggle(dateKey)}
    >
      <div className="day-number">{day}</div>
      {isTaken && (
        <div className="taken-indicator">
          <span className="heart">💗</span>
        </div>
      )}
      {isTaken && (
        <button
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(dateKey);
          }}
          title="Remover marcação"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default DayCell;
