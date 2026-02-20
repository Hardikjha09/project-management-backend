# 🚀 Project Camp Backend

![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Express](https://img.shields.io/badge/Express.js-Framework-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)
![JWT](https://img.shields.io/badge/Auth-JWT-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

A production-grade RESTful backend API for a collaborative project management system.

Project Camp Backend enables teams to manage projects, tasks, subtasks, and notes with secure authentication, role-based access control (RBAC), and file upload capabilities.

---

## 🛠 Tech Stack

- Backend: Node.js, Express.js  
- Database: MongoDB, Mongoose  
- Authentication: JWT (Access & Refresh Tokens)  
- Authorization: Role-Based Access Control (RBAC)  
- File Uploads: Multer  
- Email Services: Nodemailer, Mailtrap  
- Validation: Express-validator  
- Security: HTTP-only Cookies, bcrypt Password Hashing  

---

## ✨ Features

### 🔐 Authentication & Security
- User registration with email verification  
- JWT-based login system  
- Access & refresh token mechanism  
- Secure HTTP-only cookies  
- Forgot / reset password workflow  
- Password hashing with bcrypt  

### 👥 Role-Based Access Control (RBAC)
Three-tier permission system:
- Admin  
- Project Admin  
- Member  

Middleware-level authorization ensures strict access enforcement.

### 📁 Project Management
- Create, update, delete projects  
- View accessible projects  
- Project-level data isolation  

### ✅ Task Management
- Create & assign tasks  
- Task status tracking  
- Nested task retrieval  
- Cascade deletion logic  

### 🧩 Subtask Management
- Create / update / delete subtasks  
- Role-restricted operations  
- Member completion tracking  

### 📝 Project Notes
- Notes CRUD (Admin-restricted)  

### 📎 File Attachments
- Secure uploads using Multer  
- Disk storage with size limits  
- Attachment metadata tracking  

### ❤️ System Health
- Healthcheck endpoint  

---

## 🏗 Architecture

Layered backend design:

Controllers → Middleware → Models → Validators → Routes

Includes:

- Centralized error handling  
- Async wrapper utility  
- Custom ApiResponse & ApiError classes  
- Environment-based configuration  

---

## 🔒 Security Highlights

- JWT authentication  
- HTTP-only secure cookies  
- RBAC middleware  
- Input validation  
- Email verification tokens  
- Secure password reset workflow  

---

## 📦 API Base URL

`/api/v1/`

Main Modules:

- /auth  
- /projects  
- /tasks  
- /notes  
- /healthcheck  

---

## ⚙️ Setup & Installation

### 1️⃣ Clone Repository
```bash
git clone https://github.com/Hardikjha09/project-camp-backend.git
cd project-camp-backend
```
### 2️⃣ Install Dependencies
```bash
npm install
```
### 3️⃣ Environment Variables
Copy the example environment file:

```bash
cp .env.example .env
```
Update the values in `.env` as needed

### 4️⃣ Run Development Server
```bash
npm run dev
```
## 📚 Documentation
Detailed Product Requirements Document:
👉 docs/PRD.md

## 🎯 Key Engineering Concepts Demonstrated
- RESTful API design  
- JWT-based authentication & token lifecycle management  
- Role-Based Access Control (RBAC)  
- MongoDB schema design & relational validation  
- Aggregation pipelines for nested data retrieval  
- Cascade deletion for data consistency  
- Middleware-driven authorization & security enforcement