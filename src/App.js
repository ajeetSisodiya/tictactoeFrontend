import React, { useState, useEffect } from 'react';
import { connect, sendMove } from './websocket';
import Board from "./components/Board";
import './App.css';

const App = () => {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [turn, setTurn] = useState('X');
    const [player, setPlayer] = useState(Math.random() < 0.5 ? 'X' : 'O');
    const [winner, setWinner] = useState(null);

    useEffect(() => {
        connect((message) => {
            setBoard(message.board);
            setTurn(message.turn);
            setWinner(message.winner);

            if (message.winner) {
                setTimeout(() => {
                    resetGame();
                }, 2000);
            }
        });
    }, []);

    const handleClick = (index) => {
        if (board[index] || turn !== player || winner) return;
        sendMove({ index, symbol: player });
    };

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setTurn('X');
        setWinner(null);
        setPlayer(Math.random() < 0.5 ? 'X' : 'O');
    };

    return (
        <div className="game">
            <h2>You are Player: {player}</h2>
            <h3>
                {winner
                    ? winner === 'Draw'
                        ? 'Game is a Draw!'
                        : `🎉 Player ${winner} Wins!`
                    : `Current Turn: ${turn}`}
            </h3>

            <Board board={board} onCellClick={handleClick} />

            <button onClick={resetGame} disabled={!winner}>
                🔄 Reset Game
            </button>
        </div>
    );
};

export default App;
