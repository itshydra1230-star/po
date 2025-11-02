# Railway Backend (Node + Express + MySQL)

This backend implements API endpoints that match the provided React frontend (Vite). It uses Express, MySQL, JWT authentication and bcryptjs for password hashing.

## Quick start

1. Copy the folder to your machine or run the database init script included.
2. Create a `.env` file in the project root with the following values (example):

```
PORT=3001
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=railway_system
JWT_SECRET=change_this_secret
FRONTEND_ORIGIN=http://localhost:5173
```

3. Install dependencies:
```bash
npm install
```

4. Initialize database:
 - Run the SQL file `sql/init.sql` manually in your MySQL server (or use a GUI) to create schema.
 - Then run the seed script to add sample data and an admin user:
```bash
npm run seed
```

5. Start server:
```bash
npm start
```

API base: `http://localhost:3001/api`

## Notes
- Admin user is created by the seed script with email `admin@railway.com` and password `admin123`.
- Use `.env` to set secrets and DB credentials.
