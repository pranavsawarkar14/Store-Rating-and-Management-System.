# Store Rating Platform - Complete Setup Guide

## Prerequisites

Before starting, ensure you have:
- Node.js v16 or higher installed
- MySQL 8.0 or higher installed and running
- npm or yarn package manager
- A code editor (VS Code recommended)

## Step-by-Step Setup

### 1. Database Setup

Open MySQL command line or MySQL Workbench and execute:

```sql
CREATE DATABASE store_ratings_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Verify the database was created:
```sql
SHOW DATABASES;
```

### 2. Backend Setup

#### A. Navigate to backend directory
```bash
cd backend
```

#### B. Install dependencies
```bash
npm install
```

This will install:
- express
- mysql2
- sequelize
- bcrypt
- jsonwebtoken
- express-validator
- dotenv
- cors
- helmet
- express-rate-limit

#### C. Configure environment variables

Edit the `.env` file with your MySQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=store_ratings_db
DB_USER=root
DB_PASS=your_mysql_password_here
JWT_SECRET=your_very_long_random_jwt_secret_key_change_this_in_production
JWT_EXPIRES_IN=7d
```

**Important**: Change `DB_PASS` to your actual MySQL root password!

#### D. Start the backend server
```bash
npm run dev
```

You should see:
```
✅ Database connection established successfully.
✅ Database models synchronized.
Seeding database...
✅ Database seeded successfully!

📋 Sample Login Credentials:
Admin: admin@storerating.com / Admin@1234
User: user1@example.com / User1@Pass!
Store Owner: owner1@example.com / Owner1@Pass!

🚀 Server is running on http://localhost:5000
📡 API endpoint: http://localhost:5000/api
```

### 3. Frontend Setup

Open a NEW terminal window (keep backend running).

#### A. Navigate to frontend directory
```bash
cd frontend
```

#### B. Install dependencies
```bash
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- axios
- tailwindcss
- react-toastify
- zustand
- vite

#### C. Start the frontend development server
```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 4. Access the Application

Open your browser and navigate to: `http://localhost:5173`

## Default Login Credentials

### Administrator
- **Email**: admin@storerating.com
- **Password**: Admin@1234
- **Access**: Full system administration

### Normal User 1
- **Email**: user1@example.com
- **Password**: User1@Pass!
- **Access**: Browse and rate stores

### Normal User 2
- **Email**: user2@example.com
- **Password**: User2@Pass!
- **Access**: Browse and rate stores

### Store Owner 1
- **Email**: owner1@example.com
- **Password**: Owner1@Pass!
- **Access**: Manage "The Grand Central Marketplace"

### Store Owner 2
- **Email**: owner2@example.com
- **Password**: Owner2@Pass!
- **Access**: Manage "Sunset Boulevard Retail Outlet"

## Testing the Application

### 1. Test Admin Features
1. Login as admin (admin@storerating.com / Admin@1234)
2. View dashboard with metrics
3. Navigate to "Users" and test filtering/sorting
4. Try adding a new user
5. Navigate to "Stores" and test filtering/sorting
6. Try adding a new store

### 2. Test User Features
1. Login as user1 (user1@example.com / User1@Pass!)
2. Browse stores
3. Search for a store
4. Rate a store you haven't rated yet
5. Edit your rating on a previously rated store
6. Try the "Update Password" feature

### 3. Test Store Owner Features
1. Login as owner1 (owner1@example.com / Owner1@Pass!)
2. View your store's dashboard
3. Check the average rating
4. View the list of customers who rated your store
5. Try the "Update Password" feature

## Troubleshooting

### Backend Issues

**Problem**: "Access denied for user 'root'@'localhost'"
- **Solution**: Check your MySQL password in `.env` file

**Problem**: "Unknown database 'store_ratings_db'"
- **Solution**: Create the database using the SQL command in step 1

**Problem**: "Port 5000 already in use"
- **Solution**: Change PORT in `.env` file or kill the process using port 5000

### Frontend Issues

**Problem**: "Cannot connect to backend"
- **Solution**: Ensure backend is running on port 5000

**Problem**: "Port 5173 already in use"
- **Solution**: Kill the process or Vite will automatically use another port

**Problem**: Styles not loading
- **Solution**: Run `npm install` again and restart dev server

### Database Issues

**Problem**: Tables not created
- **Solution**: Delete the database, recreate it, and restart backend server

**Problem**: Seed data not appearing
- **Solution**: Check console for errors. Database might already have data.

## Verification Checklist

- [ ] MySQL is running
- [ ] Database `store_ratings_db` exists
- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 5173
- [ ] Can login as admin
- [ ] Can login as user
- [ ] Can login as store owner
- [ ] Can create new user (admin)
- [ ] Can create new store (admin)
- [ ] Can rate a store (user)
- [ ] Can update rating (user)
- [ ] Can view store dashboard (store owner)
- [ ] All tables are sortable
- [ ] Form validations work
- [ ] Toast notifications appear
- [ ] Password change works

## Next Steps

1. Explore all features with different user roles
2. Test edge cases (invalid inputs, duplicate emails, etc.)
3. Review the code structure in both backend and frontend
4. Customize styles in Tailwind config
5. Add more features as needed

## Support

For issues or questions:
1. Check console logs in browser (F12)
2. Check terminal output for backend errors
3. Review the README.md files in backend and frontend directories
