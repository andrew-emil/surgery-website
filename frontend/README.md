# Surgical Logbook System - Frontend

This is the React frontend for the Surgical Logbook Management System. It handles surgical scheduling, medical code inputs, user authentication (JWT + OTP), and multi-role dashboards (Admin, Doctor, Trainee).

## Tech Stack
- **Framework:** React + Vite
- **Routing:** React Router DOM
- **UI Components:** Material UI (MUI)
- **State Management:** React Context + Hooks
- **Network Requests:** Axios
- **Real-Time Connections:** Socket.io-client

## Getting Started

1. Copy `.env.example` to `.env` and fill in the environment variables.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Architecture Notes
- Uses Strict Role-Based routing limits.
- Features multi-step forms utilizing optimized state isolation to prevent redundant re-renders.
