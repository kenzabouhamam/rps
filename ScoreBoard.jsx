import React from 'react';
import './ScoreBoard.css';

function ScoreBoard({ score }) {
  return (
    <div className="scoreboard">
      <div className="scoreboard__item scoreboard__item--win">
        <span className="scoreboard__num">{score.wins}</span>
        <span className="scoreboard__label">Victoires</span>
      </div>
      <div className="scoreboard__item scoreboard__item--draw">
        <span className="scoreboard__num">{score.draws}</span>
        <span className="scoreboard__label">Égalités</span>
      </div>
      <div className="scoreboard__item scoreboard__item--lose">
        <span className="scoreboard__num">{score.losses}</span>
        <span className="scoreboard__label">Défaites</span>
      </div>
    </div>
  );
}

export default ScoreBoard;
