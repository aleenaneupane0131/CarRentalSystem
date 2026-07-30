# Car Rental System (RentACar) - Agentic AI Development Plan

## Week 1: React Setup + Fleet UI
- Initialize React + Vite
- Configure Tailwind CSS
- Create Navbar, CarCard, CarGrid
- Display 5 hardcoded cars
- Add availability badges
- Setup GitHub repository and dev branch

### Deliverable
Static fleet browsing UI.

---

## Week 2: State Management + Booking Interaction
- Manage cars using useState
- Create BookingModal
- Calculate rental cost
- Confirm and cancel bookings
- Track bookings in state
- Add car type filters
- Fleet dashboard metrics with useEffect

### Deliverable
Interactive booking workflow.

---

## Week 3: Backend REST API ✅
### Server Structure (`server/`)
- Controllers + Routes + Data architecture
- Express server with CORS + dotenv
- Vite proxy configured (`/api` → `localhost:3000`)
### 5 Endpoints
- `GET /api/cars` — returns all cars
- `POST /api/cars` — add new car (admin) with validation
- `POST /api/bookings` — `{ carId, startDate, endDate, customerName }` with auto cost calc
- `PUT /api/bookings/:id/cancel` — cancel booking, restore availability
- `GET /api/bookings` — returns all bookings
### Frontend Integration
- BookingModal: `customerName` + `startDate` + `endDate` inputs
- App.jsx: POST sends new payload, cancel uses PUT /:id/cancel
- Booking history tables show Customer, Start, End, Days, Total columns
- Postman collection (`postman/Week3_API_Tests.json`) with 8 test requests

### Deliverable
5-endpoint REST API with frontend–backend integration, tested via Postman.

---

## Week 4: MongoDB Integration ✅
### Mongoose Models
- `models/Car.js` — name, type (Sedan/SUV/Coupe), price, image, available, status
- `models/Booking.js` — carId (ObjectId ref), carName, customerName, startDate, endDate, days, totalCost
### Database Connection
- `config/db.js` — connectDB() with Mongoose 9, called in server/index.js before listen
- `.env` — MONGODB_URI with Atlas connection string
### 7 API Endpoints
- `GET /api/cars` — returns all cars (sorted by createdAt)
- `GET /api/cars/:id` — returns single car by ObjectId
- `POST /api/cars` — add new car with express-validator middleware
- `PUT /api/cars/:id` — update car with partial updates + validation
- `DELETE /api/cars/:id` — delete car by ObjectId
- `POST /api/bookings` — create booking with auto cost calc, updates car availability
- `PUT /api/bookings/:id/cancel` — cancel booking, restore car availability
- `GET /api/bookings` — returns all bookings (sorted by newest)
- `GET /api/health` — health check endpoint
### Frontend Integration
- Updated all components to use `_id` (MongoDB ObjectId) instead of numeric `id`
- Updated fallback data to use ObjectId format
- AdminPage shows truncated ObjectId in `#` column
### Polish
- Express-validator middleware wired into car routes (add/update/delete)
- Global error-handling middleware in app.js
- Configurable CORS via CORS_ORIGIN env var
- Request body size limit via express.json()
- Removed legacy backend files (root-level app.js, data/, routes/)
- Removed redundant `mongodb` npm package (Mongoose bundles its own driver)
- Added `start` script to package.json

### Deliverable
Persistent MongoDB application with 7 endpoints, validation, and error handling.

---

## Week 5: Authentication + RBAC ✅
### Backend
- User model with bcrypt password hashing and role enum (customer/staff/admin)
- Auth controller: register, login, getMe, updateProfile, changePassword
- JWT authentication with 30-day expiry
- Role-based access control middleware (protect + authorize)
- Protected routes: car CRUD (admin-only), bookings (authenticated)
- express-validator on all auth endpoints
- Rate limiting on login (10/15min) and registration (5/hr)
- Booking ownership checks and status tracking
- User-specific bookings endpoint (GET /my)
- Global error handler with MongoDB duplicate key handling

### Frontend
- AuthContext with login, register, logout, token persistence
- LoginPage with email/password validation and loading spinner
- RegisterPage with password strength indicator and confirm password
- ProtectedRoute component with role-based redirect
- ProfilePage: edit name/email, change password
- MyBookingsPage: view personal bookings with cancel
- Navbar: mobile hamburger menu, logout confirmation, My Bookings link
- AdminPage: Add/Edit/Delete car modals with RBAC
- ConfirmModal: reusable confirmation dialog
- LoadingSpinner: reusable loading component
- Booking status badges (active/completed/cancelled)

### Security Fixes
- Fixed .gitignore to properly ignore .env files
- Removed role from public registration (hardcoded to customer)
- Protected GET /api/bookings (admin/staff only)
- Added ownership check to cancelBooking
- Removed userId from booking responses
- Stronger JWT secret generated
- Password minimum increased to 8 characters

### Testing
- Postman collection: Week5_Auth_Tests.json (20+ requests)
- Auth, RBAC, and booking flow test coverage

### Deliverable
Secure authenticated system with full RBAC, profile management, and admin CRUD.

---

## Week 6: Deployment + CI/CD
- Configure environment variables
- Deploy backend to Render
- Deploy frontend to Netlify
- Configure SPA routing
- Create GitHub Actions workflow
- Production testing

### Deliverable
Live deployed application.

---

## Week 7: AI Integration (Gemini)
- Generate Gemini API key
- Create AI recommendation endpoint
- Build Find My Car assistant
- Design recommendation prompt
- Show AI recommendations
- Add loading and error handling
- Update README

### Deliverable
AI-powered car recommender.

---

## Final Outcome
- Customer booking system
- Fleet management
- Role-based authentication
- MongoDB persistence
- CI/CD deployment
- Gemini AI recommendations
