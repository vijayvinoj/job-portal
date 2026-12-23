# Role-Based Job Portal (Full-Stack)

A production-grade, full-stack job board platform featuring an Express REST API backend with strict Role-Based Access Control (RBAC), secure JWT authentication, and a modern React (Vite) frontend client.

---

## 🏗️ Architecture & Tech Stack

### Backend
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database & ODM:** MongoDB & Mongoose
* **Authentication & Security:** JSON Web Tokens (JWT), bcryptjs, Role-Based Access Control (RBAC) middleware

### Frontend
* **Library:** React 18
* **Build Tool:** Vite
* **Routing:** React Router (`react-router-dom`)
* **HTTP Client:** Axios with bearer token interceptors
* **Styling:** Modern Vanilla CSS (Responsive cards, forms, modals, status badges)

---

## 👥 Role-Based Access Control (RBAC) Matrix

| Role | Permissions |
| :--- | :--- |
| **Candidate** | Browse/search jobs, view job details, apply for jobs (with resume & cover letter), view own job applications |
| **Recruiter** | Post new jobs, manage/delete own job postings, view applicants for posted jobs, update application statuses (`pending`, `reviewed`, `accepted`, `rejected`) |
| **Admin** | Full system access: manage/delete any job posting, view all applications across the platform, update any application status |

---

## 🔌 API Endpoints Reference

### 1. Authentication (`/api/auth`)
* `POST /api/auth/register` - Register a new user (`name`, `email`, `password`, `role`)
* `POST /api/auth/login` - Authenticate user & return JWT token (`email`, `password`)

### 2. Jobs (`/api/job`)
* `GET /api/job` - Get all jobs (supports query filters: `keyword`, `company`)
* `GET /api/job/:id` - Get a single job by ID
* `POST /api/job` - Create a job (Protected: `recruiter`, `admin`)
* `PUT /api/job/:id` - Update a job (Protected: Owner Recruiter or `admin`)
* `DELETE /api/job/:id` - Delete a job (Protected: Owner Recruiter or `admin`)

### 3. Applications (`/api/applications`)
* `POST /api/applications` - Apply for a job (Protected: `candidate`, `admin`)
* `GET /api/applications` - Get user/recruiter/admin role-filtered applications (Protected)
* `PUT /api/applications/:id` - Update application status (`pending`, `reviewed`, `accepted`, `rejected`) (Protected: Job Owner Recruiter or `admin`)

---

## 📁 Project Directory Structure

```text
job-portal/
├── client/                     # React Vite Frontend Application
│   ├── src/
│   │   ├── components/         # Navigation bar & shared components
│   │   ├── context/            # AuthContext state management
│   │   ├── pages/              # Home (Job Board), Login, Register, PostJob, MyApplications
│   │   ├── services/           # Axios API instance & interceptors
│   │   ├── App.jsx             # Route definitions
│   │   └── index.css           # Modern global Vanilla CSS
│   ├── package.json
│   └── vite.config.js
├── server/                     # Express Backend REST API
│   ├── config/                 # Database connection (db.js)
│   ├── controllers/            # Business logic (auth, job, application controllers)
│   ├── middleware/             # JWT protection & RBAC restrictTo middleware
│   ├── models/                 # Mongoose schemas (User, Job, Application)
│   ├── routes/                 # RESTful endpoint routes
│   ├── server.js               # Application entry point
│   └── package.json
├── package.json                # Root monorepo configuration & concurrently script
└── README.md
```

---

## 🚀 Getting Started & Running

### Prerequisites
* Node.js (v18+ recommended)
* MongoDB (running locally on `mongodb://127.0.0.1:27017` or MongoDB Atlas URI)

### 1. Installation
Install dependencies for root, server, and client:
```bash
npm install
cd server && npm install
cd ../client && npm install
cd ..
```

### 2. Environment Configuration
Create a `.env` file inside the `server/` directory:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/job-portal
JWT_SECRET=your_super_secret_jwt_key
```

### 3. Running the Application Concurrently
Start both the backend server and frontend dev server simultaneously from the root directory:
```bash
npm run dev
```

* **Frontend Client:** `http://localhost:5173/`
* **Backend API:** `http://localhost:5000/`
