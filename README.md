# Store Rating Platform

A full-stack web application for rating and managing stores with role-based access control.

## 🚀 Tech Stack

### Backend
- **Framework**: Express.js (Node.js)
- **Database**: MySQL
- **ORM**: Sequelize
- **Authentication**: JWT with bcrypt
- **Validation**: express-validator

### Frontend
- **Framework**: React.js 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Notifications**: React Toastify

## 📋 Features

### Three User Roles

1. **System Administrator**
   - View dashboard with metrics (total users, stores, ratings)
   - Manage all users (create, view, filter, sort)
   - Manage all stores (create, view, filter, sort)
   - Assign store owners to stores

2. **Normal User**
   - Browse and search stores
   - Submit ratings (1-5 stars) for stores
   - Update existing ratings
   - View average ratings for each store
   - Change password

3. **Store Owner**
   - View store dashboard with average rating
   - See list of customers who rated the store
   - View individual ratings from customers
   - Change password

## 🔒 Security Features

- JWT-based authentication
- Bcrypt password hashing (12 salt rounds)
- Role-based access control middleware
- Rate limiting on authentication routes (20 requests per 15 minutes)
- Helmet for HTTP security headers
- CORS protection
- Input validation and sanitization
- Password complexity requirements

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env` file and update the values:
   - `DB_HOST`: MySQL host (default: localhost)
   - `DB_PORT`: MySQL port (default: 3306)
   - `DB_NAME`: Database name (default: store_ratings_db)
   - `DB_USER`: MySQL username
   - `DB_PASS`: MySQL password
   - `JWT_SECRET`: Your secret key for JWT (change in production!)

4. Create MySQL database:
```sql
CREATE DATABASE store_ratings_db;
```

5. Start the backend server:
```bash
npm run dev
```

The backend API will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🌱 Seed Data

The application automatically seeds the database with sample data on first run:

### Sample Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@storerating.com | Admin@1234 |
| User | user1@example.com | User1@Pass! |
| User | user2@example.com | User2@Pass! |
| User | user3@example.com | User3@Pass! |
| Store Owner | owner1@example.com | Owner1@Pass! |
| Store Owner | owner2@example.com | Owner2@Pass! |

### Sample Stores
- **The Grand Central Marketplace** - Owned by owner1
- **Sunset Boulevard Retail Outlet** - Owned by owner2

## 🔑 Password Requirements

All passwords must meet these criteria:
- Length: 8-16 characters
- At least one uppercase letter
- At least one special character (!@#$%^&*()_+-=[]{}';:"|,.<>/?)

## 🧪 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user (role: user)
- `POST /api/auth/login` - Login

### Admin Routes (requires admin role)
- `GET /api/admin/dashboard` - Dashboard metrics
- `POST /api/admin/users` - Create user
- `GET /api/admin/users` - List all users (with filters)
- `GET /api/admin/users/:id` - Get user details
- `GET /api/admin/stores` - List all stores
- `POST /api/admin/stores` - Create store

### User Routes (requires user role)
- `GET /api/user/stores` - List stores with ratings
- `POST /api/user/ratings` - Submit rating
- `PUT /api/user/ratings/:storeId` - Update rating
- `PUT /api/user/password` - Change password

### Store Owner Routes (requires store_owner role)
- `GET /api/store-owner/dashboard` - Store dashboard
- `PUT /api/store-owner/password` - Change password

## 🎨 UI Features

- Fully responsive design (mobile, tablet, desktop)
- Real-time form validation
- Interactive star rating component
- Sortable tables with visual indicators
- Loading spinners for async operations
- Toast notifications for user feedback
- Show/hide password toggles
- Modal dialogs for forms and details

## 📊 Database Schema

### Users Table
- id, name (20-60 chars), email, password (hashed), address (max 400 chars), role (enum)

### Stores Table
- id, name, email, address, owner_id (FK to users)

### Ratings Table
- id, user_id (FK), store_id (FK), rating (1-5)
- Unique constraint on (user_id, store_id)

## 🚦 Running the Project

1. Start MySQL server
2. Start backend: `cd backend && npm run dev`
3. Start frontend: `cd frontend && npm run dev`
4. Open browser to `http://localhost:5173`
5. Login with 🔑 Sample Credentials

                  Admin: admin@storerating.com / Admin@1234
                  User: user1@example.com / User1@Pass!
                  Store Owner: owner1@example.com / Owner1@Pass!

## 📝 License

ISC

## 👤 Author

Store Rating Platform Team
