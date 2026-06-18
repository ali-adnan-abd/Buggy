# Buggy Security Scanner 🐛🔐

> **AI-Powered Automated Web Vulnerability Assessment Platform**

![Buggy Platform Architecture](https://via.placeholder.com/1000x400?text=Buggy+Security+Scanner) <!-- Replace with actual screenshot or architecture diagram -->

Buggy is a comprehensive, microservices-based platform designed to automate web vulnerability scanning. It integrates standard security tools (like OWASP ZAP) with Large Language Models (LLMs) to provide simplified, interactive, and actionable security reports instead of complex technical jargon.

## 🌟 Key Features

- **One-Click Automation**: Initiate full-scale security scans by simply providing a target URL.
- **AI-Generated Reports**: Translates complex security alerts into easy-to-understand, actionable reports using LLMs.
- **Real-Time Updates**: Live feedback on scan progress using Socket.IO and dynamic cyber-themed loaders.
- **Advanced UI/UX**: A dark, glassmorphism "cyber" theme built with React 19 and Vite.
- **Microservices Architecture**: Decoupled layers for Presentation, Application, Automation (n8n), and Data.
- **Export to PDF**: Instantly download your customized, AI-summarized security reports as high-quality PDF files.
- **Cost-Optimized Cloud Deployment**: Innovative bash scripting to manage dynamic IPs and reduce AWS EC2 costs.

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite, Vanilla CSS (Glassmorphism), React Router DOM, html2pdf.js
- **Backend**: Node.js, Express.js, Socket.IO, JWT Authentication
- **Database**: MongoDB Atlas, Mongoose
- **Automation & Security**: n8n Workflow Engine, OWASP ZAP (Docker Container)
- **Deployment**: Docker, AWS EC2 (3 Distributed Instances), Nginx

## 🏗️ Architecture Overview

The system is divided into four main layers:

1. **Presentation Layer**: React SPA that provides an interactive, cyber-themed interface.
2. **Application Layer**: Node.js backend managing APIs, user authentication, and real-time WebSocket communication.
3. **Automation & Security Layer**: n8n orchestrates the workflow, triggering OWASP ZAP scans, collecting alerts, and passing them to the AI Engine for report generation.
4. **Data Layer**: MongoDB Atlas for secure storage of user accounts and HTML-formatted scan reports.

## 🚀 Getting Started (Local Development)

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) Account (or local MongoDB installation)
- [Docker](https://www.docker.com/) (For running OWASP ZAP and n8n locally)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Buggy-Security-Scanner.git
cd Buggy-Security-Scanner
```

### 2. Backend Setup

```bash
cd buggy-backend
npm install
```

Create a `.env` file in the `buggy-backend` directory with your configurations:
```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key
mongoatls_url=mongodb+srv://<username>:<password>@cluster0.mongodb.net/
N8N_WEBHOOK_URL=http://<your-n8n-instance-ip>:5678/webhook/zap-scan
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal window:
```bash
cd buggy-frontend
npm install
```

Create a `.env` file in the `buggy-frontend` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## 🐳 Docker Deployment

Both the frontend and backend directories contain `Dockerfile`s for containerized deployment.

**Frontend Build Example:**
```bash
cd buggy-frontend
docker build -t buggy-frontend .
docker run -p 80:80 -e VITE_API_URL=http://your-backend-ip:5000/api buggy-frontend
```

## ☁️ AWS Cloud Infrastructure

The production environment is designed to run on 3 distributed AWS EC2 instances:
1. **EC2 #1 (Frontend)**: Serves the React application via Nginx container.
2. **EC2 #2 (Backend)**: Hosts the Node.js API and Socket.IO server.
3. **EC2 #3 (Security Node)**: Runs Docker containers for the n8n orchestrator and OWASP ZAP scanner.

*(Note: Custom bash scripts are used on startup to auto-update Webhook URLs based on dynamic IPs, which allows stopping instances when not in use to optimize cloud costs).*

## 🔒 Security Warning
This tool is built for educational and authorized vulnerability assessment purposes. Do not use this tool to scan targets without explicit permission from the system owner.

## 🎓 Academic Context
This platform was developed as a graduation project highlighting advanced skills in Cloud Architecture, Security Orchestration, Practical AI Integration, and DevOps Financial Engineering.
