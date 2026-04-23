import React, { useState, useEffect } from 'react';
import './App.css';

const winningConditions = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function App() {
  const [board, setBoard] = useState(() => {
    const saved = localStorage.getItem('quisqueyaBoard');
    return saved ? JSON.parse(saved) : Array(9).fill(null);
  });

  const [isXNext, setIsXNext] = useState(() => {
    const saved = localStorage.getItem('quisqueyaIsXNext');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(cell => cell !== null);

  // Guardar en localStorage
  useEffect(() => {
    localStorage.setItem('quisqueyaBoard', JSON.stringify(board));
    localStorage.setItem('quisqueyaIsXNext', JSON.stringify(isXNext));
  }, [board, isXNext]);

  function calculateWinner(board) {
    for (let i = 0; i < winningConditions.length; i++) {
      const [a, b, c] = winningConditions[i];
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  }

  const handleClick = (index) => {
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    localStorage.removeItem('quisqueyaBoard');
    localStorage.removeItem('quisqueyaIsXNext');
  };

  return (
    <div className="App">
      <header>
        <h1>🇩🇴 Tres en Raya Quisqueya 🇩🇴</h1>
        <h2>Taíno <span className="x">X</span> vs Caribe <span className="o">O</span></h2>
      </header>

      <div className="status">
        {winner ? (
          <h2 className="winner">
            ¡{winner === 'X' ? 'El Taíno conquista la victoria' : 'El Caribe domina la isla'}! 🇩🇴
          </h2>
        ) : isDraw ? (
          <h2 className="draw">¡Empate! ¡A darle con merengue! 🎉🇩🇴</h2>
        ) : (
          <h3>Turno de {isXNext ? 'Taíno (X) 🪓' : 'Caribe (O) 🏝️'}</h3>
        )}
      </div>

      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            className={`square ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : ''}`}
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>

      <button className="reset" onClick={resetGame}>
        🔄 Reiniciar Partida
      </button>

      <footer>
        <p>¡Hecho con orgullo dominicano en Santo Domingo! 🇩🇴</p>
      </footer>
    </div>
  );
}

export default App;