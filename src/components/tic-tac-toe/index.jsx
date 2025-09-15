import { useEffect, useState } from "react";
import Square from "./square";
import "./styles.css";

export default function TicTacToe() {
  // useState hook to manage the state of the 9 squares.
  // It's initialized as an array of 9 empty strings.
  const [squares, setSquares] = useState(Array(9).fill(""));

  // useState hook to keep track of whose turn it is.
  // true for "X" and false for "O". "X" starts the game.
  const [isXTurn, setIsXTurn] = useState(true);

  // useState hook to display the game's current status (e.g., "Next player is X", "Winner is O").
  const [status, setStatus] = useState("");

  // Handles a click on a square.
  function handleClick(getCurrentSquare) {
    // Create a copy of the squares array to maintain immutability.
    let cpySquares = [...squares];

    // If there's already a winner or the clicked square is not empty, do nothing.
    if (getWinner(cpySquares) || cpySquares[getCurrentSquare]) return;

    // Update the clicked square with "X" or "O" based on the current turn.
    cpySquares[getCurrentSquare] = isXTurn ? "X" : "O";

    // Toggle the turn for the next player.
    setIsXTurn(!isXTurn);

    // Update the state with the new array of squares.
    setSquares(cpySquares);
  }

  // Determines the winner of the game.
  function getWinner(squares) {
    // Array of all possible winning combinations (rows, columns, and diagonals).
    const winningPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
      [0, 3, 6],
      [1, 4, 7],
    ];

    // Loop through each winning pattern.
    for (let i = 0; i < winningPatterns.length; i++) {
      const [x, y, z] = winningPatterns[i];

      // Check if the values at the winning positions are the same and not empty.
      if (
        squares[x] &&
        squares[x] === squares[y] &&
        squares[x] === squares[z]
      ) {
        // Return the winning player's symbol ("X" or "O").
        return squares[x];
      }
    }

    // If no winner is found, return null.
    return null;
  }

  // Resets the game to its initial state.
  function handleRestart() {
    setIsXTurn(true);
    setSquares(Array(9).fill(""));
  }

  // useEffect hook to update the game status message whenever the squares or turn changes.
  useEffect(() => {
    // Check for a draw: no winner and all squares are filled.
    if (!getWinner(squares) && squares.every((item) => item !== "")) {
      setStatus(`This is a draw ! Please restart the game`);
    } else if (getWinner(squares)) {
      // Check for a winner.
      setStatus(`Winner is ${getWinner(squares)}. Please restart the game`);
    } else {
      // Announce the next player's turn.
      setStatus(`Next player is ${isXTurn ? "X" : "O"}`);
    }
  }, [squares, isXTurn]);

  return (
    // The main container for the Tic-Tac-Toe game.
    <div className="tic-tac-toe-container">
      {/* The game board is structured with rows of three squares. */}
      <div className="row">
        {/* Each Square component is rendered with its value and an onClick handler. */}
        <Square value={squares[0]} onClick={() => handleClick(0)} />
        <Square value={squares[1]} onClick={() => handleClick(1)} />
        <Square value={squares[2]} onClick={() => handleClick(2)} />
      </div>
      <div className="row">
        <Square value={squares[3]} onClick={() => handleClick(3)} />
        <Square value={squares[4]} onClick={() => handleClick(4)} />
        <Square value={squares[5]} onClick={() => handleClick(5)} />
      </div>
      <div className="row">
        <Square value={squares[6]} onClick={() => handleClick(6)} />
        <Square value={squares[7]} onClick={() => handleClick(7)} />
        <Square value={squares[8]} onClick={() => handleClick(8)} />
      </div>

      {/* Display the current status of the game. */}
      <h1>{status}</h1>

      {/* The restart button to reset the game. */}
      <button onClick={handleRestart}>Restart</button>
    </div>
  );
}