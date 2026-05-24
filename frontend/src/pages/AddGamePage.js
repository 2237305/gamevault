import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createGame } from '../api';
import { useAuth } from '../AuthContext';
import styles from './AuthPage.module.css';

const GENRES = ['RPG', 'Action', 'Roguelike', 'Metroidvania', 'Simulation', 'Platformer', 'Other'];
const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Nintendo', 'Mobile', 'Cross-platform'];

export default function AddGamePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', genre: 'RPG', platform: 'PC',
    year: new Date().getFullYear(), rating: '', price: '',
    developer: '', copies: 0,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if not logged in
  if (!user) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.icon}>🔒</div>
          <h2 className={styles.title}>Login Required</h2>
          <p className={styles.sub}>You must be logged in to add a game.</p>
        </div>
      </div>
    );
  }

  const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await createGame({
        ...form,
        year: Number(form.year),
        rating: Number(form.rating),
        price: Number(form.price),
        copies: Number(form.copies),
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add game.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card} style={{ maxWidth: '500px' }}>
        <div className={styles.icon}>🕹️</div>
        <h2 className={styles.title}>Add New Game</h2>
        <p className={styles.sub}>Contribute to the GameVault collection</p>

        {error && (
          <p style={{ color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Game Title</label>
            <input className={styles.input} type="text" placeholder="e.g. Elden Ring" value={form.title} onChange={set('title')} required />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Developer</label>
            <input className={styles.input} type="text" placeholder="e.g. FromSoftware" value={form.developer} onChange={set('developer')} required />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Genre</label>
            <select className={styles.input} value={form.genre} onChange={set('genre')}>
              {GENRES.map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Platform</label>
            <select className={styles.input} value={form.platform} onChange={set('platform')}>
              {PLATFORMS.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Year</label>
            <input className={styles.input} type="number" value={form.year} onChange={set('year')} required />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Rating (0–10)</label>
            <input className={styles.input} type="number" step="0.1" min="0" max="10" placeholder="8.5" value={form.rating} onChange={set('rating')} required />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Price ($)</label>
            <input className={styles.input} type="number" step="0.01" min="0" placeholder="59.99" value={form.price} onChange={set('price')} required />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Copies Sold</label>
            <input className={styles.input} type="number" min="0" placeholder="1000000" value={form.copies} onChange={set('copies')} />
          </div>
          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? 'Adding…' : '+ Add Game'}
          </button>
        </form>
      </div>
    </div>
  );
}
