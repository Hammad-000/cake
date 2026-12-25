# 🎂 Cakes Villa

[![Live Demo](https://img.shields.io/badge/Live-cakevillaa.vercel.app-blue?style=for-the-badge&logo=vercel)](https://cakevillaa.vercel.app/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

> Full-stack e-commerce web application for a bakery — browse signature cakes, place custom orders, and manage products through an admin role.

**Live Demo:** [cakevillaa.vercel.app](https://cakevillaa.vercel.app/)

---

## Table of Contents

- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Overview](#-api-overview)
- [Screenshots](#-screenshots)
- [Future Improvements](#-future-improvements)
- [Links](#-links)

---

## ✨ Features

- 🔐 **JWT Authentication** — secure register/login with hashed passwords (bcrypt)
- 👥 **Role-Based Access Control** — separate `user` and `admin` roles with protected routes
- 🛍️ **Product Catalog** — browse signature cakes & specialties
- 📦 **Order System** — customers can place custom cake orders
- 🖼️ **Image Upload** — product images uploaded to Cloudinary with file-type & size validation
- 🌙 **Dark / Light Theme** — theme toggle with Context API
- 📱 **Responsive UI** — built mobile-first
- 🔒 **Protected API Routes** — middleware-based auth & authorization

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Axios, Context API |
| Backend | Node.js, Express |
| Database | MongoDB (Mongoose) |
| Auth | JWT, bcrypt |
| Storage | Cloudinary, Multer |

## 📁 Project Structure

```javascript
src/
├── assets/       # Images & static files
├── components/   # Reusable UI components
├── context/      # AuthContext, ThemeContext
├── data/         # Static data
├── pages/        # Route pages
├── services/     # API layer (Axios instance)
├── utils/        # Helper functions
├── App.jsx
└── main.jsx
```

## 🚀 Getting Started

**Prerequisites:** Node.js 18+

```bash
# 1. Clone the repo
git clone https://github.com/Hammad-000/cake.git
cd cake

# 2. Install dependencies
npm install

# 3. Set up environment variables
# Create a .env file in the root:
echo "VITE_API_URL=http://localhost:3000" > .env

# 4. Start the dev server
npm run dev
```

The app runs at `http://localhost:5173` (make sure the [backend](https://github.com/Hammad-000/cakes-backend) is running too).

> 💡 **Trying the admin side?** Mention in this section how to get admin access — e.g. a seeded test admin account, or a note that admin role has to be set manually in the database. Right now a visitor cloning the repo has no way to reach the admin dashboard.

## 🔑 Environment Variables

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Backend API base URL |

## 🌐 API Overview

Base URL: `https://cakes-backend-gamma.vercel.app`

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login and receive JWT |
| `GET` | `/api/auth/profile` | Get logged-in user's profile |
| `GET` | `/api/products` | Fetch product catalog |
| `POST` | `/api/orders` | Place an order |
| `POST` | `/api/upload` | Image upload (Cloudinary) |

> Full endpoint documentation: [cakes-backend repo](https://github.com/Hammad-000/cakes-backend)

## 📸 Screenshots

<table>
  <tr>
    <td><img width="100%" alt="Cakes Villa home page" src="https://github.com/user-attachments/assets/77102294-99b8-476a-976e-25121300ecb0" /></td>
    <td><img width="100%" alt="Cakes Villa product catalog" src="https://github.com/user-attachments/assets/f96c9030-a04c-4195-9d55-49cc765719f3" /></td>
  </tr>
  <tr>
    <td><img width="100%" alt="Cakes Villa order page" src="https://github.com/user-attachments/assets/4a676db4-5efb-40bd-a71c-aec99cb52da8" /></td>
    <td><img width="100%" alt="Cakes Villa admin dashboard" src="https://github.com/user-attachments/assets/15f91e28-d5de-4602-b532-f27ee06bba8a" /></td>
  </tr>
  <tr>
    <td colspan="2"><img width="100%" alt="Cakes Villa theme toggle" src="https://github.com/user-attachments/assets/9d50dbaa-9cc3-46d6-a665-cda8938de1c3" /></td>
  </tr>
</table>

> Add a short caption line under each image describing what it shows (e.g. "Admin dashboard — manage products and orders") — it helps recruiters skim the repo without opening the live demo.

## 🔮 Future Improvements

- 💳 Payment gateway integration (Stripe)
- 📧 Order confirmation emails
- 🔁 Refresh-token based sessions
- ⭐ Reviews & ratings
- ✅ Automated tests (unit/integration) for auth and order flows
- 📊 Admin analytics (orders per day, top-selling cakes)

## 🔗 Links

- Backend Repository: [Hammad-000/cakes-backend](https://github.com/Hammad-000/cakes-backend)
- Live API: [cakes-backend-gamma.vercel.app](https://cakes-backend-gamma.vercel.app)

---

Made with ❤️ by [Hammad-000](https://github.com/Hammad-000)
