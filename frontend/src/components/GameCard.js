import React from 'react';
import styles from './GameCard.module.css';

const genreColors = {
  RPG: '#7c6dfa',
  Action: '#f87171',
  Roguelike: '#fbbf24',
  Metroidvania: '#34d399',
  Simulation: '#60a5fa',
  Platformer: '#f472b6',
};

export default function GameCard({ game, isOwner, onDelete, onEdit }) {
  const color = genreColors[game.genre] || '#a78bfa';
  const stars = Math.round(game.rating / 2);

  return (
    <div className={styles.card}>
      <div className={styles.top} style={{ borderColor: color + '44' }}>
        <span className={styles.genre} style={{ background: color + '22', color }}>
          {game.genre}
        </span>
        <span className={styles.platform}>{game.platform}</span>
      </div>

      <h3 className={styles.title}>{game.title}</h3>
      <p className={styles.dev}>{game.developer} · {game.year}</p>

      {game.createdBy?.name && (
        <p style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: '0.25rem' }}>
          Added by: {game.createdBy.name}
        </p>
      )}

      <div className={styles.stars}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} style={{ color: i < stars ? '#fbbf24' : 'var(--border)' }}>★</span>
        ))}
        <span className={styles.ratingNum}>{game.rating}</span>
      </div>

      <div className={styles.footer}>
        <span className={styles.price}>${game.price}</span>
        <span className={styles.copies}>{(game.copies / 1e6).toFixed(1)}M sold</span>
      </div>

      {isOwner && (
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
          <button
            onClick={onEdit}
            style={{
              flex: 1, padding: '0.4rem', borderRadius: '6px',
              background: 'var(--surface2)', color: 'var(--accent)',
              border: '1px solid var(--border)', fontSize: '0.8rem',
            }}
          >
            ✏️ Edit
          </button>
          <button
            onClick={onDelete}
            style={{
              flex: 1, padding: '0.4rem', borderRadius: '6px',
              background: 'var(--surface2)', color: 'var(--danger)',
              border: '1px solid var(--border)', fontSize: '0.8rem',
            }}
          >
            🗑️ Delete
          </button>
        </div>
      )}
    </div>
  );
}
