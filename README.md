# RentACar - Car Rental System

A full-stack car rental application with AI-powered recommendations, built with React, Express, and MongoDB.

## Features

- **Fleet Browsing** — Browse available cars with type filters (Sedan/SUV/Coupe) and availability badges
- **Booking System** — Rent cars with date selection and automatic cost calculation
- **AI Car Recommendations** — Tell the AI your preferences (budget, type, passengers, purpose) and get personalized suggestions via OpenRouter + Gemma 2 27B
- **Authentication** — Secure JWT-based login and registration
- **Role-Based Access Control** — Customer, Staff, and Admin roles with different permissions
- **Admin Dashboard** — Manage fleet (add/edit/delete cars) and view all bookings
- **User Profile** — Edit profile information and change password
- **My Bookings** — View personal booking history with cancel functionality
- **Dashboard Metrics** — Real-time stats: total cars, available, booked, maintenance, revenue
- **Offline Mode** — Graceful fallback to local data when backend is unavailable
- **Responsive Design** — Mobile-first UI with dark luxury theme

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 8, React Router 7 |
| **Styling** | Tailwind CSS v4 |
| **Backend** | Express 5, Mongoose 9 |
| **Database** | MongoDB Atlas |
| **Auth** | JWT + bcryptjs |
| **AI** | OpenRouter API + Google Gemma 2 27B |

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and fill in:
- `MONGODB_URI` — your MongoDB connection string
- `JWT_SECRET` — a random secret string
- `OPENROUTER_API_KEY` — your key from [openrouter.ai/keys](https://openrouter.ai/keys)

Then:
```bash
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** — the Vite dev server proxies `/api` to `localhost:3000`.

## Seed Accounts

These users are created automatically when the backend starts for the first time:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@rentacar.com | admin123 |
| **Staff** | jane@rentacar.com | jane123 |
| **Customer** | john@rentacar.com | john123 |

## AI Recommendations

1. Click **Find My Car** in the navbar
2. Set your preferences: budget, car type, passengers, purpose
3. Click **Find My Car** — the AI analyzes the fleet and returns personalized recommendations with match scores

Powered by **OpenRouter** + **Google Gemma 2 27B** (free tier).

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register new user | Public |
| POST | /api/auth/login | Login | Public |
| GET | /api/auth/me | Get current user | Protected |
| PUT | /api/auth/profile | Update profile | Protected |
| PUT | /api/auth/password | Change password | Protected |

### Cars
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/cars | List all cars | Public |
| GET | /api/cars/:id | Get car by ID | Public |
| POST | /api/cars | Add new car | Admin |
| PUT | /api/cars/:id | Update car | Admin |
| DELETE | /api/cars/:id | Delete car | Admin |

### Bookings
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/bookings/my | Get user's bookings | Protected |
| GET | /api/bookings | List all bookings | Admin/Staff |
| POST | /api/bookings | Create booking | Protected |
| PUT | /api/bookings/:id/cancel | Cancel booking | Owner/Admin |

### AI
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/ai/recommend | Get AI car recommendations | Public |

### Health
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/health | Server health check | Public |

## Project Structure

```
carrentalsystem/
├── frontend/
│   └── src/
│       ├── components/    # Navbar, CarCard, BookingModal, FilterBar, etc.
│       ├── context/       # AuthContext (JWT state management)
│       ├── pages/         # Home, Admin, Login, Register, Profile, MyBookings, FindMyCar
│       └── data/          # Fallback car data for offline mode
├── backend/
│   ├── config/            # MongoDB connection
│   ├── middleware/         # JWT protect, RBAC authorize, rate limiter
│   ├── models/            # User, Car, Booking (Mongoose schemas)
│   ├── server/
│   │   ├── controllers/   # Auth, Car, Booking, AI controllers
│   │   └── routes/        # Route definitions
│   └── validators/        # express-validator rules
├── .github/workflows/     # CI/CD pipeline (GitHub Actions)
├── postman/               # API test collections
├── render.yaml            # Render deployment config
└── netlify.toml           # Netlify deployment config
```

## Deployment

### Backend (Render)
1. Push to GitHub
2. Create a **Web Service** on Render
3. Set **Root Directory** to `backend`
4. Build: `npm install` | Start: `npm start`
5. Add env vars: `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN`, `OPENROUTER_API_KEY`

### Frontend (Netlify)
1. Connect your GitHub repo on Netlify
2. Set **Base Directory** to `frontend`
3. Build: `npm run build` | Publish: `dist`
4. Add env var: `VITE_API_URL=https://your-backend.onrender.com/api`

## CI/CD

A GitHub Actions workflow (`.github/workflows/deploy.yml`) runs on every push/PR to `main`:
- Installs frontend dependencies
- Runs oxlint
- Builds frontend
- Installs backend dependencies
