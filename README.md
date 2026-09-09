# E-Commerce

A full-stack e-commerce application built with React, Vite, Express, MongoDB, Cloudinary, and modern web APIs.

## Live Demo

### Customer Frontend
https://e-commerce-89x5.vercel.app/

### Admin Dashboard
https://e-commerce-8ja9.vercel.app/

### Backend API
https://e-commerce-two-azure-88.vercel.app/

## Project Structure

```text
E-Commerce/
├── frontend/   # Customer-facing React + Vite application
├── admin/      # Admin dashboard React + Vite application
└── backend/    # Express API and server-side services
```

## Features

- Product browsing and shopping flow
- User authentication and account management
- Cart and order management
- Admin product and order management
- Cloudinary-powered image handling
- AI-powered shopping/search functionality
- Payment integrations
- Newsletter functionality

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Tailwind CSS
- Axios
- Framer Motion
- Lucide React

### Admin

- React
- Vite
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- Cloudinary
- Stripe
- Razorpay
- Gemini API
- Nodemailer

## Environment Variables

Environment variables are intentionally not committed to the repository.

### Frontend

Create `frontend/.env`:

```env
VITE_BACKEND_URL=https://e-commerce-two-azure-88.vercel.app
```

### Admin

Create `admin/.env`:

```env
VITE_BACKEND_URL=https://e-commerce-two-azure-88.vercel.app
VITE_FRONTEND_URL=https://e-commerce-89x5.vercel.app
```

### Backend

Create `backend/.env` with the server-side variables required by your deployment, such as your MongoDB, Cloudinary, JWT, Gemini, payment, and email credentials.

Never commit real secret values to GitHub.

## Local Development

### 1. Clone the repository

```bash
git clone https://github.com/duttasirius/E-Commerce.git
cd E-Commerce
```

### 2. Start the backend

```bash
cd backend
npm install
npm run server
```

The backend runs locally on the port configured by `PORT` or `4000` by default.

### 3. Start the frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

### 4. Start the admin dashboard

Open another terminal:

```bash
cd admin
npm install
npm run dev
```

## Deployment

The application is deployed as three separate Vercel projects because the repository is a monorepo:

| App | Root Directory | Platform |
| --- | --- | --- |
| Frontend | `frontend` | Vercel |
| Admin | `admin` | Vercel |
| Backend | `backend` | Vercel |

The `development` branch is used for the current deployment workflow.

## Security Notes

- Keep `.env` files out of GitHub.
- Store production secrets in Vercel Environment Variables.
- Do not expose server-side API secrets in client-side Vite environment variables.

## License

This project is for educational and development purposes.
