import React from 'react';
import './ChoiceButtons.css';

function ChoiceButtons({ onChoice, emojis }) {
  const choices = Object.keys(emojis);

  return (
    <div className="choices">
      <p className="choices__label">Ton choix</p>
      <div className="choices__grid">
        {choices.map((choice) => (
          <button
            key={choice}
            className="choices__btn"
            onClick={() => onChoice(choice)}
          >
            <span className="choices__emoji">{emojis[choice]}</span>
            <span className="choices__name">{choice}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default ChoiceButtons;
