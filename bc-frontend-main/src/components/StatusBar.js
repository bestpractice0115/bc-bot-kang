import React, { useState } from 'react';
import GameIcon from './GameIcon';

const formatStat = (value) => {
  const number = Number(value);
  if (!Number.isFinite(number)) return value == null || value === '' ? '—' : String(value);
  if (Number.isInteger(number)) return String(number);
  return String(Math.round(number * 100) / 100);
};

const sections = [
  ['control', 'Control'],
  ['charts', 'Charts'],
  ['setup', 'Setup'],
  ['branches', 'Branches'],
  ['patterns', 'Patterns'],
];

const games = [
  { id: 'bc', name: 'BC.GAME', live: true },
  { id: 'stake', name: 'Stake' },
  { id: 'roobet', name: 'Roobet' },
  { id: 'shuffle', name: 'Shuffle' },
  { id: 'rollbit', name: 'Rollbit' },
  { id: 'gamdom', name: 'Gamdom' },
  { id: 'duelbits', name: 'Duelbits' },
  { id: 'rainbet', name: 'Rainbet' },
  { id: 'betfury', name: 'BetFury' },
  { id: '1xbet', name: '1xBet' },
  { id: 'mostbet', name: 'Mostbet' },
  { id: 'bitstarz', name: 'BitStarz' },
  { id: 'trustdice', name: 'TrustDice' },
];

const StatusBar = ({ linkState, stats }) => {
  const [gameId, setGameId] = useState('bc');
  const game = games.find((item) => item.id === gameId) || games[0];
  const label = linkState === 'live' ? 'Connected' : linkState === 'down' ? 'Reconnecting' : 'Connecting';

  const showSection = (id) => {
    const node = document.getElementById(id);
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header className="desk-bar">
        <div className="brand">
          <span className="mark">BC</span>
          <div>
            <strong>Session desk</strong>
            <em>Control, charts, and patterns</em>
          </div>
        </div>
        <div className={`link-pill ${linkState}`}>
          <i />
          {label}
        </div>
        <div className="stat-row">
          {stats.map((item) => (
            <div className={item.accent ? 'stat accent' : 'stat'} key={item.label}>
              <span>{item.label}</span>
              <b>{formatStat(item.value)}</b>
            </div>
          ))}
        </div>
      </header>
      <nav className="desk-nav">
        <div className="nav-sections">
          {sections.map(([id, name]) => (
            <button key={id} type="button" onClick={() => showSection(id)}>{name}</button>
          ))}
        </div>
        <div className="game-slide">
          <span className="game-label">Game</span>
          <div className="game-track" role="listbox" aria-label="Crash games">
            {games.map((item) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={item.id === game.id}
                className={item.id === game.id ? 'active' : ''}
                onClick={() => setGameId(item.id)}
              >
                <GameIcon id={item.id} />
                {item.name}
                {item.live ? <em>Live</em> : null}
              </button>
            ))}
          </div>
        </div>
        {game.live ? null : (
          <p className="game-note">{game.name} is listed only. This desk stays on BC.GAME.</p>
        )}
      </nav>
    </>
  );
};

export default StatusBar;
