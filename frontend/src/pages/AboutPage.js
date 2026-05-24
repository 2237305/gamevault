import React from 'react';
import styles from './AboutPage.module.css';

const team = [
  { initials: 'م', name: 'محمد خليل الشوبكي',  role: 'Back-End & Database (Node/Express/MongoDB)' },
  { initials: 'م', name: 'مرح سليمان العيشات', role: 'Front-End & API Integration (React)' },
];

const techStack = [
  { name: 'React 18',        desc: 'UI library — functional components + hooks' },
  { name: 'React Router v6', desc: 'Client-side SPA routing' },
  { name: 'Node.js + Express', desc: 'RESTful API server with session auth' },
  { name: 'MongoDB + Mongoose', desc: 'Persistent database with schema validation' },
  { name: 'express-session',  desc: 'HTTP session management with MongoStore' },
  { name: 'bcryptjs',         desc: 'Secure password hashing' },
  { name: 'Axios',            desc: 'HTTP client for API communication' },
  { name: 'Render.com',       desc: 'Full-stack cloud deployment' },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1>About <span className={styles.accent}>GameVault</span></h1>
        <p>A full-stack MERN application built for the Web Applications Programming course.</p>
      </div>

      <div className={styles.container}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Project</h2>
          <p className={styles.body}>
            GameVault is a full-stack MERN SPA. Users can register, log in, and manage their own
            game entries with full Create, Read, Update, and Delete (CRUD) operations. All data is
            persisted in MongoDB via a secure Express API. Authorization ensures users can only
            modify games they created.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Tech Stack</h2>
          <div className={styles.techGrid}>
            {techStack.map(t => (
              <div key={t.name} className={styles.techCard}>
                <p className={styles.techName}>{t.name}</p>
                <p className={styles.techDesc}>{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Team</h2>
          <div className={styles.teamGrid}>
            {team.map(m => (
              <div key={m.name} className={styles.memberCard}>
                <div className={styles.avatar}>{m.initials}</div>
                <p className={styles.memberName}>{m.name}</p>
                <p className={styles.memberRole}>{m.role}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
