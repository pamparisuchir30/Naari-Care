# 🌸 NaariCare — Women's Health Companion

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)](https://sqlite.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> A full‑stack, multi‑page web application that helps women track their menstrual health, mood, PCOS risk, and overall wellness — all in one beautiful, responsive dashboard.

---

## ✨ Live Preview

<!-- Replace the link below with your deployed URL or a GIF/screenshot -->
**[🚀 View Demo](#)** &nbsp;|&nbsp; **[📸 Screenshots](#-screenshots)**

---

## 🖼️ Screenshots

| Login / Register | Dashboard | Cycle Tracker |
|:---:|:---:|:---:|
| *(insert screenshot)* | *(insert screenshot)* | *(insert screenshot)* |

| Mood Tracker | PCOS Quiz | Wellness Room |
|:---:|:---:|:---:|
| *(insert screenshot)* | *(insert screenshot)* | *(insert screenshot)* |

> 💡 *Tip: Drag & drop images directly into the GitHub editor to get permanent `user-images.githubusercontent.com` links.*

---

## 🚀 Features

### 🔐 Authentication & Profiles
- Secure registration & login with **JWT** tokens
- Password hashing via **bcryptjs**
- Personalized user profile & settings

### 🩺 Health Tracking
- **Cycle Calendar** — visual phase tracking with predictions
- **AI‑Style Menstrual Prediction** — linear regression model for next‑cycle forecasting
- **Symptom Logger** — log daily symptoms tied to cycle days
- **Mood Tracker** — weekly mood chart with data‑driven insights

### 🧪 Assessments
- **PCOS / PCOD Risk Quiz** — 4‑step symptom quiz with risk scoring & recommendations

### 🧘 Wellness & Lifestyle
- **Virtual Wellness Room** — breathing exercises, meditation timer, affirmations, ambient sounds
- **Diet Plans** — nutrition recommendations customized per cycle phase
- **Fitness Plans** — workout intensity guides tailored to menstrual phases
- **Supplement Guide** — nutrition panel with evidence‑based recommendations
- **Weekly Schedule Planner** — organize meals, workouts & self‑care

### 📱 UX / UI
- Fully **responsive** design (mobile → desktop)
- Custom **Google Fonts** (Playfair Display + DM Sans)
- Smooth transitions & mobile‑first CSS

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend** | Node.js, Express.js |
| **Database** | SQLite (via `better-sqlite3`) |
| **Auth** | JWT (jsonwebtoken) + bcryptjs |
| **Styling** | Google Fonts, CSS Custom Properties |
| **Data Store** | SQLite (persistent) + localStorage (session cache) |

---

## 📁 Project Structure

```
naaricare/
├── index.html                 # Login / Register page
├── server.js                  # Express entry point
├── package.json
├── README.md
│
├── css/
│   └── shared.css             # Global styles & variables
│
├── js/
│   └── shared.js              # Common frontend utilities
│
├── pages/
│   ├── dashboard.html         # Main health overview
│   ├── cycle.html             # Menstrual cycle & calendar
│   ├── mood.html              # Mood tracker & charts
│   ├── pcos.html              # PCOS/PCOD risk assessment
│   ├── wellness.html          # Virtual wellness room
│   ├── plans.html             # Diet, fitness & nutrition plans
│   └── profile.html           # User profile & settings
│
├── routes/                    # Express API routes
│   ├── auth.js                # Register / Login / JWT
│   ├── cycle.js               # Cycle data & predictions
│   ├── mood.js                # Mood entries & analytics
│   └── pcos.js                # Quiz scoring & results
│
├── middleware/
│   └── auth.js                # JWT verification middleware
│
└── db/
    ├── database.js            # SQLite connection & schema
    └── naaricare.db           # Local SQLite database
```

---

## ⚡ Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) `v18+`
- npm (comes with Node.js)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/naaricare.git
cd naaricare
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm start
```

Or for development with auto‑reload (Node.js ≥ 18):

```bash
npm run dev
```

The backend will start at **`http://localhost:3001`**.

### 4. Open the app

Open your browser and navigate to:

```
http://localhost:3001
```

> The Express server serves the static frontend files and handles all API requests. No separate build step is required.

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/register` | Create a new account | ❌ |
| `POST` | `/api/auth/login` | Login & receive JWT | ❌ |
| `GET` | `/api/health` | Server health check | ❌ |
| `GET` | `/api/cycle/...` | Cycle data & predictions | ✅ |
| `GET/POST` | `/api/mood/...` | Mood entries & analytics | ✅ |
| `POST` | `/api/pcos/...` | PCOS quiz scoring | ✅ |

> All protected routes expect an `Authorization: Bearer <token>` header.

---

## 🧪 Demo Login

You can create a new account via the registration page, or use the app freely — the backend persists data in SQLite.

---

## 🤝 Contributing

Contributions are welcome! If you have ideas for new features, UI improvements, or bug fixes:

1. Fork the repository
2. Create your feature branch: `git checkout -b feat/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feat/amazing-feature`
5. Open a Pull Request

Please ensure your code follows the existing style and includes relevant comments.

---

## 📝 License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  Built with 💜 for women's health.
</p>

