import React, { useState } from 'react';
import ChoiceButtons from './components/ChoiceButtons';
import ResultDisplay from './components/ResultDisplay';
import ScoreBoard from './components/ScoreBoard';
import './App.css';

const CHOICES = ['Rock', 'Paper', 'Scissors'];

const EMOJIS = {
  Rock: '🪨',
  Paper: '📄',
  Scissors: '✂️',
};

function getComputerChoice() {
  const index = Math.floor(Math.random() * CHOICES.length);
  return CHOICES[index];
}

function determineWinner(user, computer) {
  if (user === computer) return 'draw';
  if (
    (user === 'Rock'     && computer === 'Scissors') ||
    (user === 'Scissors' && computer === 'Paper')    ||
    (user === 'Paper'    && computer === 'Rock')
  ) {
    return 'win';
  }
  return 'lose';
}

function App() {
  const [userChoice,     setUserChoice]     = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result,         setResult]         = useState(null);
  const [score,          setScore]          = useState({ wins: 0, losses: 0, draws: 0 });
  const [animKey,        setAnimKey]        = useState(0);

  function handleChoice(choice) {
    const computer = getComputerChoice();
    const outcome  = determineWinner(choice, computer);

    setUserChoice(choice);
    setComputerChoice(computer);
    setResult(outcome);
    setAnimKey(prev => prev + 1);

    setScore(prev => ({
      ...prev,
      wins:   outcome === 'win'  ? prev.wins  + 1 : prev.wins,
      losses: outcome === 'lose' ? prev.losses + 1 : prev.losses,
      draws:  outcome === 'draw' ? prev.draws  + 1 : prev.draws,
    }));
  }

  function handleReset() {
    setUserChoice(null);
    setComputerChoice(null);
    setResult(null);
  }

  return (
    <div className="app fade-up">
      <header className="app__header">
        <h1 className="app__title">🎮 Pierre · Feuille · Ciseaux</h1>
        <p className="app__subtitle">Choisis ton arme !</p>
      </header>

      <ScoreBoard score={score} />

      <ChoiceButtons onChoice={handleChoice} emojis={EMOJIS} />

      {result && (
        <ResultDisplay
          key={animKey}
          userChoice={userChoice}
          computerChoice={computerChoice}
          result={result}
          emojis={EMOJIS}
          onReset={handleReset}
        />
      )}
    </div>
  );
}

export default App;
