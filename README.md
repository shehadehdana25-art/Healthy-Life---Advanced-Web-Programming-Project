# Healthy Life – Advanced Web Programming Project

## Project Description

Healthy Life is a web application that helps users maintain a healthy lifestyle by calculating their BMI, checking food calories, and exploring diet plans.

The application provides different functionalities for regular users and administrators.

## Technologies Used

- React.js
- HTML and CSS
- JavaScript
- Node.js
- Express.js
- MySQL / XAMPP
- JWT Authentication
- Bcrypt
- Git and GitHub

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

The BMI table is related to the users table through the user_id foreign key.

## Installation and Setup

### 1. Download the Project

Clone or download the project from GitHub.

### 2. Database Setup

- Open XAMPP.
- Start Apache and MySQL.
- Open http://localhost/phpmyadmin.
- Import the provided database.sql file into a fresh database setup.
- The healthy_life database and its tables will be created.

### 3. Backend Setup

Open a terminal inside the backend folder and run:

```bash
npm install
```

Create a .env file using .env.example as a template.

Set JWT_SECRET to your own secure secret key.

Start the backend:

```bash
node --env-file=.env index.js
```

The backend runs on http://localhost:5000.

### 4. Frontend Setup

Open another terminal inside the frontend folder and run:

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal.

### 5. Admin Account Setup

Register a new account through the website.

Open the users table in phpMyAdmin and change the role of your newly registered account from user to admin.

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

- Frontend: GitHub Pages (planned)
- Backend: Online hosting (planned)
- Database: Online MySQL database (planned)

## Screenshots

Application screenshots will be added after final testing.

## Conclusion

Healthy Life demonstrates the integration of a React frontend, Node.js backend and MySQL database. The project provides authentication, database management, CRUD operations and role-based access control.