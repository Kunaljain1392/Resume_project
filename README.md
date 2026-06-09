# ResumeXpert - AI-Powered Resume Builder

<p align="center">
  <h3 align="center">Build Professional, ATS-Friendly Resumes with Ease</h3>
  <p align="center">
    A modern full-stack resume builder that enables users to create, customize, manage, and export professional resumes in PDF format.
  </p>
</p>

---

## Overview

ResumeXpert is a full-stack resume builder application designed to simplify the resume creation process. Users can create multiple resumes, customize sections, manage professional information, upload profile images, and download polished resumes as PDFs.

The application provides a clean and intuitive interface while maintaining a scalable backend architecture using modern web technologies.

---

## Features

### Authentication & User Management

* Secure JWT-based Authentication
* User Registration & Login
* Protected Routes
* User Profile Management

### Resume Management

* Create Multiple Resumes
* Edit Existing Resumes
* Delete Resumes
* Resume Dashboard
* Resume Preview

### Resume Sections

* Personal Information
* Contact Details
* Professional Summary
* Work Experience
* Education
* Skills
* Projects
* Certifications
* Languages
* Interests

### Customization

* Resume Templates
* Theme Selection
* Color Palette Customization
* Profile Image Upload

### Export & Sharing

* PDF Resume Download
* Print-Friendly Resume Layouts
* Professional Resume Formatting

### Media Management

* Profile Image Upload
* Resume Thumbnail Support

---

## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* JWT Authentication
* Multer

### Database

* MongoDB Atlas
* Mongoose ODM

---

## Screenshots

### Landing Page

![Landing Page](./screenshots/landing-page.png)

### Dashboard

![Dashboard](./screenshots/dashboard.png)

### Resume Editor

![Resume Editor](./screenshots/resume-editor.png)

### Resume Preview

![Resume Preview](./screenshots/resume-preview.png)

### Template Customization

![Template Customization](./screenshots/template-customization.png)

---

## System Architecture

```text
Frontend (React + Vite)
        │
        ▼
Express REST API
        │
        ▼
JWT Authentication
        │
        ▼
MongoDB Atlas
        │
        ▼
Resume Storage & Management
```

---

## Database Design

### User

```javascript
{
  name,
  email,
  password,
  profileImage
}
```

### Resume

```javascript
{
  userId,
  title,
  template,
  profileInfo,
  contactInfo,
  workExperience,
  education,
  skills,
  projects,
  certifications,
  languages,
  interests
}
```

---

## Project Structure

```bash
ResumeXpert/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── utils/
│   │   └── hooks/
│   │
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd ResumeXpert
```

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=4000
MONGOSE_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start Backend Server:

```bash
nodemon server.js
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:4000
```

---

## API Endpoints

### Authentication

```http
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile
```

### Resume Management

```http
POST   /api/resume
GET    /api/resume
GET    /api/resume/:id
PUT    /api/resume/:id
DELETE /api/resume/:id
```

### Image Upload

```http
POST /api/auth/upload-image
```

---

## Security Features

* JWT Authentication
* Password Encryption
* Protected Routes
* Environment Variable Configuration
* Secure API Access

---

## Future Enhancements

* AI Resume Content Generation
* AI Summary Suggestions
* ATS Score Analysis
* Resume Sharing Links
* Multiple Premium Templates
* Cover Letter Generator
* Resume Version History
* Cloud Storage Integration

---

## Key Learning Outcomes

This project demonstrates practical experience with:

* Full-Stack Application Development
* REST API Design
* Authentication & Authorization
* MongoDB Database Modeling
* File Upload Handling
* PDF Generation
* Frontend State Management
* Responsive UI Development
* CRUD Operations
* Client-Server Architecture

---

## Author

**Kunal Jain**

ResumeXpert is a full-stack resume builder application developed to provide users with a seamless resume creation experience while showcasing modern web development practices using React, Express, MongoDB, and JWT Authentication.
