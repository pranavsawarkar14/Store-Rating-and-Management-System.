# Store Rating Platform - Backend

Express.js REST API with MySQL database for the Store Rating Platform.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure `.env` file with your MySQL credentials

3. Create MySQL database:
```sql
CREATE DATABASE store_ratings_db;
```

4. Start the server:
```bash
npm run dev
```

## Environment Variables

- `PORT`: Server port (default: 5000)
- `DB_HOST`: MySQL host
- `DB_PORT`: MySQL port
- `DB_NAME`: Database name
- `DB_USER`: MySQL username
- `DB_PASS`: MySQL password
- `JWT_SECRET`: Secret key for JWT tokens
- `JWT_EXPIRES_IN`: Token expiration time (default: 7d)

## API Documentation

### Base URL
`http://localhost:5000/api`

### Authentication
All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Database Models

### User
- Bcrypt password hashing on create/update
- Instance method: `comparePassword(plainPassword)`
- Password never returned in responses

### Store
- Virtual field `averageRating` computed from ratings

### Rating
- Unique constraint on (user_id, store_id)
- Values: 1-5 (integer)

## Security Features

- JWT authentication
- Bcrypt password hashing (12 rounds)
- Role-based access control
- Rate limiting on auth routes
- Helmet security headers
- CORS protection
- Input validation with express-validator

## Seed Data

Database is automatically seeded on first run if empty.

Sample credentials:
- Admin: admin@storerating.com / Admin@1234
- User: user1@example.com / User1@Pass!
- Store Owner: owner1@example.com / Owner1@Pass!
