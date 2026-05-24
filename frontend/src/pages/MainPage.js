import React, { useState, useEffect, useCallback } from 'react';
import { getGames, deleteGame, updateGame } from '../api';
import { useAuth } from '../AuthContext';
import GameCard from '../components/GameCard';
import Controls from '../components/Controls';
import EditGameModal from '../components/EditGameModal';
import styles from './MainPage.module.css';

export default function MainPage() {
  const { user } = useAuth();
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('rating-desc');
  const [genre, setGenre] = useState('All');
  const [editGame, setEditGame] = useState(null);

  const fetchGames = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search) params.search = search;
      if (genre !== 'All') params.genre = genre;
      if (sort) params.sort = sort;
      const res = await getGames(params);
      setGames(res.data);
    } catch {
      setError('Failed to load games. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [search, sort, genre]);

  useEffect(() => {
    const t = setTimeout(fetchGames, 300); // debounce search
    return () => clearTimeout(t);
  }, [fetchGames]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this game?')) return;
    try {
      await deleteGame(id);
      setGames(g => g.filter(x => x._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete game.');
    }
  };

  const handleEdit = (game) => setEditGame(game);

  const handleEditSave = async (id, data) => {
    try {
      const res = await updateGame(id, data);
      setGames(g => g.map(x => x._id === id ? res.data : x));
      setEditGame(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update game.');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Discover <span className={styles.accent}>Great Games</span>
        </h1>
        <p className={styles.heroSub}>
          Browse, filter, and sort our curated collection of top-rated video games.
        </p>
      </div>

      <div className={styles.container}>
        <Controls
          search={search} setSearch={setSearch}
          sort={sort} setSort={setSort}
          genre={genre} setGenre={setGenre}
          count={games.length} total={games.length}
        />

        {loading ? (
          <div className={styles.empty}><p>Loading games…</p></div>
        ) : error ? (
          <div className={styles.empty}><p style={{ color: 'var(--danger)' }}>{error}</p></div>
        ) : games.length === 0 ? (
          <div className={styles.empty}><p>No games match your search. Try different filters!</p></div>
        ) : (
          <div className={styles.grid}>
            {games.map(game => (
              <GameCard
                key={game._id}
                game={game}
                isOwner={user && game.createdBy && (game.createdBy._id === user.id || game.createdBy === user.id)}
                onDelete={() => handleDelete(game._id)}
                onEdit={() => handleEdit(game)}
              />
            ))}
          </div>
        )}
      </div>

      {editGame && (
        <EditGameModal
          game={editGame}
          onSave={handleEditSave}
          onClose={() => setEditGame(null)}
        />
      )}
    </div>
  );
}
