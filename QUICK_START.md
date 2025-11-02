# Quick Start - Train Booking System

## Run the Application (2 Steps)

### Terminal 1 - Backend:
```bash
npm run dev:server
```

### Terminal 2 - Frontend:
```bash
npm run dev
```

### Access the App:
Open browser: `http://localhost:5173`

## Login Credentials

**Admin Account:**
- Email: `admin@railway.com`
- Password: `admin123`

**Or create your own account** by clicking "Register here"

## What to Test

### As a User:
1. Register/Login
2. Search trains (try: Mumbai → Delhi)
3. Book tickets
4. View booking history
5. Cancel bookings

### As Admin:
1. Login with admin credentials
2. View all bookings
3. Check reports (places by class, quarterly bookings)
4. View train occupancy

## Sample Train Routes

- Mumbai → Delhi
- Delhi → Kolkata
- Chennai → Bangalore
- Mumbai → Goa
- Hyderabad → Delhi
- Bangalore → Chennai

## Features Implemented

✅ User registration & login (Caesar cipher encryption)
✅ Session management (JWT + localStorage)
✅ Train search with filters
✅ Real-time seat availability
✅ Ticket booking (up to 10 passengers)
✅ Dynamic seat allocation
✅ Booking history with filters
✅ Booking cancellation
✅ Admin dashboard
✅ Admin reports & analytics
✅ Train occupancy reports
✅ Protected routes
✅ Error handling
✅ Responsive design

## Tech Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: Supabase (PostgreSQL)
- **Auth**: JWT + Caesar Cipher

## Need Help?

See `SETUP_INSTRUCTIONS.md` for detailed documentation.

---

**That's it! Start booking trains! 🚂**
