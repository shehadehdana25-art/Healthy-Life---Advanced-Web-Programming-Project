# Healthy Life – Advanced Web Programming Project

## Project Description

Healthy Life is a web application that helps users maintain a healthy lifestyle by calculating their BMI, checking food calories, and exploring diet plans.

The application provides different functionalities for regular users and administrators.

## Technologies Used

- React.js
- HTML and CSS
- JavaScript
- Vite
- Node.js
- Express.js
- MySQL / XAMPP
- JWT Authentication
- Bcrypt
- Git and GitHub
- GitHub Pages
- Railway

## User Features

- User registration and login
- User dashboard
- BMI calculation and database storage
- Food calorie information
- Diet plans
- Logout

## Admin Features

- Admin dashboard
- View registered users
- Add, view, update and delete food calories
- Add, view, update and delete diet plans
- Role-based access control

## Database

The database name is `healthy_life`.

The database contains four tables:

- users
- bmi
- calories
- diet_plans

The BMI table is related to the users table through the `user_id` foreign key.

## Installation and Setup

### 1. Download the Project

Clone or download the project from GitHub.

### 2. Database Setup (For Local Backend)

- Open XAMPP.
- Start Apache and MySQL.
- Open http://localhost/phpmyadmin.
- Import the provided `database.sql` file into a fresh database setup.
- The healthy_life database and its tables will be created.

### 3. Backend Setup (Local)

Open a terminal inside the backend folder and run:

```bash
npm install
```

Create a `.env` file using `.env.example` as a template.

Set `JWT_SECRET` to your own secure secret key.

Start the backend:

```bash
node --env-file=.env index.js
```

The local backend runs on http://localhost:5000.

### 4. Frontend Setup

Open another terminal inside the frontend folder and run:

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal.

The frontend is configured to connect to the deployed Railway backend by default.

To use the local backend and XAMPP database, replace the Railway API base address in the frontend source files with http://localhost:5000.

### 5. Admin Account Setup

Register a new account through the website.

Using the corresponding MySQL database (Railway MySQL for the deployed website or phpMyAdmin for the local setup), change the role of the registered account from `user` to `admin`.

Log in again to access the admin dashboard.

## Security and Validation

- Password hashing using bcrypt
- JWT authentication
- Role-based access control
- Input validation
- Error handling
- Parameterized SQL queries
- Environment variables for secret keys

## Deployment

- Frontend: GitHub Pages
- Backend: Railway
- Database: Railway MySQL

The deployed application can be accessed online without installing XAMPP or running the backend locally, provided the hosting services remain active.

## Live Website

https://shehadehdana25-art.github.io/Healthy-Life---Advanced-Web-Programming-Project/

## Backend API

https://healthy-life-advanced-web-programming-project-production.up.railway.app/api/calories

## GitHub Repository

https://github.com/shehadehdana25-art/Healthy-Life---Advanced-Web-Programming-Project

## Screenshots

### Homepage

![Homepage](screenshots/homepage.jpeg)

### Registration Page

![Registration](screenshots/registration.jpeg)

### Login Page

![Login](screenshots/login.jpeg)

### User Dashboard

![User Dashboard](screenshots/dashboard.jpeg)

### BMI Calculator

![BMI Calculator](screenshots/bmi.jpeg)

### Calories Page

![Calories](screenshots/calories.jpeg)

### Diet Plans

![Diet Plans](screenshots/diet.jpeg)

### Admin Dashboard

![Admin Dashboard](screenshots/dashboardadmin.jpeg)

### Manage Users

![Manage Users](screenshots/manageusers.jpeg)

### Manage Calories

![Manage Calories](screenshots/managecalories.jpeg)

### Manage Diet Plans

![Manage Diet Plans](screenshots/managedietplans.jpeg)

## Conclusion

Healthy Life demonstrates the integration of a React frontend, Node.js backend and MySQL database. The project provides authentication, database management, CRUD operations and role-based access control.

The application is deployed online using GitHub Pages and Railway.
