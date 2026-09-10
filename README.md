# 👗 Forever — AI Fashion E-Commerce

<p align="center"><img src="./docs/recruiter-hero.svg" alt="Forever recruiter overview" width="100%" /></p>

<p align="center"><strong>A production-deployed full-stack fashion commerce platform with an AI shopping assistant, customer storefront, dedicated admin dashboard, payments, media management and REST APIs.</strong></p>

<p align="center"><a href="https://e-commerce-89x5.vercel.app/">🛍️ Live Store</a> · <a href="https://e-commerce-8ja9.vercel.app/">🔐 Admin Dashboard</a> · <a href="https://github.com/duttasirius/E-Commerce">💻 Source Code</a></p>

## ⚡ At a Glance

| Area | Implementation |
|---|---|
| 🖥️ Storefront | React 19 + Vite + Tailwind CSS |
| 🧑‍💼 Admin | Separate React + Vite dashboard |
| ⚙️ Backend | Node.js + Express 5 REST API |
| 🗄️ Database | MongoDB + Mongoose |
| 🤖 AI | Google Gemini shopping assistant |
| 🔐 Auth | JWT + bcrypt |
| 💳 Payments | Stripe + Razorpay |
| ☁️ Media | Cloudinary |
| 📧 Communication | Nodemailer + EmailJS |
| ☁️ Deployment | Independent Vercel projects |

## 🚀 What I Built

Forever is structured as a real commerce monorepo with independently deployable customer, admin and backend applications.

```text
Customer Store ──┐
                 ├── Express API ── MongoDB
Admin Dashboard ─┘       │
                         ├── Cloudinary
                         ├── Stripe / Razorpay
                         ├── Gemini AI
                         └── Email services
```

### 🤖 AI Shopping Assistant

Customers can describe what they want conversationally instead of relying only on traditional keyword search. The assistant is integrated into the actual shopping experience and returns product discovery results rather than acting as a standalone chatbot.

### 🛍️ Customer Experience

- Product discovery and smart search
- Product details and responsive catalog UI
- Cart and checkout
- User authentication and account management
- Order creation and order management
- AI-assisted product discovery
- Motion-driven interactions

### 🧑‍💼 Admin Dashboard

A separate admin application provides operational workflows for:

- Product management
- Product image uploads
- Order management
- Store activity / inventory-oriented workflows
- Protected admin access

### 💳 Payments & Media

- Stripe checkout integration
- Razorpay integration
- Server-side payment handling
- Cloudinary product media
- Multi-image product management

### 🔐 Authentication & Backend

- JWT authentication
- bcrypt password hashing
- Protected API routes
- Express controllers / routes / models separation
- Environment-based production secrets
- Newsletter and transactional email functionality

## 🖼️ Real UI + Architecture Preview

<p align="center"><img src="./docs/frontend-demo.svg" alt="Forever storefront UI" width="49%" /><img src="./docs/admin-demo.svg" alt="Forever admin dashboard UI" width="49%" /></p>

## 🏗️ Architecture

```text
                  Customer Store
                  React + Vite
                       │
                       │ REST / Axios
                       ▼
                   Express 5
                ┌──────┼────────┐
                ▼      ▼        ▼
            MongoDB Cloudinary Gemini
                │                 │
                ├─ Users          └─ AI discovery
                ├─ Products
                ├─ Cart
                └─ Orders
                       │
             ┌─────────┴─────────┐
             ▼                   ▼
          Stripe              Razorpay

                  ▲
                  │ REST / Axios
                  │
             Admin Dashboard
                React + Vite
```

## 🧰 Technology Stack

**Customer Frontend:** React 19 · Vite · React Router · Tailwind CSS · Axios · Framer Motion · Lucide React

**Admin:** React · Vite · Tailwind CSS · Axios

**Backend:** Node.js · Express 5 · MongoDB · Mongoose · JWT · bcrypt · Multer · Nodemailer

**AI / Services:** Google Gemini · Stripe · Razorpay · Cloudinary · EmailJS

**Deployment:** Vercel · GitHub

## 🎯 Interview Talking Points

- Monorepo with independently deployable frontend, admin and API applications
- REST API organization using routes, controllers and models
- JWT authentication and protected resources
- Payment-provider integration and server-side handling
- Cloudinary media architecture
- Practical AI integration inside a commerce workflow
- Production environment configuration and Vercel deployment
- Responsive UI and admin/customer role separation

## 📁 Structure

```text
E-Commerce/
├── frontend/       # Customer storefront
├── admin/           # Admin dashboard
├── backend/         # Express API
└── docs/            # README product visuals
```

## 🔑 Local Development

```bash
git clone https://github.com/duttasirius/E-Commerce.git
cd E-Commerce

cd backend && npm install && npm run server
# second terminal
cd frontend && npm install && npm run dev
# third terminal
cd admin && npm install && npm run dev
```

Set MongoDB, JWT, Cloudinary, Gemini, payment and email credentials through environment variables. Never commit production secrets.

## 🌐 Production

| Application | Deployment |
|---|---|
| Customer Store | Vercel |
| Admin Dashboard | Vercel |
| Backend API | Vercel |

## 📌 Recruiter Snapshot

**Forever demonstrates:** React · Node · Express · MongoDB · REST APIs · authentication · AI integration · payments · Cloudinary · admin systems · responsive UI · monorepo architecture · production deployment.
