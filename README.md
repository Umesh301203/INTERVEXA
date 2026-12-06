# INTERVEXA – Smart Mock Interview & Preparation Platform

INTERVEXA is a MERN-stack (MongoDB, Express.js, React + Vite, Node.js) interview preparation platform designed to help students and job seekers prepare systematically across academic streams, subjects, topics, MCQ drills, text-based interviews, and resume management.

---

## Core Features

- **Public Website:** Landing page, Features breakdown, About, Contact, Privacy Policy, and responsive authentication pages.
- **Role-Based Authentication:** Student registration, JWT login, protected routes, admin-only routes, default admin initialization, and forgot/reset password workflow (via Nodemailer SMTP).
- **45 Streams & Starter Question Bank:** 45 curated streams, 101 subjects, 212 topics, and 808 starter questions (505 MCQs + 303 Text questions) seeded idempotently.
- **Admin Control Panel:** Overview statistics and full CRUD + search/filter/status toggles + dependency-safe deletion for Streams, Subjects, Topics, and Questions.
- **Interview Engine:** Configurable Interview Setup (Stream, Subject, Topic, Category, Difficulty, Mode, Question Count), distraction-free MCQ and Text interview interfaces, live countdown timer with auto-submit, exact MCQ grading, and transparent rule-based Text evaluation.
- **Student Dashboard & Analytics:** Real-time statistics, score progress charts, subject/difficulty/mode analytics, searchable/sortable Interview History, Student Profile management, and private Resume Upload/Download/Preview/Delete management.

---

## Project Structure

```text
INTERVEXA/
├── client/                  # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/      # Reusable UI, layout, admin, and chart components
│   │   ├── context/         # AuthContext and ToastContext
│   │   ├── data/            # Public landing page content data
│   │   ├── pages/           # Public, Auth, Admin, Interview, and Student pages
│   │   ├── services/        # Axios API client and endpoint wrappers
│   │   └── styles/          # Design tokens, animations, and global CSS
│   ├── .env.example
│   ├── vercel.json          # SPA rewrite rules for Vercel
│   └── vite.config.js
├── server/                  # Node.js + Express backend
│   ├── config/              # MongoDB connection and default admin seeder
│   ├── controllers/         # MVC route controllers
│   ├── middleware/          # JWT auth, role guards, and Multer upload validation
│   ├── models/              # Mongoose schemas (User, Stream, Subject, Topic, Question, Interview, Resume)
│   ├── routes/              # Express API routers
│   ├── seeds/               # Idempotent 45-stream curriculum seed
│   ├── uploads/             # Private local resume uploads (gitignored)
│   ├── utils/               # Evaluator, email, query helpers, safe file storage
│   ├── .env.example
│   └── index.js
├── .gitignore
├── render.yaml              # Render free-tier deployment blueprint
└── README.md
```

---

## Local Development Setup

### Prerequisites
- Node.js 18+ and npm
- A MongoDB Atlas cluster (M0 free tier) or local MongoDB instance

### 1. Install Dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 2. Configure Environment Variables

Copy `server/.env.example` to `server/.env` and fill in your values (never commit `server/.env` to Git):

```bash
cd server
cp .env.example .env
```

#### Backend Variables (`server/.env`)

| Variable | Description |
| --- | --- |
| `PORT` | Backend server port (default `5000`) |
| `MONGO_URI` | MongoDB Atlas connection string targeting the `intervexa` database |
| `JWT_SECRET` | Strong random secret used to sign JWT tokens |
| `JWT_EXPIRES_IN` | Token expiration window (e.g. `7d`) |
| `CLIENT_URL` | Allowed frontend origin(s) for CORS (comma-separated if multiple) |
| `ADMIN_PASSWORD` | Password for auto-seeding the default admin (`vavdaraumesh14@gmail.com`) |
| `SMTP_HOST` | SMTP hostname (e.g. `smtp.gmail.com`) for password reset emails |
| `SMTP_PORT` | SMTP port (`587` for STARTTLS or `465` for SSL) |
| `SMTP_SECURE` | `true` for port `465`, `false` for port `587` |
| `SMTP_USER` | SMTP account email/username |
| `SMTP_PASS` | SMTP password or app-specific password |
| `SMTP_FROM` | Sender header (e.g. `INTERVEXA <no-reply@intervexa.app>`) |

#### Frontend Variables (`client/.env`)

Optional in local development because `client/vite.config.js` proxies `/api` to `http://localhost:5000`. Required when deploying the frontend separately:

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Public URL of the deployed backend API (e.g. `https://intervexa-api.onrender.com/api`) |

### 3. Start Backend & Seed Starter Content

Starting the backend automatically connects to MongoDB, seeds the default admin (if `ADMIN_PASSWORD` is set and the admin does not exist yet), and idempotently seeds all 45 streams, 101 subjects, 212 topics, and 808 starter questions:

```bash
cd server
npm run dev
```

You can also run the curriculum seeder standalone at any time (safe & idempotent):

```bash
cd server
npm run seed
```

### 4. Start Frontend

```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Production Build & Verification

```bash
# Lint & build frontend
cd client
npm run lint
npm run build

# Start backend in production mode
cd ../server
npm start
```

---

## Online Deployment Guide (Free Tier)

### 1. Database – MongoDB Atlas (M0 Free Tier)
1. Ensure your MongoDB Atlas cluster is active and has a database user with read/write access to `intervexa`.
2. Under **Network Access**, allow access from your backend host (for Render free tier without static outbound IPs, allow `0.0.0.0/0` temporarily or use Render's outbound IPs if available, keeping strong database credentials).

### 2. Backend – Render (Free Web Service)
1. Push your repository to GitHub (verify `.gitignore` excludes `node_modules/`, `.env`, and `server/uploads/`).
2. In Render, click **New + -> Web Service** (or **Blueprint** using `render.yaml`).
3. Configure:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
   - **Instance Type:** Free
4. Add all required environment variables from `server/.env.example` in Render's **Environment** tab (`MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL` set to your Vercel URL, `ADMIN_PASSWORD`, and optional `SMTP_*`).
5. Deploy and verify `https://<your-render-service>.onrender.com/api/health` returns `"database": "connected"`.

### 3. Frontend – Vercel (Free Tier)
1. In Vercel, import the same GitHub repository.
2. Configure:
   - **Root Directory:** `client`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add Environment Variable:
   - `VITE_API_URL` = `https://<your-render-service>.onrender.com/api`
4. Deploy. `client/vercel.json` handles SPA client-side routing fallbacks automatically.
5. Copy your live Vercel URL (`https://<your-app>.vercel.app`) and update `CLIENT_URL` in Render (redeploy/restart Render so CORS allows your live frontend origin).

---

## Important Note on Resume File Storage in Production

The current resume upload module stores files locally inside `server/uploads/resumes/` via Multer (`storageDriver: 'local'`), served privately through JWT-authenticated `/api/resumes/:id/download`.

- **Free-tier hosting limitation:** Render's free web service uses an **ephemeral filesystem**. Any files uploaded to local disk are wiped whenever the container restarts, redeploys, or spins down after inactivity.
- **Recommended free-tier persistent solution before public launch:** Connect `server/utils/resumeStorage.js` and `server/controllers/resumeController.js` to a free-tier object storage service such as **Cloudflare R2** (10 GB free), **Cloudinary** (free raw file storage), or **Supabase Storage** (1 GB free), storing the remote object key in `Resume.storedName` and setting `storageDriver: 'cloud'`.
