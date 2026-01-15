# 🏥 Doctor Portal Management System

A **full‑stack Doctor Portal Management System** designed for hospitals and clinics to manage doctors, schedules, and users efficiently. This project is built with **React, TailwindCSS, Node.js, Express, MongoDB**, and follows **production‑level best practices**.

---

## 🚀 Features

### 👨‍⚕️ Doctor Management

- Create, edit, soft delete doctors
- Department‑wise filtering
- Search doctors by name
- Dynamic **specialization**, **qualification**, and **weekly schedule**
- Weekly schedule with:

  - Day‑wise availability
  - Multiple time slots
  - Session types (consultation / surgery)

- Image upload (Cloudinary) on edit

### 👤 User Management

- Admin & User roles
- Create user (with password)
- Edit user profile
- Update password securely
- Role update (admin only)

### 🔐 Authentication & Authorization

- JWT authentication (cookies)
- Protected routes
- Role‑based access control

### 📱 Responsive UI

- Mobile‑first design
- TailwindCSS

---

## 🧰 Tech Stack

### Frontend

- React
- React Hook Form
- React Router DOM
- TailwindCSS
- Axios
- React Hot Toast

### Backend

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Multer (file upload)
- Cloudinary

---

## ⚙️ Environment Variables

### Backend `.env`

```
PORT=5000
DATABASE=mongodb+srv://...
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=90d
JWT_COOKIE_EXPIRES_IN=90
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx
```

### Frontend `.env`

```
VITE_API_URL=http://localhost:5000/api/v1
```

---

## ▶️ Running the Project

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🧠 Key Design Decisions

- **React Hook Form + useFieldArray** for dynamic forms
- **Separated components** for:

  - Specializations
  - Qualifications
  - Weekly Schedule

- **Backend validation** for overlapping schedules
- **Soft delete** strategy for doctors & users
- **Strict field filtering** to prevent mass assignment

---

## 🔐 API Overview

### Doctor Routes

```
GET    /api/v1/doctors
POST   /api/v1/doctors
GET    /api/v1/doctors/:id
PATCH  /api/v1/doctors/:id
DELETE /api/v1/doctors/:id
```

### User Routes

```
POST   /api/v1/users/signup
POST   /api/v1/users/login
PATCH  /api/v1/users/updateMe
PATCH  /api/v1/users/updateMyPassword
GET    /api/v1/users
```

---

## ✅ Validation Rules

- Unique day per doctor schedule
- No overlapping time slots
- At least one specialization required
- Secure password hashing

---

## 🧪 Future Improvements

- Appointment booking system
- Payment integration
- Admin analytics dashboard
- Email notifications
