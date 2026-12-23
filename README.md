# Role-Based Job Portal (Full-Stack)

A production-grade full-stack job board platform featuring an Express REST API backend with strict Role-Based Access Control (RBAC) and a modern React (Vite) frontend client.

## 🚀 Tech Stack
* **Frontend:** React 18, Vite, React Router, Axios, Vanilla CSS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB & Mongoose
* **Security:** JSON Web Tokens (JWT), bcryptjs

## ✨ Core Features
* **Stateless Authentication:** Secure login & registration for Candidates, Recruiters, and Admins using JWTs.
* **Role-Based Access Control (RBAC):** Granular middleware protecting endpoints and UI features based on user roles.
* **Complete Job CRUD & Search:** Browse jobs, search by keyword/company, create job postings (Recruiter/Admin), and manage/delete job listings.
* **Job Application Workflow:** Candidates can apply for jobs with resume links and cover letters; recruiters and admins can track applicants and update application statuses (`pending`, `reviewed`, `accepted`, `rejected`).
* **Concurrent Monorepo Setup:** Run both frontend and backend concurrently with a single command.

## 📁 Project Structure
```text
job-portal/
├── client/           # React Vite frontend application
│   ├── src/
│   │   ├── components/ # Navbar and protected routes
│   │   ├── context/    # Auth context provider
│   │   ├── pages/      # Home, Login, Register, PostJob, MyApplications
│   │   └── services/   # Axios API integration
└── server/           # Express backend REST API
    ├── config/       # Database connection logic
    ├── controllers/  # Business logic (auth, jobs, applications)
    ├── middleware/   # JWT verification and RBAC security gates
    ├── models/       # Mongoose schemas (User, Job, Application)
    ├── routes/       # RESTful endpoint mapping
    └── server.js     # Application entry point
```

## 🛠️ Getting Started & Running

1. **Install Dependencies:**
   ```bash
   npm run install:all
   # or install individually in server and client directories
   ```

2. **Configure Environment:**
   Create a `.env` file in the `server/` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/job-portal
   JWT_SECRET=your_jwt_secret_key
   ```

3. **Run Both Frontend & Backend Concurrently:**
   ```bash
   npm run dev
   ```
   * Frontend will run at: `http://localhost:5173/`
   * Backend API will run at: `http://localhost:5000/`
