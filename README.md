# RentACar - Car Rental System

A full-stack car rental application built with React, Express, and MongoDB.

## Features

- **Fleet Browsing** - Browse available cars with type filters and availability badges
- **Booking System** - Rent cars with date selection and automatic cost calculation
- **Authentication** - Secure JWT-based login and registration
- **Role-Based Access Control** - Customer, Staff, and Admin roles with different permissions
- **Admin Dashboard** - Manage fleet (add/edit/delete cars) and view all bookings
- **User Profile** - Edit profile information and change password
- **My Bookings** - View personal booking history with cancel functionality
- **Responsive Design** - Mobile-first UI with dark luxury theme

## Tech Stack

**Frontend:**
- React 19 + Vite
- React Router v7
- Tailwind CSS v4

**Backend:**
- Express 5
- MongoDB + Mongoose 9
- JWT Authentication
- bcryptjs

## Setup

### Prerequisites
- Node.js 18+
- MongoDB Atlas account or local MongoDB

### Backend
```bash
cd backend
npm install
cp .env.example .env  # Configure your MongoDB URI and JWT secret
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies API requests to `http://localhost:3000`.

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

## Default Users

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@rentacar.com | admin123 |
| Staff | jane@rentacar.com | jane123 |
| Customer | john@rentacar.com | john123 |

## Project Structure

```
carrentalsystem/
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # Auth context
│   │   ├── pages/         # Route pages
│   │   └── data/          # Fallback data
│   └── package.json
├── backend/
│   ├── config/            # Database config
│   ├── middleware/         # Auth, rate limiter, async handler
│   ├── models/            # Mongoose schemas
│   ├── server/            # Express routes and controllers
│   ├── validators/        # express-validator rules
│   └── package.json
└── postman/               # API test collections
```
