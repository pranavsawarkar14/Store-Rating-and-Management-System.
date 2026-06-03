# Store Rating Platform - Quick Start

Get the application running in 5 minutes!

## Prerequisites
- Node.js installed
- MySQL running

## Step 1: Create Database (30 seconds)
```sql
CREATE DATABASE store_ratings_db;
```

## Step 2: Backend Setup (2 minutes)
```bash
cd backend
npm install
# Edit .env file with your MySQL password
npm run dev
```

## Step 3: Frontend Setup (2 minutes)
```bash
# Open new terminal
cd frontend
npm install
npm run dev
```

## Step 4: Open Browser
Navigate to: `http://localhost:5173`

## Test Login
**Admin**: admin@storerating.com / Admin@1234

## Done! 🎉

See SETUP.md for detailed instructions.

## Common Issues

**MySQL Connection Error?**
- Check password in `backend/.env`

**Port Already in Use?**
- Backend: Change PORT in `.env`
- Frontend: Vite will auto-select another port

**Tables Not Created?**
- Restart backend server - it auto-creates tables

## What's Included

✅ 6 sample user accounts (admin, users, store owners)
✅ 2 sample stores with ratings
✅ Full authentication system
✅ Role-based dashboards
✅ Interactive rating system

## Test Different Roles

1. **Admin** (admin@storerating.com)
   - View metrics dashboard
   - Manage users and stores
   - Create new users/stores

2. **User** (user1@example.com)
   - Browse stores
   - Rate stores (1-5 stars)
   - Update ratings

3. **Store Owner** (owner1@example.com)
   - View store dashboard
   - See customer ratings
   - Check average rating

All passwords end with: `@1234` or `@Pass!`

## Next Steps

- Read SETUP.md for detailed setup
- Check CHECKLIST.md for all features
- See README.md for documentation
