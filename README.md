# MERN React Router & Axios – Article Management Portal

A practical MERN Stack exercise focused on **Single Page Application (SPA) navigation**, **frontend-backend communication**, and **REST API integration** using React Router, Axios, Express.js, and CORS.

## 📌 Project Overview

This project demonstrates how to build a multi-page React application using React Router and connect it to a REST API developed with Express.js.

The application is an article management portal that allows users to browse, view, create, edit, and delete articles without reloading the page.

It also demonstrates nested routing, dynamic URL parameters, category filtering, shared layouts, and browser history navigation.

## 🚀 Features

### Frontend – React

- SPA navigation using React Router DOM.
- Nested routes and shared layouts.
- Dynamic routes using URL parameters.
- Navigation using `useNavigate()`.
- Article listing with data fetched from the backend.
- Article details displayed using dynamic IDs.
- Article creation form.
- Article editing form with preloaded data.
- Article deletion.
- Instant category filtering without page reloads.
- Custom 404 page with browser history navigation.
- Loading and error states.
- Centralized API communication using Axios.

### Backend – Express.js

- RESTful API built with Express.js.
- CORS configuration for frontend-backend communication.
- JSON request body parsing.
- In-memory article storage.
- Complete CRUD operations:
  - **GET:** Retrieve articles.
  - **POST:** Create a new article.
  - **PUT:** Update an existing article.
  - **DELETE:** Remove an article.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend library |
| React Router DOM | SPA navigation and routing |
| Axios | HTTP requests and API communication |
| Vite | Frontend development environment |
| Node.js | JavaScript runtime |
| Express.js | Backend REST API |
| CORS | Cross-origin resource sharing |
| JavaScript (ES6+) | Application logic |
| CSS | User interface styling |

## 📂 Project Structure

```text
mern-react-router-axios-tp/
│
├── server/
│   └── server.js
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   │
│   ├── layouts/
│   │   └── RootLayout.jsx
│   │
│   ├── pages/
│   │   ├── Accueil.jsx
│   │   ├── ArticleList.jsx
│   │   ├── ArticleDetail.jsx
│   │   ├── ArticleCreate.jsx
│   │   ├── ArticleEdit.jsx
│   │   └── NotFound.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have the following tools installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/bahaeddine-krifa/mern-react-router-axios-tp.git
```

### 2. Navigate to the project directory

```bash
cd mern-react-router-axios-tp
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the Express backend

Open a terminal and run:

```bash
npm run server
```

The backend API will be available at:

```text
http://localhost:5000
```

### 5. Start the React frontend

Open another terminal in the project directory and run:

```bash
npm run dev
```

The frontend application will be available at:

```text
http://localhost:5173
```

## 🔌 REST API Endpoints

**Base URL:**

```text
http://localhost:5000/api
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/articles` | Retrieve all articles |
| GET | `/articles/:id` | Retrieve an article by ID |
| POST | `/articles` | Create a new article |
| PUT | `/articles/:id` | Update an existing article |
| DELETE | `/articles/:id` | Delete an article |

### Example: Create an Article

**Request:**

```http
POST /api/articles
Content-Type: application/json
```

**Request body:**

```json
{
  "titre": "Introduction to React",
  "categorie": "Front-End",
  "contenu": "Learning React fundamentals."
}
```

### Example: Update an Article

**Request:**

```http
PUT /api/articles/1
Content-Type: application/json
```

**Request body:**

```json
{
  "titre": "Updated React Article",
  "categorie": "Front-End",
  "contenu": "Updated article content."
}
```

## 🧭 Application Routes

| Route | Component | Description |
|---|---|---|
| `/` | Accueil | Home page |
| `/articles` | ArticleList | Article catalog |
| `/articles/:id` | ArticleDetail | Display article details |
| `/articles/:id/edit` | ArticleEdit | Edit an existing article |
| `/nouveau` | ArticleCreate | Create a new article |
| `*` | NotFound | Custom 404 page |

## 📚 Concepts Learned

### React Router DOM

- `BrowserRouter`
- `Routes` and `Route`
- `NavLink` and `Link`
- `Outlet`
- `useParams()`
- `useNavigate()`

### React Hooks

- `useState()`
- `useEffect()`

### Axios

- Centralized Axios instance.
- GET, POST, PUT, and DELETE requests.
- Asynchronous operations with `async/await`.
- Error handling using `try/catch`.
- Communication with a REST API.

### Backend Development

- Express.js REST API development.
- HTTP methods and status codes.
- JSON request and response handling.
- CORS configuration.
- Frontend-backend integration.
- CRUD operations.

## ⚠️ Important Note

The backend currently uses an in-memory JavaScript array to store articles instead of a persistent database such as MongoDB.

Therefore, any changes made to articles are lost when the Express server restarts.

The main focus of this project is understanding React Router, Axios, Express.js REST APIs, and frontend-backend communication rather than implementing persistent database storage.

## 🎯 Learning Objectives

By completing this practical exercise, we gained hands-on experience with:

- Building a Single Page Application using React.
- Managing navigation and dynamic routes.
- Sharing layouts between multiple pages.
- Communicating with a backend REST API using Axios.
- Implementing CRUD operations.
- Handling asynchronous requests and errors.
- Understanding CORS and frontend-backend integration.

## 👨‍💻 Author

**Bahaeddine Krifa**

Software Engineering Student – Polytechnic School of Sousse

[GitHub Profile](https://github.com/bahaeddine-krifa)

---

**Academic Project – MERN Stack Practical Session**