import React, { useState } from 'react';

const GENRES = ['RPG', 'Action', 'Roguelike', 'Metroidvania', 'Simulation', 'Platformer', 'Other'];
const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Nintendo', 'Mobile', 'Cross-platform'];

export default function EditGameModal({ game, onSave, onClose }) {
  const [form, setForm] = useState({
    title: game.title,
    genre: game.genre,
    platform: game.platform,
    year: game.year,
    rating: game.rating,
    price: game.price,
    developer: game.developer,
    copies: game.copies,
  });

  const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    onSave(game._id, {
      ...form,
      year: Number(form.year),
      rating: Number(form.rating),
      price: Number(form.price),
      copies: Number(form.copies),
    });
  };

  const overlay = {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000, padding: '1rem',
  };
  const modal = {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: '12px', padding: '2rem', width: '100%', maxWidth: '480px',
    maxHeight: '90vh', overflowY: 'auto',
  };
  const field = { marginBottom: '1rem' };
  const label = { display: 'block', fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '0.3rem' };
  const input = {
    width: '100%', padding: '0.6rem 0.9rem', borderRadius: '8px',
    background: 'var(--surface2)', border: '1px solid var(--border)',
    color: 'var(--text)', fontSize: '0.9rem',
  };

  return (
    <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={modal}>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>✏️ Edit Game</h2>
        <form onSubmit={handleSubmit}>
          {[
            { key: 'title', label: 'Title', type: 'text' },
            { key: 'developer', label: 'Developer', type: 'text' },
            { key: 'year', label: 'Year', type: 'number' },
            { key: 'rating', label: 'Rating (0-10)', type: 'number', step: '0.1' },
            { key: 'price', label: 'Price ($)', type: 'number', step: '0.01' },
            { key: 'copies', label: 'Copies Sold', type: 'number' },
          ].map(({ key, label: lbl, type, step }) => (
            <div key={key} style={field}>
              <label style={label}>{lbl}</label>
              <input style={input} type={type} step={step} value={form[key]} onChange={set(key)} required />
            </div>
          ))}

          <div style={field}>
            <label style={label}>Genre</label>
            <select style={input} value={form.genre} onChange={set('genre')}>
              {GENRES.map(g => <option key={g}>{g}</option>)}
            </select>
          </div>

          <div style={field}>
            <label style={label}>Platform</label>
            <select style={input} value={form.platform} onChange={set('platform')}>
              {PLATFORMS.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button
              type="button"
              onClick={onClose}
              style={{ ...input, cursor: 'pointer', flex: 1, color: 'var(--muted)' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                flex: 1, padding: '0.6rem', borderRadius: '8px',
                background: 'var(--accent)', color: '#fff',
                border: 'none', cursor: 'pointer', fontWeight: 600,
              }}
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
