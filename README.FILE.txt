

Project: Build End-to-End CRUD Application with Authentication

Objective:
This project is a full-stack application built with Node.js (backend) and React/Next.js (frontend).
It demonstrates user authentication and complete CRUD operations on a selected entity (e.g., Products, Employees, Projects).

---

Backend (Node.js):
- User registration and login with JWT-based authentication
- Passwords hashed using bcrypt
- API routes for CRUD operations
- Request body validation
- Middleware for protected routes
- Database: MySQL / MongoDB (choose one)

---

Frontend (React/Next.js):
- Login and Register pages with form validation
- Route protection for authenticated pages
- CRUD pages: List, Add, Edit, View
- API integration using Axios (with JWT interceptors)
- Proper loading and error states

---

Features:
- Secure authentication
- Full CRUD functionality
- User-friendly UI with responsive design
- Error handling and validation
- Optional: Pagination, search, file upload, role-based access

---

Setup Instructions:

Backend:
1. Navigate to backend folder:
   cd backend
2. Install dependencies:
   npm install
3. Set up environment variables (.env):
   PORT=5000
   DB_URI=your_database_connection_string
   JWT_SECRET=your_jwt_secret
4. Start server:
   npm start

Frontend:
1. Navigate to frontend folder:
   cd frontend
2. Install dependencies:
   npm install
3. Start development server:
   npm start
4. Open browser at http://localhost:3000

---

Screenshots:

Login Page: screenshots/login.png
Register Page: screenshots/register.png
Product List / Entity List Page: screenshots/list.png
Add / Edit Page: screenshots/add.png
View Page: screenshots/view.png



Author:
- Name: Soniya Kolge
- Email: sonakolge21@gmail.com