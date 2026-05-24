# GameVault — Project 02 (MERN Stack)

A full-stack MERN application for managing video game data with user authentication and authorization.

## Group Members
- محمد خليل الشوبكي — ID: 2237305
- مرح سليمان العيشات — ID: 2241509

---

## Project Structure

```
gamevault/
├── backend/          # Node.js + Express + MongoDB API
│   ├── models/
│   │   ├── User.js       # Mongoose User schema (bcrypt hashing)
│   │   └── Game.js       # Mongoose Game schema (createdBy reference)
│   ├── routes/
│   │   ├── auth.js       # /api/auth — register, login, logout, me
│   │   └── games.js      # /api/games — CRUD with ownership checks
│   ├── middleware/
│   │   ├── logger.js     # Custom POST request logger middleware
│   │   └── requireAuth.js # Session-based auth guard
│   └── server.js         # Entry point
└── frontend/         # React 18 SPA
    └── src/
        ├── api.js          # Axios instance + all API calls
        ├── AuthContext.js  # Global user state via Context API
        ├── pages/          # MainPage, LoginPage, RegisterPage, AddGamePage, AboutPage
        └── components/     # Header, GameCard, Controls, EditGameModal
```

---

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Fill in your MONGO_URI and SESSION_SECRET in .env
npm run dev
```

### Environment Variables (backend/.env)
| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5000) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `SESSION_SECRET` | Secret key for session signing |
| `NODE_ENV` | `development` or `production` |
| `CLIENT_URL` | Frontend URL for CORS (e.g. http://localhost:3000) |

---

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Set REACT_APP_API_URL to your backend URL
npm start
```

### Environment Variables (frontend/.env)
| Variable | Description |
|----------|-------------|
| `REACT_APP_API_URL` | Backend API base URL (e.g. http://localhost:5000/api) |

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout (destroys session) |
| GET  | `/api/auth/me` | Get current session user |

### Games
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET    | `/api/games` | Public | List all games (filterable) |
| GET    | `/api/games/:id` | Public | Get single game |
| POST   | `/api/games` | ✅ Required | Create game |
| PUT    | `/api/games/:id` | ✅ + Owner | Update game (ownership check) |
| DELETE | `/api/games/:id` | ✅ + Owner | Delete game (ownership check) |

---

## Key Features (Project Requirements)

1. ✅ **Full MERN Stack** — React + Node/Express + MongoDB
2. ✅ **Database Schema** — Game.createdBy references User._id
3. ✅ **Authentication** — bcrypt hashing, HTTP sessions via express-session + MongoStore
4. ✅ **Server-Side Authorization** — `findOneAndUpdate/Delete({ _id, createdBy: session.userId })`
5. ✅ **Custom Middleware** — `middleware/logger.js` logs all successful POSTs with timestamp + user ID
6. ✅ **E2E Integration** — All data fetched/stored via Express API
7. ✅ **Version Control** — GitHub repo with commits from both members

---

## Deployment on Render.com

### Backend (Web Service)
- **Build Command:** `npm install`
- **Start Command:** `node server.js`
- **Environment Variables:** Add all from `.env.example`
- Set `NODE_ENV=production` and `CLIENT_URL=<your-frontend-url>`

### Frontend (Static Site)
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `build`
- **Environment Variable:** `REACT_APP_API_URL=<your-backend-url>/api`
