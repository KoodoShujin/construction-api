# Construction Tech API

A **Node.js + TypeScript API** for a construction platform connecting
**homeowners, contractors, and project managers** through projects, bids, and
milestones. Built with **Express**, **Sequelize**, **PostgreSQL**, and
**JWT-based authentication**, ready for **Docker deployment**.

---

## **Table of Contents**

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Setup & Installation](#setup--installation)
5. [Environment Variables](#environment-variables)
6. [Database & Models](#database--models)
7. [API Endpoints](#api-endpoints)
8. [Docker Instructions](#docker-instructions)
9. [Deployment Notes](#deployment-notes)
10. [Postman Collection](#postman-collection)

---

## **Project Overview**

This API allows:

- Homeowners to create **projects** and track **milestones**.
- Contractors to submit **bids** on projects.
- Project managers to monitor **project progress**.
- Role-based access control ensures users only access relevant data.

---

## **Features**

- JWT-based authentication & role management
- Projects, Bids, and Milestones models with proper associations
- Secure API with Helmet and input validation
- Modular TypeScript code structure
- Dockerized for easy deployment

---

## **Tech Stack**

- **Node.js** + **TypeScript**
- **Express.js**
- **Sequelize ORM** + PostgreSQL
- **JWT Authentication**
- **Docker & Docker Compose**

---

## **Setup & Installation**

```bash
# Clone repo
git clone <repo-url>
cd construction-api

# Install dependencies
npm install

# Compile TypeScript
npm run build

# Start server
npm run dev
```

---

## **Environment Variables**

Create a `.env` file in the root directory with **dummy values**:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password123
DB_NAME=construction_dev

JWT_SECRET=dummysupersecret
JWT_EXPIRES_IN=1d
```

---

## **Database & Models**

### **Entities**

- **User** – roles: `homeowner | contractor | project_manager`
- **Project** – belongs to a homeowner, has many bids & milestones
- **Bid** – submitted by contractor, belongs to project
- **Milestone** – belongs to project, tracks progress

### **Relationships (ER Overview)**

```
User (1) --------< (N) Project
Project (1) ----< (N) Bid
Project (1) ----< (N) Milestone
User (1) --------< (N) Bid (contractor)
```

---

## **API Endpoints**

### **Auth**

| Method | Endpoint       | Role | Description     |
| ------ | -------------- | ---- | --------------- |
| POST   | /auth/register | All  | Register a user |
| POST   | /auth/login    | All  | Login & get JWT |

### **Projects**

| Method | Endpoint       | Role          | Description        |
| ------ | -------------- | ------------- | ------------------ |
| POST   | /projects      | Homeowner     | Create a project   |
| GET    | /projects/\:id | Authenticated | Get project + bids |

### **Bids**

| Method | Endpoint                  | Role          | Description               |
| ------ | ------------------------- | ------------- | ------------------------- |
| POST   | /bids                     | Contractor    | Submit a bid              |
| GET    | /bids/project/\:projectId | Authenticated | View all bids for project |

### **Milestones**

| Method | Endpoint                        | Role           | Description         |
| ------ | ------------------------------- | -------------- | ------------------- |
| POST   | /milestones                     | Homeowner / PM | Create milestone    |
| GET    | /milestones/project/\:projectId | Authenticated  | View all milestones |

---

## **Docker Instructions**

```bash
# Build and run containers
docker-compose up --build

# API will be accessible at http://localhost:3000
```

**Docker Compose Services**

- **api** → Node.js + Express API
- **db** → PostgreSQL database

---

## **Deployment Notes (AWS EBS)**

1. Push repo to GitHub.
2. Create a Docker platform environment on AWS Elastic Beanstalk.
3. Configure environment variables in AWS.
4. Deploy using Dockerfile — EBS will automatically build and run the container.

---

## **Postman Collection**

- Include a `.json` file with pre-configured requests for:

  - Register / Login
  - Create project / Bid / Milestone
  - Fetch project, bids, and milestones
