
import React from 'react';

export default function Board({ board, onCellClick, winner }) {
    return (
        <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 100px)', gap: 5 }}>
            {board.map((cell, idx) => (
                <div
                    key={idx}
                    onClick={() => onCellClick(idx)}
                    style={{
                        width: 100,
                        height: 100,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#eee',
                        fontSize: 36,
                        cursor: winner ? 'not-allowed' : 'pointer',
                    }}
                >
                    {cell}
                </div>
            ))}
        </div>
    );
}
