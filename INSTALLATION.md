# Store Rating Platform - Complete Installation Guide

## 📋 Table of Contents
1. [System Requirements](#system-requirements)
2. [Pre-Installation Setup](#pre-installation-setup)
3. [Backend Installation](#backend-installation)
4. [Frontend Installation](#frontend-installation)
5. [First Run](#first-run)
6. [Verification](#verification)
7. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Required Software
- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher (comes with Node.js)
- **MySQL**: v8.0 or higher
- **Git**: Latest version (optional, for cloning)

### Recommended System Specs
- **RAM**: 4GB minimum, 8GB recommended
- **Disk Space**: 500MB free space
- **OS**: Windows 10/11, macOS 10.15+, or Linux

### Check Your Versions
```bash
node --version    # Should show v16+ 
npm --version     # Should show v7+
mysql --version   # Should show 8.0+
```

---

## Pre-Installation Setup

### 1. Install Node.js (if not installed)

**Windows:**
- Download from https://nodejs.org/
- Run installer and follow prompts
- Restart terminal after installation

**macOS:**
```bash
# Using Homebrew
brew install node
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nodejs npm

# CentOS/RHEL
sudo yum install nodejs npm
```

### 2. Install MySQL (if not installed)

**Windows:**
- Download MySQL Installer from https://dev.mysql.com/downloads/installer/
- Run installer, choose "Developer Default"
- Set root password during installation
- Start MySQL service

**macOS:**
```bash
# Using Homebrew
brew install mysql
brew services start mysql
mysql_secure_installation
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo mysql_secure_installation
```

### 3. Verify MySQL is Running

```bash
# Try to connect
mysql -u root -p
# Enter your password when prompted

# You should see:
# mysql>

# Type 'exit' to leave MySQL prompt
```

---

## Backend Installation

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Node Dependencies

This will install all required packages (Express, Sequelize, bcrypt, etc.)

```bash
npm install
```

**Expected output:**
```
added 150+ packages in 30s
```

### Step 3: Create MySQL Database

Open MySQL command line:

```bash
mysql -u root -p
```

Execute the following SQL:

```sql
CREATE DATABASE store_ratings_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Verify it was created
SHOW DATABASES;

-- You should see store_ratings_db in the list

-- Exit MySQL
exit
```

### Step 4: Configure Environment Variables

The `.env` file already exists. You need to update it with your MySQL password.

**Windows (using Notepad):**
```bash
notepad .env
```

**macOS/Linux:**
```bash
nano .env
# or
vim .env
```

**Update these lines:**
```env
DB_USER=root
DB_PASS=your_actual_mysql_password_here
```

**Important Notes:**
- Replace `your_actual_mysql_password_here` with your MySQL root password
- If you don't have a password, leave it blank: `DB_PASS=`
- Don't use quotes around the password
- Save and close the file

### Step 5: Verify Backend Files

Make sure these files exist:
```
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   └── server.js
├── .env
├── package.json
└── README.md
```

---

## Frontend Installation

### Step 1: Navigate to Frontend Directory

Open a **NEW** terminal window (keep backend terminal open).

```bash
cd frontend
```

### Step 2: Install Node Dependencies

```bash
npm install
```

**Expected output:**
```
added 200+ packages in 45s
```

This installs React, Tailwind CSS, Vite, and other dependencies.

### Step 3: Verify Frontend Files

Make sure these files exist:
```
frontend/
├── src/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## First Run

### Step 1: Start Backend Server

In the **backend terminal**:

```bash
npm run dev
```

**Expected output:**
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

**If you see errors, check Troubleshooting section below.**

### Step 2: Start Frontend Server

In the **frontend terminal**:

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Step 3: Open in Browser

1. Open your web browser
2. Navigate to: `http://localhost:5173`
3. You should see the login page

---

## Verification

### 1. Test Login

Try logging in as admin:
- **Email**: admin@storerating.com
- **Password**: Admin@1234

You should be redirected to the admin dashboard showing:
- Total Users: 6
- Total Stores: 2
- Total Ratings: 4

### 2. Test Navigation

Click through:
- Dashboard
- Users (should show 6 users)
- Stores (should show 2 stores)

### 3. Test User Role

1. Logout (button in top-right)
2. Login as user:
   - **Email**: user1@example.com
   - **Password**: User1@Pass!
3. You should see the stores list
4. Try rating a store

### 4. Test Store Owner Role

1. Logout
2. Login as store owner:
   - **Email**: owner1@example.com
   - **Password**: Owner1@Pass!
3. You should see your store dashboard with ratings

### ✅ If all tests pass, installation is successful!

---

## Troubleshooting

### Backend Issues

#### ❌ "Access denied for user 'root'@'localhost'"

**Problem**: Wrong MySQL password in .env file

**Solution**:
1. Open `backend/.env`
2. Update `DB_PASS` with correct password
3. Save file
4. Restart backend server (Ctrl+C, then `npm run dev`)

---

#### ❌ "Unknown database 'store_ratings_db'"

**Problem**: Database not created

**Solution**:
```bash
mysql -u root -p
CREATE DATABASE store_ratings_db;
exit
```

Then restart backend server.

---

#### ❌ "Port 5000 already in use"

**Problem**: Another application using port 5000

**Solution 1** - Use different port:
1. Edit `backend/.env`
2. Change `PORT=5000` to `PORT=5001`
3. Edit `frontend/vite.config.js`
4. Update proxy target to `http://localhost:5001`
5. Restart both servers

**Solution 2** - Kill process on port 5000:

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

**macOS/Linux:**
```bash
lsof -ti:5000 | xargs kill -9
```

---

#### ❌ "Cannot find module 'express'"

**Problem**: Dependencies not installed

**Solution**:
```bash
cd backend
rm -rf node_modules
rm package-lock.json
npm install
```

---

### Frontend Issues

#### ❌ "Failed to fetch" or "Network Error"

**Problem**: Backend not running or wrong port

**Solution**:
1. Make sure backend is running on port 5000
2. Check backend terminal for errors
3. Try accessing `http://localhost:5000/api/health` in browser
4. Should return: `{"status":"OK","message":"Store Rating API is running"}`

---

#### ❌ Styles not loading / Page looks broken

**Problem**: Tailwind CSS not compiled

**Solution**:
```bash
cd frontend
rm -rf node_modules
rm package-lock.json
npm install
npm run dev
```

---

#### ❌ "Port 5173 already in use"

**Problem**: Another Vite app running

**Solution**: Vite will automatically use the next available port (5174, 5175, etc.)
Just use the URL shown in your terminal.

Or kill the process:

**Windows:**
```bash
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F
```

**macOS/Linux:**
```bash
lsof -ti:5173 | xargs kill -9
```

---

### Database Issues

#### ❌ Tables not created automatically

**Solution**:
1. Drop and recreate database:
```sql
mysql -u root -p
DROP DATABASE IF EXISTS store_ratings_db;
CREATE DATABASE store_ratings_db;
exit
```

2. Restart backend server
3. Tables will be auto-created

---

#### ❌ Seed data not appearing

**Solution**:
The seed script only runs if database is empty.

To re-seed:
```sql
mysql -u root -p
USE store_ratings_db;
DELETE FROM ratings;
DELETE FROM stores;
DELETE FROM users;
exit
```

Then restart backend server.

---

### General Issues

#### ❌ "npm: command not found"

**Problem**: Node.js not installed or not in PATH

**Solution**:
1. Install Node.js from https://nodejs.org/
2. Restart terminal
3. Verify: `node --version`

---

#### ❌ Module build errors

**Problem**: Node modules corrupted

**Solution**:
```bash
# In affected directory (backend or frontend)
rm -rf node_modules
rm package-lock.json
npm cache clean --force
npm install
```

---

## Getting Help

If you're still having issues:

1. **Check the logs**:
   - Backend: Look at terminal output
   - Frontend: Check browser console (F12)

2. **Read the documentation**:
   - README.md - Project overview
   - SETUP.md - Detailed setup
   - QUICKSTART.md - Quick reference

3. **Verify prerequisites**:
   - Node.js version: `node --version`
   - MySQL running: `mysql -u root -p`
   - Ports available: 5000 and 5173

---

## Next Steps

After successful installation:

1. ✅ Read QUICKSTART.md for usage guide
2. ✅ Check CHECKLIST.md for all features
3. ✅ Review PROJECT_SUMMARY.md for architecture
4. ✅ Test all user roles
5. ✅ Explore the codebase

---

## Summary of Commands

**Backend:**
```bash
cd backend
npm install
# Edit .env with MySQL password
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Database:**
```sql
CREATE DATABASE store_ratings_db;
```

**Access:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Admin login: admin@storerating.com / Admin@1234

---

**Installation complete! 🎉**

You now have a fully functional Store Rating Platform running locally.
