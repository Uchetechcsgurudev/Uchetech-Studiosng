# Uchetech Studiosng - Digital Assets Platform

This is a full-stack web application built with React (Vite), Express, and SQLite. It features a high-performance frontend for clients and a secure admin dashboard for managing leads and testimonials.

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js**: Version 18 or higher
- **npm**: Version 9 or higher

### 2. Installation
Download the project files and run the following command in the root directory:
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory and add your Gemini API key (and any other secrets):
```env
GEMINI_API_KEY=your_api_key_here
# Add other variables from .env.example if needed
```

### 4. Development Mode
To run the application with hot-reloading for development:
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

### 5. Production Build & Start
To build the optimized frontend and start the production server:
```bash
npm run build
npm start
```

## 📂 Project Structure
- `/src`: Frontend React application (Components, Pages, Hooks).
- `server.ts`: Express backend and API routes.
- `uchetech.db`: SQLite database file (contains leads and testimonials).
- `vite.config.ts`: Frontend build configuration.

## 🛠 Admin Dashboard
Access the admin panel at `/admin` to manage:
- **Leads**: View and track incoming business inquiries.
- **Testimonials**: Add, edit, or delete client feedback.
- **Analytics**: Monitor site traffic and conversion rates.

## 🐳 Docker Deployment
If you prefer using Docker, a `Dockerfile` is included.
```bash
docker build -t uchetech-app .
docker run -p 3000:3000 uchetech-app
```

---
*Engineered by Uchetech Studiosng*
