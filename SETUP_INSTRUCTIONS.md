# Train Booking System - Setup & Running Instructions

## Quick Start Guide

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Backend Server
Open a terminal and run:
```bash
npm run dev:server
```

You should see: `Server running on port 3001`

### Step 3: Start the Frontend
Open a NEW terminal (keep the backend running) and run:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

## Testing the Application

### 1. Login as Admin
Use these credentials to access the admin dashboard:
- **Email**: admin@railway.com
- **Password**: admin123

Admin features:
- View all bookings from all users
- Access reports and analytics
- View train occupancy data

### 2. Create a User Account
1. Click "Register here" on the login page
2. Fill in your details
3. After registration, you'll be automatically logged in

### 3. Search and Book Trains
1. Go to "Search Trains" from the navigation
2. Enter:
   - From: Mumbai
   - To: Delhi
   - Date: Any future date
   - Passengers: 1-10
3. Click "Search" to see available trains
4. Click "Book Now" on any train
5. Select your preferred class (1st, 2nd, or 3rd)
6. Enter passenger details
7. Click "Confirm Booking"

### 4. View Your Bookings
- Go to "My Bookings" to see all your bookings
- Filter by status (All/Confirmed/Cancelled)
- Cancel bookings if needed

## Sample Routes to Test

The system includes 8 pre-loaded trains:

1. Mumbai → Delhi
2. Delhi → Kolkata
3. Chennai → Bangalore
4. Mumbai → Kolkata
5. Delhi → Mumbai
6. Bangalore → Chennai
7. Hyderabad → Delhi
8. Mumbai → Goa

## User Stories Implementation Checklist

### Authentication & Session Management
- ✅ User registration with Caesar cipher encryption
- ✅ User login with JWT tokens
- ✅ Session management with localStorage
- ✅ Protected routes (login required)
- ✅ Logout functionality
- ✅ Admin-only route protection

### Train Search & Booking (User)
- ✅ Search trains by origin, destination, date
- ✅ Filter by number of passengers
- ✅ Display seat availability by class
- ✅ View train details (timings, fares)
- ✅ Book tickets with passenger details
- ✅ Dynamic seat allocation
- ✅ Multiple passenger booking (up to 10)
- ✅ Booking confirmation

### Booking Management (User)
- ✅ View booking history
- ✅ Filter bookings by status
- ✅ Display passenger details
- ✅ Display seat numbers
- ✅ Cancel bookings
- ✅ Show booking dates and travel dates

### Admin Features
- ✅ View all bookings across all users
- ✅ Display user information with bookings
- ✅ Places visited by class report
- ✅ Bookings per quarter report
- ✅ Train occupancy report
- ✅ Filter bookings by status

### Database Features
- ✅ PostgreSQL database (Supabase)
- ✅ Row Level Security (RLS) policies
- ✅ Foreign key constraints
- ✅ Proper indexing
- ✅ Sample train data
- ✅ User roles (user/admin)

### Security Features
- ✅ Password encryption (Caesar cipher)
- ✅ JWT authentication
- ✅ Protected API endpoints
- ✅ Role-based access control
- ✅ Input validation
- ✅ Error handling

### UI/UX Features
- ✅ Responsive design
- ✅ Clean navigation
- ✅ Loading states
- ✅ Error messages
- ✅ Success confirmations
- ✅ Intuitive booking flow
- ✅ Professional design
- ✅ 404 error page

## Troubleshooting

### Backend Server Won't Start
- Make sure port 3001 is not in use
- Check that all dependencies are installed (`npm install`)
- Verify environment variables in `.env` file

### Frontend Won't Connect to Backend
- Ensure backend server is running on port 3001
- Check browser console for errors
- Verify API_URL in `src/services/api.ts` is set to `http://localhost:3001/api`

### Database Connection Issues
- Verify Supabase credentials in `.env` file
- Check internet connection
- Ensure Supabase project is active

### Login Issues
- For admin: Use `admin@railway.com` / `admin123`
- For new users: Register first, then login
- Clear browser localStorage if issues persist

### Booking Fails
- Ensure train has available seats in selected class
- Verify all passenger details are filled correctly
- Check that travel date is not in the past
- Maximum 10 passengers per booking

## Architecture Overview

### Backend (Express Server)
- **Port**: 3001
- **Authentication**: JWT tokens with 24-hour expiry
- **Password Security**: Caesar cipher (shift 3)
- **Database**: Supabase (PostgreSQL)

### Frontend (React + Vite)
- **Port**: 5173 (development)
- **State Management**: Context API (AuthContext)
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

### Database Structure
- **users**: User accounts and roles
- **trains**: Train information
- **bookings**: Booking records
- **passengers**: Passenger details

## API Testing with curl

### Register User
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123","fullName":"Test User"}'
```

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

### Search Trains
```bash
curl "http://localhost:3001/api/trains/search?origin=Mumbai&destination=Delhi"
```

## Production Deployment Notes

1. Build the frontend:
```bash
npm run build
```

2. Set environment variables for production:
- Update API URL in frontend
- Set JWT_SECRET for backend
- Configure CORS for production domain

3. Deploy backend and frontend separately or together

4. Ensure Supabase database is accessible from production environment

## Support

For issues or questions:
1. Check this documentation
2. Review browser console for errors
3. Check backend server logs
4. Verify database connections

## Next Steps

After successfully running the application, you can:
1. Create test bookings
2. Test the admin dashboard
3. Generate reports
4. Test booking cancellation
5. Verify seat allocation logic
6. Test with multiple users

Enjoy using the Train Booking System!
