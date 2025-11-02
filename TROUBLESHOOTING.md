# Troubleshooting Guide

## Common Issues and Solutions

### 1. Backend Server Won't Start

**Error: "Port 3001 is already in use"**
```bash
# Find and kill the process using port 3001
# On Linux/Mac:
lsof -ti:3001 | xargs kill -9

# Or use a different port by modifying server/index.js:
# const PORT = process.env.PORT || 3002;
```

**Error: "Cannot find module"**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### 2. Frontend Issues

**Error: "Failed to fetch" or "Network Error"**
- Ensure backend server is running on port 3001
- Check browser console for CORS errors
- Verify API_URL in `src/services/api.ts`

**White screen / Nothing displays**
```bash
# Clear browser cache and localStorage
# In browser console:
localStorage.clear()
# Then refresh the page
```

**Login button doesn't work**
- Check browser console for errors
- Verify backend is running
- Test API directly: `curl http://localhost:3001/api/health`

### 3. Authentication Issues

**Can't login as admin**
- Email: `admin@railway.com` (exact spelling)
- Password: `admin123` (case-sensitive)
- If still fails, check backend logs

**Stuck in login loop**
```javascript
// Clear localStorage in browser console:
localStorage.removeItem('token')
localStorage.removeItem('user')
// Then refresh and try again
```

**"Invalid or expired token"**
- Token expires after 24 hours
- Logout and login again
- Clear localStorage and refresh

### 4. Booking Issues

**"Not enough seats available"**
- Check seat availability before booking
- Try a different class
- Verify passenger count doesn't exceed 10

**Booking not showing in history**
- Refresh the page
- Check if booking was actually created (check backend logs)
- Verify you're logged in as the correct user

**Dynamic seat allocation fails**
- Maximum 10 passengers per booking
- Ensure selected class has enough seats
- Check backend logs for errors

### 5. Database Issues

**"Failed to fetch trains" / "Database error"**
- Verify Supabase credentials in `.env`
- Check internet connection
- Ensure Supabase project is active
- Test database connection:
```bash
# In browser console after login:
fetch('http://localhost:3001/api/trains')
  .then(r => r.json())
  .then(console.log)
```

**No trains showing in search**
- Check that trains exist in database
- Verify origin/destination spelling
- Try without filters first
- Check backend console for SQL errors

### 6. Admin Features

**Can't access admin dashboard**
- Ensure logged in as admin user
- Check user role in database
- Verify token has correct role claim

**Reports showing "No data"**
- Create some bookings first
- Refresh the page
- Check backend logs for API errors

### 7. Build Issues

**"Build failed" error**
```bash
# Clear build cache
rm -rf dist
rm -rf node_modules/.vite

# Rebuild
npm run build
```

**TypeScript errors**
```bash
# Run type checker
npm run typecheck

# Common fix: restart TypeScript server in VS Code
# Cmd+Shift+P -> "TypeScript: Restart TS Server"
```

## Debug Mode

### Enable Backend Logging
In `server/index.js`, errors are already logged. Check terminal output.

### Enable Frontend Debugging
Open browser DevTools:
- **Console**: See JavaScript errors
- **Network**: See API calls and responses
- **Application**: Check localStorage values

### Test API Endpoints Directly

**Health Check:**
```bash
curl http://localhost:3001/api/health
```

**Get All Trains:**
```bash
curl http://localhost:3001/api/trains
```

**Search Trains:**
```bash
curl "http://localhost:3001/api/trains/search?origin=Mumbai&destination=Delhi"
```

**Login (get token):**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@railway.com","password":"admin123"}'
```

**Get Bookings (with token):**
```bash
TOKEN="your-jwt-token-here"
curl http://localhost:3001/api/bookings/history \
  -H "Authorization: Bearer $TOKEN"
```

## Environment Issues

### Check Environment Variables
```bash
# Verify .env file exists and has correct values
cat .env

# Required variables:
# VITE_SUPABASE_URL=...
# VITE_SUPABASE_ANON_KEY=...
```

### Reset Environment
```bash
# Backup your .env first!
# Then restart both servers:
# Terminal 1:
npm run dev:server

# Terminal 2:
npm run dev
```

## Browser-Specific Issues

### Chrome/Edge
- Clear cache: Ctrl+Shift+Delete
- Disable extensions temporarily
- Try incognito mode

### Firefox
- Clear cache: Ctrl+Shift+Delete
- Check console for CORS errors
- Disable tracking protection temporarily

### Safari
- Enable developer tools
- Clear website data
- Check console for errors

## Performance Issues

**Slow page load:**
- Check internet connection
- Clear browser cache
- Restart development servers

**API calls timing out:**
- Check backend server is responsive
- Verify database connection
- Check network tab in DevTools

## Data Issues

### Reset Database to Initial State
If you need to start fresh, you can:
1. Delete all bookings from Supabase dashboard
2. The trains and admin user will remain
3. Create new user accounts as needed

### Verify Sample Data
```sql
-- Run in Supabase SQL editor to check trains:
SELECT COUNT(*) FROM trains;
-- Should return 8

-- Check admin user:
SELECT email, role FROM users WHERE role = 'admin';
-- Should return admin@railway.com
```

## Still Having Issues?

### Checklist:
- [ ] Node.js version 16 or higher installed
- [ ] All dependencies installed (`npm install`)
- [ ] `.env` file exists with correct values
- [ ] Backend server running on port 3001
- [ ] Frontend server running on port 5173
- [ ] Internet connection active (for Supabase)
- [ ] Browser is up to date
- [ ] No firewall blocking localhost connections

### Get Help:
1. Check backend terminal for error messages
2. Check browser console for frontend errors
3. Review the `SETUP_INSTRUCTIONS.md` file
4. Verify all steps in `QUICK_START.md`

### Collect Debug Information:
```bash
# System info
node --version
npm --version

# Check if servers are running
curl http://localhost:3001/api/health
curl http://localhost:5173

# Check dependencies
npm list --depth=0
```

## Known Limitations

1. **Seat allocation**: Basic adjacent seating logic implemented
2. **Caesar cipher**: Simple encryption (shift by 3), not for production
3. **Session storage**: Uses localStorage (vulnerable to XSS)
4. **Real-time updates**: Requires page refresh to see others' bookings
5. **Payment**: Mock payment (no actual payment gateway)

## Tips for Development

1. **Hot Reload**: Frontend auto-reloads on file changes
2. **Backend Changes**: Restart backend server after changes
3. **Database Changes**: Use Supabase dashboard or migrations
4. **Testing**: Use separate test user accounts
5. **Logging**: Check both terminal outputs for errors

---

**If you encounter an issue not listed here:**
1. Check the error message carefully
2. Search for the error online
3. Check browser console and backend logs
4. Try the basic troubleshooting steps above
