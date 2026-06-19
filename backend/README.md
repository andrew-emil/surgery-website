# Surgical Logbook System - Backend

This is the Node.js backend for the Surgical Logbook Management System. It utilizes a dual-database architecture (PostgreSQL for structured relationships, MongoDB for dynamic surgical logs) to ensure scalability and complex data querying.

## Tech Stack
- **Runtime:** Node.js + TypeScript
- **Framework:** Express.js
- **Databases:** PostgreSQL (TypeORM) + MongoDB
- **Authentication:** JWT + Nodemailer (for OTP)
- **Validation:** Zod
- **Report Generation:** PDFKit + ExcelJS + json-2-csv

## Getting Started

1. Copy `.env.example` to `.env` and fill in the environment variables (Database URIs, JWT Secrets, etc.).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run migrations and start the server:
   ```bash
   npm run start
   ```

## Architecture Notes
- **Transactions:** Complex operations like Surgery updates utilize ACID query runners across TypeORM.
- **Auditing:** A global middleware tracks all insert/update/delete events against the database.
- **Reporting:** Provides asynchronous analytics export into CSV, Excel, and PDF formats.
