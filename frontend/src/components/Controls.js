import React from 'react';
import styles from './Controls.module.css';

const genres = ['All', 'RPG', 'Action', 'Roguelike', 'Metroidvania', 'Simulation', 'Platformer'];

export default function Controls({ search, setSearch, sort, setSort, genre, setGenre, count, total }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.row}>
        <div className={styles.searchWrap}>
          <svg className={styles.searchIcon} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M14 14l3 3" strokeLinecap="round" />
          </svg>
          <input
            className={styles.search}
            type="text"
            placeholder="Search games, developers…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clear} onClick={() => setSearch('')}>×</button>
          )}
        </div>

        <select className={styles.sort} value={sort} onChange={e => setSort(e.target.value)}>
          <option value="rating-desc">Rating: High → Low</option>
          <option value="rating-asc">Rating: Low → High</option>
          <option value="year-desc">Year: Newest</option>
          <option value="year-asc">Year: Oldest</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="title-asc">Title: A → Z</option>
        </select>
      </div>

      <div className={styles.genreRow}>
        {genres.map(g => (
          <button
            key={g}
            className={`${styles.genreBtn} ${genre === g ? styles.active : ''}`}
            onClick={() => setGenre(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <p className={styles.meta}>
        Showing <strong>{count}</strong> of <strong>{total}</strong> games
      </p>
    </div>
  );
}
