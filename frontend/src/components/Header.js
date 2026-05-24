import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import styles from './Header.module.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate('/');
  };

  const navItems = [
    { to: '/', label: 'Games' },
    { to: '/about', label: 'About' },
    ...(user
      ? [{ to: '/add', label: '+ Add Game' }]
      : [
          { to: '/login', label: 'Login' },
          { to: '/register', label: 'Register' },
        ]),
  ];

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo}>
          <span className={styles.logoIcon}>🎮</span>
          <span>GameVault</span>
        </NavLink>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          {user && (
            <button
              className={styles.navLink}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)' }}
              onClick={handleLogout}
            >
              Logout
            </button>
          )}
        </nav>

        {user && (
          <span style={{ color: 'var(--muted)', fontSize: '0.8rem', marginRight: '0.5rem' }}>
            👋 {user.name}
          </span>
        )}

        <button
          className={styles.burger}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.bar} ${menuOpen ? styles.bar1open : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.bar2open : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.bar3open : ''}`} />
        </button>
      </div>
    </header>
  );
}
