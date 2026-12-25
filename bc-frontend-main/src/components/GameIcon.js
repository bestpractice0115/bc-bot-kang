import React from 'react';

const marks = {
  bc: { letters: 'BC', bg: '#0f766e', fg: '#ecfdf5', shape: 'squircle' },
  stake: { letters: 'S', bg: '#1d4ed8', fg: '#eff6ff', shape: 'circle' },
  roobet: { letters: 'R', bg: '#6d28d9', fg: '#f5f3ff', shape: 'squircle' },
  shuffle: { letters: 'Sh', bg: '#7c3aed', fg: '#faf5ff', shape: 'circle' },
  rollbit: { letters: 'Rb', bg: '#15803d', fg: '#f0fdf4', shape: 'squircle' },
  gamdom: { letters: 'G', bg: '#16a34a', fg: '#f0fdf4', shape: 'circle' },
  duelbits: { letters: 'D', bg: '#ea580c', fg: '#fff7ed', shape: 'squircle' },
  rainbet: { letters: 'Rn', bg: '#0284c7', fg: '#f0f9ff', shape: 'circle' },
  betfury: { letters: 'BF', bg: '#d97706', fg: '#fffbeb', shape: 'squircle' },
  '1xbet': { letters: '1x', bg: '#1e3a8a', fg: '#eff6ff', shape: 'squircle' },
  mostbet: { letters: 'M', bg: '#be123c', fg: '#fff1f2', shape: 'circle' },
  bitstarz: { letters: 'Bz', bg: '#a16207', fg: '#fefce8', shape: 'squircle' },
  trustdice: { letters: 'TD', bg: '#0f766e', fg: '#f0fdfa', shape: 'circle' },
};

const GameIcon = ({ id }) => {
  const mark = marks[id] || { letters: '?', bg: '#334155', fg: '#f8fafc', shape: 'squircle' };
  const fontSize = mark.letters.length > 1 ? 9 : 12;

  return (
    <svg className="game-icon" viewBox="0 0 24 24" aria-hidden="true">
      {mark.shape === 'circle' ? (
        <circle cx="12" cy="12" r="12" fill={mark.bg} />
      ) : (
        <rect width="24" height="24" rx="7" fill={mark.bg} />
      )}
      <text
        x="12"
        y="12.5"
        textAnchor="middle"
        dominantBaseline="middle"
        fill={mark.fg}
        fontSize={fontSize}
        fontFamily="Outfit, Segoe UI, sans-serif"
        fontWeight="700"
      >
        {mark.letters}
      </text>
    </svg>
  );
};

export default GameIcon;
