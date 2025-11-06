# 🔗 URL Shortener — Full Stack (React + Node.js + MySQL)

A full-featured URL shortener web app built using **React (frontend)**, **Node.js + Express (backend)**, and **MySQL (database)**.  
Users can shorten long URLs, view the short link, and be redirected automatically when visiting the short URL.

---

## 🚀 Features

- Shorten long URLs instantly
- Redirect users to the original URL using a short code
- RESTful API with Express + Sequelize
- Persistent data storage using MySQL
- Frontend built with React and Axios
- Environment variable configuration via `.env`
- Fully modular backend with models, controllers, and routes

---

## 🧩 Project Structure

url-shortener/
│
├── backend/
│ ├── config/
│ │ └── db.js
│ ├── models/
│ │ └── Url.js
│ ├── routes/
│ │ └── urlRoutes.js
│ ├── controllers/
│ │ └── urlController.js
│ ├── server.js
│ ├── package.json
│ └── .env.example
│
└── frontend/
├── src/
│ ├── components/
│ │ ├── CreateShort.js
│ │ └── RedirectHandler.js
│ ├── App.js
│ ├── index.js
│ └── styles.css
├── public/
├── package.json
└── .env