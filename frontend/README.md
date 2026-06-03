# Store Rating Platform - Frontend

React.js frontend application for the Store Rating Platform.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open browser to `http://localhost:5173`

## Tech Stack

- **React** 18.2
- **React Router** v6
- **Tailwind CSS** for styling
- **Axios** for API calls
- **React Toastify** for notifications
- **Zustand** for state management
- **Vite** as build tool

## Project Structure

```
src/
├── api/              # Axios configuration
├── components/       # React components
│   ├── admin/        # Admin-specific components
│   ├── common/       # Shared components
│   ├── storeOwner/   # Store owner components
│   └── user/         # User components
├── context/          # React Context (Auth)
├── pages/            # Page components
├── App.jsx           # Main app component
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## Features

### Common Components
- **Navbar**: Role-based navigation
- **ProtectedRoute**: Route protection with role checking
- **SortableTable**: Sortable data table
- **StarRating**: Interactive star rating component
- **LoadingSpinner**: Loading indicator

### Pages
- Login / Register
- Update Password
- Admin Dashboard & Management
- User Store Browsing
- Store Owner Dashboard

## API Integration

The frontend communicates with the backend API at `http://localhost:5000/api`.

Axios interceptors handle:
- Automatic token attachment
- 401 redirect to login
- Error handling

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Development

```bash
npm run dev
```

Hot module replacement (HMR) is enabled for fast development.
