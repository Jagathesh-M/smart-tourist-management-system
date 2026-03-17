#  Smart Tourist Management System

A full-stack web application that helps users explore tourist destinations, book trips, and allows admins to manage bookings efficiently.

\---

##  Features

### 👤 User Features

* 🔐 User Registration \& Login
* 🏝️ View Tourist Destinations
* 📅 Book Trips
* 👤 Profile Management

### 🛠️ Admin Features

* 🔑 Admin Login (default account)
* 📊 View All User Bookings
* 🗑️ Delete Bookings
* 📧 Contact Users via Email

\---

## 🏗️ Tech Stack

### Frontend

* React.js
* React Router
* CSS (Custom Styling)

### Backend

* Spring Boot
* REST APIs

### Database

* MySQL

\---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── Bookings.jsx
│   ├── Profile.jsx
│   └── AdminDashboard.jsx
│
├── services/
│   └── api.js
│
└── App.js
```

\---

## ⚙️ Setup Instructions


\---

### 2️⃣ Backend Setup (Spring Boot)

Configure `application.properties`

```
spring.datasource.url=jdbc:mysql://localhost:3306/tourist\_db
spring.datasource.username=root
spring.datasource.password=your\_password
spring.jpa.hibernate.ddl-auto=update
```

\---

### 3️⃣ Database Setup

```
CREATE DATABASE tourist\_db;
```

Add Admin Account:

```
INSERT INTO users(email,password)
VALUES ('admin@gmail.com','admin123');
```

\---

### 4️⃣ Frontend Setup (React)

```
npm install
npm start
```

\---

## 🔄 API Endpoints

### Auth

* POST /api/auth/register
* POST /api/auth/login

### Bookings

* POST /api/bookings
* GET /api/bookings

### Admin

* GET /api/admin/bookings
* DELETE /api/admin/booking/{id}

\---

## 🌟 Future Enhancements

* JWT Authentication
* Payment Integration
* Email Notifications
* Booking Approval System
* Analytics Dashboard

