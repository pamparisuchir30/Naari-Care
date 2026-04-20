# 🌸 NaariCare – Women's Health Companion

A complete multi-page web application for women's health management.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Login / Register page |
| `pages/dashboard.html` | Main dashboard with health overview |
| `pages/cycle.html` | Menstrual cycle prediction & calendar |
| `pages/mood.html` | Mood & emotion tracker |
| `pages/pcos.html` | PCOS/PCOD risk assessment quiz |
| `pages/wellness.html` | Virtual wellness room (breathing, meditation, sounds) |
| `pages/plans.html` | Personalised diet, fitness & nutrition plans |
| `pages/profile.html` | User profile & settings |

## How to Run

### Option 1 – Open directly in browser
Double-click `index.html` — no server needed. All pages are plain HTML/CSS/JS.

### Option 2 – Local server (recommended)
```bash
# Python
python -m http.server 8080

# Node.js
npx serve .
```
Then open `http://localhost:8080`

## Demo Login
- Enter **any email** and **any password** to log in
- Data is stored in browser `localStorage`

## Tech Stack
- Pure HTML5 / CSS3 / Vanilla JavaScript
- Google Fonts: Playfair Display + DM Sans
- No external JS frameworks or dependencies
- localStorage for session & data persistence

## Features
- ✅ Responsive design (mobile & desktop)
- ✅ Login & registration with form validation
- ✅ Cycle calendar with phase visualization
- ✅ AI-style menstrual cycle prediction (Linear Regression model described)
- ✅ Symptom logger
- ✅ Mood tracker with weekly chart & insights
- ✅ 4-step PCOS/PCOD symptom quiz with risk scoring
- ✅ Virtual Wellness Room: breathing, timer, affirmations, ambient sounds
- ✅ Diet plans customised per cycle phase
- ✅ Fitness plans with intensity guide per phase
- ✅ Nutrition panel with supplement recommendations
- ✅ Weekly schedule planner
- ✅ Profile & notification settings
