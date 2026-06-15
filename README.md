# 🧩 Evangadi Forum

A full-stack Q&A community web app where users can register, log in, ask questions, and post answers.

- **Frontend:** React 19 (Vite)
- **Backend:** Node.js + Express
- **Database:** PostgreSQL (hosted remotely, e.g. Neon / Supabase / Render)
- **Auth:** JWT + bcrypt

---

## 📂 Project Structure

```
EvangadiForum/
│
├── Backend/                 # Express REST API
│   ├── app.js               # Server entry
│   ├── db/
│   │   ├── dbconfig.js       # PostgreSQL pool (pg)
│   │   ├── schema.sql        # Table definitions
│   │   └── initdb.js         # Creates tables from schema.sql
│   ├── routes/               # userRoutes, questionRoutes, answerRoutes
│   ├── controllers/          # user / question / answer controllers
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verification
│   ├── .env.example
│   └── package.json
│
└── Frontend/                # React (Vite) client
    ├── src/
    │   ├── pages/            # Home, Login, Register, AskQuestion, etc.
    │   ├── components/       # Header, Footer
    │   └── axios/axios.js    # API base URL (uses VITE_API_URL)
    ├── .env.example
    ├── vercel.json           # SPA routing for Vercel
    └── package.json
```

---

## 🚀 Tech Stack

| Layer | Technologies |
| ----- | ------------ |
| Frontend | React 19, React Router DOM, Axios, Bootstrap 5, SweetAlert2 |
| Backend | Node.js, Express, pg (node-postgres), dotenv, bcrypt, jsonwebtoken, cors |
| Database | PostgreSQL |

---

## ⚙️ Local Setup

### 1. Database

Create a PostgreSQL database (locally or with a free remote provider such as
[Neon](https://neon.tech), [Supabase](https://supabase.com), or
[Render](https://render.com)). Copy its connection string.

### 2. Backend

```bash
cd Backend
npm install
```

Create a `.env` file (copy from `.env.example`) and fill in your values:

```env
PORT=5500
JWT_SECRET=your_long_random_secret
DATABASE_URL=postgresql://user:password@host:5432/dbname?sslmode=require
DB_SSL=true
```

> Generate a secret: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

Create the tables (run once), then start the server:

```bash
npm run initdb     # creates users, questions, answers tables
npm run dev        # start with nodemon (or: npm start)
```

The API runs at `http://localhost:5500`. Check `http://localhost:5500/api/env-check` to verify config.

### 3. Frontend

```bash
cd Frontend
npm install
```

Create a `.env` (copy from `.env.example`):

```env
VITE_API_URL=http://localhost:5500/api
```

Start the dev server:

```bash
npm run dev
```

---

## 🧱 API Endpoints

Base URL: `/api`

### 🔐 Users
| Method | Endpoint | Auth | Description |
| ------ | -------- | ---- | ----------- |
| POST | `/users/register` | – | Register a new user |
| POST | `/users/login` | – | Log in, returns JWT |
| GET | `/users/check` | ✅ | Verify the logged-in user |

### ❓ Questions
| Method | Endpoint | Auth | Description |
| ------ | -------- | ---- | ----------- |
| GET | `/questions/allquestion` | ✅ | List questions (search + pagination) |
| GET | `/questions/singlequestion/:id` | ✅ | Get a single question |
| POST | `/questions/createquestion` | ✅ | Create a question |
| PUT | `/questions/editquestion/:id` | ✅ | Edit a question (author only) |
| DELETE | `/questions/deletequestion/:id` | ✅ | Delete a question (author only) |

### 💬 Answers
| Method | Endpoint | Auth | Description |
| ------ | -------- | ---- | ----------- |
| GET | `/answers/question/:questionid` | ✅ | Get answers for a question |
| POST | `/answers/createanswer` | ✅ | Post an answer |
| PUT | `/answers/editanswer/:id` | ✅ | Edit an answer (author only) |
| DELETE | `/answers/deleteanswer/:id` | ✅ | Delete an answer (author only) |

Protected routes require an `Authorization: Bearer <token>` header.

---

## ☁️ Deployment

The app is deployed with the **frontend on Vercel** and the **backend on Render**,
both connected to the same GitHub repository.

### Backend → Render
1. New **Web Service** → connect the repo.
2. **Root Directory:** `Backend`
3. **Build Command:** `npm install` — **Start Command:** `npm start`
4. **Environment variables:** `JWT_SECRET`, `DATABASE_URL`, `DB_SSL=true`
   (do not set `PORT` — Render provides it).
5. After the first deploy, run `npm run initdb` once in the service Shell.

### Frontend → Vercel
1. **Add New Project** → import the repo.
2. **Root Directory:** `Frontend` (framework auto-detected as Vite).
3. **Environment variable:** `VITE_API_URL=https://<your-render-url>/api`
4. Deploy. `vercel.json` handles SPA route rewrites.

> Vite bakes env vars at build time — re-deploy the frontend after changing `VITE_API_URL`.

---

## 🧠 Key Features

- JWT authentication with bcrypt password hashing
- CRUD for questions and answers (author-only edit/delete)
- Search and pagination on the questions list
- Show/hide password toggle on auth forms
- Responsive Bootstrap UI

---

## 🧑‍💻 Developer

**Eleni Tadese Teklemariam** — Junior Web Developer (React | Node.js | PostgreSQL)
