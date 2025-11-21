# Shri Balaji Pipes and Electricals - Web App

Full-stack application for managing hardware store business, including transactions, expenses, and analytics.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Recharts
- **Backend**: Node.js, Express, MongoDB
- **Authentication**: JWT

## Prerequisites
- Node.js installed
- MongoDB installed and running locally (or use MongoDB Atlas)
> [!IMPORTANT]
> This application requires a running MongoDB instance. If you are running locally, ensure `mongod` is started. If using a cloud database, update `MONGO_URI` in `server/.env`.

## Local Setup

### 1. Backend Setup
```bash
cd server
npm install
# Create a .env file with:
# MONGO_URI=mongodb://localhost:27017/shri_balaji_traders
# JWT_SECRET=your_secret_key
# PORT=5000

# Seed the database (optional)
node seed.js

# Start the server
npm start
# Server runs on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
# App runs on http://localhost:5173
```

## Deployment Guide

### Backend (Render)
1. Create a new Web Service on Render.
2. Connect your repository.
3. Set Build Command: `npm install`
4. Set Start Command: `node index.js`
5. Add Environment Variables: `MONGO_URI`, `JWT_SECRET`.

### Frontend (Vercel)
1. Import project to Vercel.
2. Set Build Command: `npm run build`
3. Set Output Directory: `dist`
4. Add Environment Variable: `VITE_API_URL` (if you parameterized the API URL in frontend).
   *Note: In the current code, API URL is hardcoded to localhost. You should update `client/src/context/AuthContext.jsx` and other files to use `import.meta.env.VITE_API_URL` for production.*

## Features
- **Dashboard**: View total revenue, expenses, and profit.
- **Transactions**: Add and view daily sales.
- **Expenses**: Track business costs.
- **Auth**: Admin and Staff login.
