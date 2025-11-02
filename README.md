# Train Ticket Booking System

A comprehensive train ticket booking system with user and admin functionalities built with React, Node.js/Express, and Supabase (PostgreSQL).

## Features

### User Features
- User Registration and Login with Caesar Cipher password encryption
- Search trains by origin, destination, date, and number of passengers
- View real-time seat availability across different classes (1st, 2nd, 3rd)
- Book tickets with passenger details
- View booking history
- Cancel bookings
- Protected routes with session management

### Admin Features
- View all bookings across all users
- Generate reports:
  - Places visited by class
  - Bookings per quarter
  - Train occupancy report
- Dashboard with quick stats

## Tech Stack

### Frontend
- React 18 with TypeScript
- React Router for navigation
- Tailwind CSS for styling
- Lucide React for icons

### Backend
- Node.js with Express
- Supabase (PostgreSQL) for database
- JWT for authentication
- Caesar Cipher for password encryption

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Supabase account (database already configured)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Environment variables are already configured in `.env`

### Running the Application

1. Start the backend server (in one terminal):
```bash
npm run dev:server
```

2. Start the frontend development server (in another terminal):
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Default Admin Credentials
- Email: admin@railway.com
- Password: admin123

## Database Schema

### Tables
- **users**: User accounts with role-based access
- **trains**: Train information with schedules and fares
- **bookings**: Booking records with travel details
- **passengers**: Passenger information linked to bookings

### Sample Data
The system comes pre-loaded with 8 sample trains covering various routes across India.

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - User login

### Trains
- GET `/api/trains` - Get all trains
- GET `/api/trains/search` - Search trains with filters
- GET `/api/trains/:id/availability` - Get seat availability

### Bookings
- POST `/api/bookings` - Create booking
- GET `/api/bookings/history` - Get user booking history
- PATCH `/api/bookings/:id/cancel` - Cancel booking

### Admin
- GET `/api/admin/bookings` - Get all bookings
- GET `/api/admin/reports/places-by-class` - Places report
- GET `/api/admin/reports/bookings-by-quarter` - Quarterly report
- GET `/api/admin/reports/train-occupancy` - Occupancy report

## Security Features

- Password encryption using Caesar Cipher (shift by 3)
- JWT-based authentication
- Protected routes on frontend and backend
- Row Level Security (RLS) policies on database
- Role-based access control (User/Admin)

## Project Structure

```
project/
├── server/
│   ├── index.js                 # Express server
│   ├── config/
│   │   └── supabase.js         # Database configuration
│   ├── middleware/
│   │   └── auth.js             # Authentication middleware
│   ├── routes/
│   │   ├── auth.js             # Auth routes
│   │   ├── trains.js           # Train routes
│   │   ├── bookings.js         # Booking routes
│   │   └── admin.js            # Admin routes
│   └── utils/
│       └── encryption.js       # Caesar cipher functions
└── src/
    ├── components/
    │   ├── Navbar.tsx          # Navigation bar
    │   └── ProtectedRoute.tsx  # Route protection
    ├── contexts/
    │   └── AuthContext.tsx     # Authentication context
    ├── pages/
    │   ├── Login.tsx           # Login page
    │   ├── Register.tsx        # Registration page
    │   ├── Home.tsx            # User home page
    │   ├── SearchTrains.tsx    # Train search
    │   ├── BookTicket.tsx      # Booking page
    │   ├── BookingHistory.tsx  # User bookings
    │   ├── AdminDashboard.tsx  # Admin home
    │   ├── AdminBookings.tsx   # All bookings
    │   ├── AdminReports.tsx    # Reports page
    │   ├── TrainOccupancy.tsx  # Occupancy report
    │   └── NotFound.tsx        # 404 page
    ├── services/
    │   └── api.ts              # API service layer
    └── App.tsx                 # Main app component
```

## Development Notes

- The backend server runs on port 3001
- The frontend dev server runs on port 5173
- All API calls are proxied to prevent CORS issues
- Database migrations are managed through Supabase
- Session management uses localStorage for token persistence

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

This project is part of a training program and is for educational purposes.
