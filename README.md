# Surgical Logbook Management System

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)

## 1. Project Summary & Core Value Proposition

The **Surgical Logbook Management System** is a comprehensive, enterprise-grade platform designed for modern medical institutions, lead surgeons, and medical trainees. 

Historically, surgical logging has relied on disjointed, manual, and paper-based processes. This platform digitizes and unifies the workflow, providing a secure, centralized environment for documenting complex surgical procedures. 

**Core Problems Solved:**
* **Standardized Medical Coding:** Enforces structured tracking of procedural and diagnostic codes (CPT/ICD), vital for accurate hospital billing and statistical research.
* **Data Privacy & Compliance:** Architected to strictly separate and anonymize Personally Identifiable Information (PII) from analytical data, mitigating HIPAA/GDPR compliance risks.
* **Training Accountability:** Replaces honor-system reporting with verifiable, multi-step peer-review workflows between supervisors and medical residents.
* **Distributed Resilience:** Eliminates data silos through a hybrid-database architecture tailored for both rigid relational structures and high-volume, flexible log documents.

---

## 2. Key Features Breakdown

* 🔐 **Secure Multi-Factor Authentication:** Hardened authentication flow combining industry-standard JSON Web Tokens (JWT) with secure, SMTP-delivered Email OTP verifications.
* 🛡️ **Role-Based Access Control (RBAC):** Strict security boundaries enforced across both the React frontend and Express backend. Distinct privileges mapped for **Admins, Supervisors, Consultants, Doctors, and Trainees**.
* 🏥 **Anonymized Patient Architecture:** Specialized database schemas ensure that patient health information (PHI) is redacted from general audit trails and analytical dashboards.
* 👥 **Peer-Review Workflows:** Dynamic state management for surgical entry forms, allowing seamless transitions from initial scheduling to post-operative Supervisor sign-offs.
* 📊 **Interactive Analytics Dashboards:** Real-time metrics powered by optimized, memoized React data tables to ensure 60fps rendering even with thousands of procedural records.
* 📄 **Comprehensive Data Export:** Asynchronous, styled reporting engine capable of aggregating multi-database records into downloadable **PDF, CSV, and Excel** formats.
* 🕵️ **Global Audit Logging:** Automatic, interceptor-level tracking of all critical database operations (`INSERT`, `UPDATE`, `DELETE`) for institutional oversight.

---

## 3. Tech Stack & Prerequisites

### Technology Stack
* **Frontend:** React.js, Vite, React Router DOM, Material UI (MUI).
* **Backend:** Node.js, Express.js, TypeScript.
* **Database Layer:** PostgreSQL & MongoDB (via TypeORM).
* **Security:** bcrypt, jsonwebtoken, zod.
* **Integrations:** Nodemailer, Socket.io, PDFKit, ExcelJS.

### Prerequisites
Ensure your local environment meets the following requirements before proceeding:
* **Node.js:** `v20.0.0` or higher (Tested on `v24.x`).
* **PostgreSQL Server:** Running on default port `3306` or `5432`.
* **MongoDB Server:** Running locally (`27017`) or a valid MongoDB Atlas URI.
* **Docker:** (Optional) For containerized deployments.

---

## 4. Detailed Setup & Installation Guide

### Backend Configuration
Navigate to the backend directory, install dependencies, and configure the environment:
```bash
cd backend
npm install
cp .env.example .env
```

**Backend `.env` Blueprint:**
```env
PORT=8000
BASE_URL="http://localhost:5173"
environment="development"

# Database Configuration (PostgreSQL)
DB_NAME="surgrey_db"

# Database Configuration (MongoDB)
MONGO_URI="mongodb://localhost:27017/surgrey_db"

# Security
JWT_SECRET="your_highly_secure_jwt_secret"
salt_rounds="10"

# Email Configuration (Mailtrap / SMTP)
SENDER_EMAILS="no-reply@yourdomain.com"
NODEMAILER_PASS="your_smtp_password"
```

### Frontend Configuration
Navigate to the frontend directory, install dependencies, and configure the environment:
```bash
cd ../frontend
npm install
cp .env.example .env
```

**Frontend `.env` Blueprint:**
```env
VITE_SECRET_KEY="your_frontend_encryption_key"
VITE_SOCKET_URL="http://localhost:8000"
VITE_API_BASE_URL="http://localhost:8000/api"
```

---

## 5. Running the Application

### Local Development Mode
You will need two separate terminal windows to run the frontend and backend concurrently.

**Terminal 1: Backend Server**
```bash
cd backend
npm run dev
```

**Terminal 2: Frontend Client**
```bash
cd frontend
npm run dev
```

*The frontend will typically be accessible at `http://localhost:5173` and the backend API at `http://localhost:8000/api`.*

### Docker Deployment (If configured)
To launch the entire stack (PostgreSQL, MongoDB, Node API, and React Client) using Docker Compose:
```bash
docker-compose up -d --build
```
Use `docker-compose logs -f` to monitor the output of your containers.
