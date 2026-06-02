# Role-Based Job Portal REST API

A production-grade REST API built to power a modern job board application. This backend implements strict Role-Based Access Control (RBAC), stateless JWT authentication, and a modular architecture separating routing, middleware, and business logic.

##  Status: Active Development (Phase 4 of 6)
The core authentication and job posting engine is live. The applicant tracking and recruiter dashboard endpoints are currently in development.

##  Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB & Mongoose
* **Security:** JSON Web Tokens (JWT), bcryptjs

##  Core Features
* **Stateless Authentication:** Secure login and registration using HTTP-header-based JWTs.
* **Role-Based Access Control (RBAC):** Granular middleware protecting endpoints based on user roles (`candidate`, `recruiter`, `admin`).
* **Protected Job Management:** Only authorized recruiters can interact with the job creation endpoints.
* **Global Error Handling:** Clean, predictable JSON error responses preventing server crashes.

##  Project Structure
The architecture follows strict separation of concerns, ensuring scalable development:

```text
job-portal-server/
├── config/           # Database connection logic
├── controllers/      # Business logic and request handling
├── middleware/       # JWT verification and RBAC security gates
├── models/           # Mongoose schemas (User, Job, Application)
├── routes/           # RESTful endpoint mapping
└── server.js         # Application entry point
