# 🛍️ Forever — AI-Powered Full-Stack E-Commerce

<p align="center">
  <strong>A production-deployed fashion commerce platform with an AI shopping assistant, customer storefront, admin dashboard, payments, media management, and a Node/Express API.</strong>
</p>

<p align="center">
  <a href="https://e-commerce-89x5.vercel.app/">Live Store</a> ·
  <a href="https://e-commerce-8ja9.vercel.app/">Admin Dashboard</a> ·
  <a href="https://e-commerce-two-azure-88.vercel.app/">API</a>
</p>

## ✨ Product Experience

The customer experience combines a modern fashion storefront with **AI-assisted product discovery**. Users can describe what they want in natural language instead of relying only on traditional filters and keywords.

![Forever customer storefront with AI shopping assistant](docs/frontend-demo.svg)

> **AI shopping assistant:** helps users discover products by intent, style, use case, and natural-language requests.

## 🧑‍💻 Admin Experience

A dedicated admin application provides a separate interface for managing the commerce operation — products, orders, inventory-oriented workflows, and store activity.

![Forever admin dashboard](docs/admin-demo.svg)

## 🚀 Live Demo

| Application | Live URL |
| --- | --- |
| 🛒 **Customer Store** | [Open Store](https://e-commerce-89x5.vercel.app/) |
| 🔐 **Admin Dashboard** | [Open Admin](https://e-commerce-8ja9.vercel.app/) |
| ⚙️ **Backend API** | [Open API](https://e-commerce-two-azure-88.vercel.app/) |

## 💡 Key Features

- 🤖 **AI shopping assistant** for conversational product discovery
- 🔎 Smart product search and discovery
- 👤 User authentication and account management
- 🛒 Cart and checkout workflow
- 📦 Order creation and order management
- 🧑‍💼 Dedicated admin dashboard
- 🖼️ Cloudinary-powered product image management
- 💳 Stripe and Razorpay payment integrations
- 📧 Newsletter and email functionality
- 📱 Responsive customer-facing UI
- ✨ Motion-driven interactions and polished product experience
- 🔐 Environment-based configuration for production secrets

## 🏗️ Architecture

```text
                         ┌─────────────────────┐
                         │   Customer Store     │
                         │   React + Vite       │
                         └──────────┬──────────┘
                                    │
                                    │ REST API
                                    ▼
                         ┌─────────────────────┐
                         │    Express API      │
                         │     Node.js         │
                         └──────┬──────┬───────┘
                                │      │
                    ┌───────────┘      └────────────┐
                    ▼                               ▼
             ┌─────────────┐                 ┌─────────────┐
             │   MongoDB   │                 │ Cloudinary  │
             │   Mongoose  │                 │    Media    │
             └─────────────┘                 └─────────────┘
                                ▲
                                │ REST API
                         ┌──────┴──────────┐
                         │  Admin Console  │
                         │  React + Vite   │
                         └─────────────────┘
```

## 🧰 Tech Stack

### Frontend

- **React 19** + **Vite**
- React Router
- Tailwind CSS
- Axios
- Framer Motion
- Lucide React
- EmailJS

### Backend

- **Node.js** + **Express 5**
- **MongoDB** + Mongoose
- JWT authentication
- bcrypt
- Cloudinary
- Stripe
- Razorpay
- Google Gemini APIs
- Nodemailer
- Multer

### Admin

- React + Vite
- Tailwind CSS
- Axios
- Dedicated admin workflows for products and orders

### Deployment

- **Vercel** — frontend, admin, and backend deployed independently from the monorepo
- GitHub — source control and branch-based deployment workflow

## 📁 Project Structure

```text
E-Commerce/
├── frontend/             # Customer-facing React + Vite app
│   ├── src/
│   ├── public/
│   └── package.json
│
├── admin/                # Admin React + Vite dashboard
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/              # Express API and server-side services
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── congifg/
│   └── server.js
│
└── docs/                 # README product visuals
```

## 🔌 API Areas

The backend exposes REST endpoints for:

- `/api/user` — authentication and user operations
- `/api/product` — product operations
- `/api/cart` — cart operations
- `/api/order` — orders and payments
- `/api/newsletter` — newsletter functionality
- `/api/chat` — AI shopping assistant

## 🔐 Environment Variables

Secrets are intentionally **not committed to GitHub**.

### Frontend

```env
VITE_BACKEND_URL=https://e-commerce-two-azure-88.vercel.app
```

### Admin

```env
VITE_BACKEND_URL=https://e-commerce-two-azure-88.vercel.app
VITE_FRONTEND_URL=https://e-commerce-89x5.vercel.app
```

### Backend

Configure the required server-side credentials in Vercel Environment Variables, including the appropriate MongoDB, JWT, Cloudinary, Gemini, payment, and email configuration.

> Never commit real API keys, passwords, database credentials, or other production secrets.

## 💻 Run Locally

### 1. Clone

```bash
git clone https://github.com/duttasirius/E-Commerce.git
cd E-Commerce
```

### 2. Backend

```bash
cd backend
npm install
npm run server
```

### 3. Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

### 4. Admin

Open another terminal:

```bash
cd admin
npm install
npm run dev
```

## ☁️ Deployment

This repository is a monorepo deployed as three independent Vercel projects:

| Project | Root Directory | Build | Output |
| --- | --- | --- | --- |
| Customer Store | `frontend` | `npm run build` | `dist` |
| Admin Dashboard | `admin` | `npm run build` | `dist` |
| Backend API | `backend` | Express/Vercel | — |

The current deployment workflow uses the `development` branch.

## 🎯 Engineering Highlights

- **Monorepo architecture** with independently deployable customer, admin, and API applications
- **AI integration** focused on a practical e-commerce use case rather than a standalone chatbot
- **RESTful backend** organized into routes, controllers, models, and integrations
- **Third-party service integration** across payments, media storage, email, and AI
- **Production deployment** with environment-specific configuration and Vercel
- **Responsive UI/UX** designed around real shopping workflows

## 📌 Recruiter Snapshot

**What this project demonstrates:**

> Full-stack React development · REST API design · MongoDB · Authentication · AI integration · Payments · Cloudinary · Admin systems · Responsive UI · Git/GitHub · Vercel deployment

## 📄 License

This project is for educational and development purposes.
