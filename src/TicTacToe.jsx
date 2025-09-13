import { useState } from "react";
import { FaGamepad, FaRedo } from "react-icons/fa";

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = squares.every(Boolean) && !winner;

  function handleClick(i) {

    if (squares[i] || winner) return;
    const nextSquares = [...squares];
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);

  }

  function restartGame() {

    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  const getStatusText = () => {
    if (winner) {
      return `Winner: ${winner} 🎉`;
    } else if (isDraw) {
      return "It's a Draw! 🤝";
    } else {
      return `Next Player: ${xIsNext ? "X" : "O"}`;
    }
  };

  return (
    <div className="flex flex-col w-full items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 p-4">
      
      <h1 className="text-5xl font-extrabold flex items-center justify-center gap-2 mb-10 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500 animate-pulse drop-shadow-lg">
        <FaGamepad className="text-teal-400" />  Tic Tac Toe
      </h1>

      
      <div className="grid grid-cols-3 gap-5 mb-10 w-full max-w-sm">
        {squares.map((value, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`
              w-full aspect-square bg-gray-700/60 backdrop-blur-sm rounded-xl shadow-2xl text-6xl font-extrabold
              flex items-center justify-center transition-all duration-300 transform
              hover:bg-gray-600/80 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-70
              ${value === 'X' ? 'text-red-400' : 'text-blue-400'}
            `}
          >
            {value}
          </button>
        ))}
      </div>

      
      <p className="mb-8 text-2xl font-semibold text-gray-300 text-shadow-md">{getStatusText()}</p>

      
      <button
        onClick={restartGame}
        className="w-full max-w-xs flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-cyan-600 hover:to-teal-500 text-black px-8 py-4 rounded-full shadow-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105"
      >
        <FaRedo /> Restart Game
      </button>
      
     <footer className="mt-10 text-center text-gray-400 text-sm">
        Made with <span className="text-red-500">❤</span> by <span className="font-semibold">Bansi Chavda</span>
      </footer>
   
    </div>
  );
}


function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default App;