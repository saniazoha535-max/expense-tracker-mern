# Expense Tracker - MERN Stack

A full-stack Expense Tracker application built using the MERN Stack that helps users efficiently manage their finances with expense tracking, budget management, bill reminders, analytics, and PDF report generation.

---

## Live Demo

### Frontend (Vercel)

https://expense-tracker-mern-eight-kohl.vercel.app/

### Backend API (Render)

https://expense-tracker-backend-73wo.onrender.com

---

# Features

- JWT-based User Authentication (Login & Register)
- Add, Edit, Delete and Pin Expenses
- Budget Tracking System
- Expense Summary Dashboard
- Bill Reminders with Due Dates
- Mark Bills as Paid
- Interactive Expense Analytics
- Monthly Spending Trends
- PDF Expense Report Generation
- Receipt Image Upload Support
- Profile Management
- Dark Mode Support
- Theme Customization
- Responsive and Modern UI
- Secure REST API Integration
- Fully Deployed Application

---

# Tech Stack

## Frontend

- React.js
- React Router DOM
- Axios
- CSS3
- Recharts
- React Toastify
- jsPDF
- jsPDF-AutoTable

## Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Bcrypt.js
- Multer
- Cloudinary

## Deployment

- Vercel (Frontend)
- Render (Backend)
- MongoDB Atlas (Database)

---

# Project Screenshots

## Home Page

![Home](./screenshots/home.png)

---

## Login Page

![Login](./screenshots/login.png)

---

## Register Page

![Register](./screenshots/register.png)

---

## Dashboard

![Dashboard](./screenshots/dashboard.png)

---

## Analytics Dashboard

The application provides a dedicated analytics dashboard to visualize spending patterns and understand financial behavior.

### Analytics Features

- Interactive expense distribution charts
- Monthly spending trend analysis
- Category-wise expense insights
- Expense data visualization using Recharts
- Financial tracking insights
- Dark mode supported analytics view

![Analytics Dashboard](./screenshots/analytics.png)

---

## Add Expense

![Add Expense](./screenshots/add-expense.png)

---

## Expense Summary

![Expense Summary](./screenshots/expense-summary.png)

---

## Budget Tracker

![Budget Tracker](./screenshots/budget.png)

---

## Expense Card

![Expense Card](./screenshots/expense-card.png)

---

## Bill Reminders

![Bill Reminder](./screenshots/reminder.png)

---

## Profile Page

![Profile](./screenshots/profile.png)

---

## Settings Page

![Settings](./screenshots/settings.png)

---

## PDF Report Export

![PDF Report](./screenshots/pdf-report.png)

---

# Folder Structure
Expense-Tracker-MERN
│
├── client
│ ├── src
│ ├── public
│ └── package.json
│
├── server
│ ├── controllers
│ ├── middleware
│ ├── models
│ ├── routes
│ ├── config
│ └── package.json
│
├── screenshots
│ ├── home.png
│ ├── login.png
│ ├── register.png
│ ├── dashboard.png
│ ├── analytics.png
│ ├── add-expense.png
│ ├── expense-summary.png
│ ├── budget.png
│ ├── expense-card.png
│ ├── reminder.png
│ ├── profile.png
│ ├── settings.png
│ └── pdf-report.png
│
└── README.md


---

# Installation Guide

## Clone the Repository

```bash
git clone https://github.com/saniazoha535-max/expense-tracker-mern.git
Navigate to the Project Folder
cd expense-tracker-mern

# Frontend Setup
    cd client
    npm install
    npm run dev

# Backend Setup
    cd server
    npm install
    npm run dev

# Environment Variables

Create a .env file inside the server folder and add:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Available Features

Feature	Status

User Authentication	     Completed
Expense CRUD Operations	 Completed
Expense Analytics	     Completed
Budget Tracking	         Completed
Bill Reminders	         Completed
PDF Export	             Completed
Profile Management	     Completed
Dark Mode	             Completed
Theme Customization	     Completed
Receipt Upload	         Completed
Deployment	             Completed

# Future Enhancements

Email Notifications for Bill Reminders
Recurring Monthly Expense Tracking
Multi-Currency Support
AI-Powered Spending Insights
Mobile Application Support
Expense Sharing and Collaboration
Advanced Financial Reports


## Deployment

#Frontend
Deployed using Vercel

#Backend
Deployed using Render

#Database
Hosted on MongoDB Atlas

# Learning Outcomes

This project helped me gain practical experience in:

Full Stack MERN Development
REST API Development
Authentication and Authorization
MongoDB Integration
State Management in React
Deployment using Vercel and Render
Responsive UI Design
PDF Generation in React Applications
Expense Analytics and Data Visualization
Git and GitHub Workflow

Author: Sania Zoha

GitHub: https://github.com/saniazoha535-max

LinkedIn: https://www.linkedin.com/in/sania-zoha-a0423b383

License

This project is intended for educational and portfolio purposes.