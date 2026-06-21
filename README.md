# Full-Stack Lead Management CRM

A complete, full-stack Lead Management CRM application built with the MERN stack (MySQL replacing MongoDB). It features role-based authentication, an interactive dashboard, and lead lifecycle management.

## Project Structure
- `client/`: React.js, Vite, Tailwind CSS frontend.
- `server/`: Node.js, Express.js backend API.

## Requirements
- Node.js (v18+)
- MySQL Server (e.g., via XAMPP, WAMP, or standalone MySQL Community Server)

## Setup Instructions

### 1. Database Setup
1. Ensure your MySQL server is running on your machine.
2. Open a tool like phpMyAdmin (if using XAMPP) or MySQL Workbench.
3. Copy the contents of `server/database.sql`.
4. Run the SQL script. This will create the `lead_crm` database, set up all 4 tables, and insert a default Admin user.

> **Default Admin Login:**
> Email: `admin@example.com`
> Password: `admin123`

### 2. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd server
   ```
2. Check the `.env` file in the `server` folder. Ensure the `DB_USER` and `DB_PASSWORD` match your local MySQL configuration. Default XAMPP settings are user `root` with no password (`DB_PASSWORD=`).
3. Start the server:
   ```bash
   npm run dev
   # or
   node server.js
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd client
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
3. Open your browser to `http://localhost:5173`.
4. Log in using the default admin credentials.

## Roles & Capabilities
*   **Admin**: Full access to all leads, user management, and dashboards.
*   **Manager**: Access to assign leads and view team performance.
*   **Sales Agent**: View all leads, update statuses, and follow-ups.
*   **Sales Intern**: Limited access to update basic lead info.
*   **Clients**: Can only view leads assigned to them.
