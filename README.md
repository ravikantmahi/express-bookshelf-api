# 📚 Digital Bookshelf API

A simple and lightweight RESTful API built with **Node.js** and **Express.js** to manage a digital book collection.  
This project demonstrates core backend development concepts such as:

- REST API design
- Express routing
- Middleware usage
- JSON request handling
- HTTP status codes
- Basic data validation

Perfect for beginners learning backend development with Express.js.

---

## ✨ Features

- 📖 Create and manage a collection of books
- ⚡ Lightweight and beginner-friendly structure
- 🧠 In-memory data storage (no database required)
- ✅ Request body validation
- 🌐 RESTful API endpoints
- 📦 JSON-based request & response handling
- 🚦 Proper HTTP status codes and error responses

---

# 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |

---

# 📂 Project Structure

```bash
express-bookshelf-api/
│
├── app.js
├── package.json
└── README.md
```

---

#  Getting Started

## 📋 Prerequisites

Before running the project, make sure you have installed:

- Node.js
- npm (comes with Node.js)

Check installation:

```bash
node -v
npm -v
```

---

# ⚙️ Installation

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/ravikantmahi/express-bookshelf-api.git
```

## 2️⃣ Navigate to the Project Directory

```bash
cd express-bookshelf-api
```

## 3️⃣ Install Dependencies

```bash
npm install
```

## 4️⃣ Start the Server

```bash
node app.js
```

You should see:

```bash
Server api is running on port 5000
```

---

# 🌐 Base URL

```bash
http://localhost:5000
```

---

# 📡 API Endpoints

---

## 📖 Get All Books

Retrieve all books from the collection.

### Endpoint

```http
GET /api/books
```

### Success Response

**Status Code:** `200 OK`

```json
[
  {
    "id": 1,
    "title": "Book 1",
    "author": "Author 1"
  },
  {
    "id": 2,
    "title": "Book 2",
    "author": "Author 2"
  },
  {
    "id": 3,
    "title": "Book 3",
    "author": "Author 3"
  }
]
```

---

## ➕ Add a New Book

Add a new book to the collection.

### Endpoint

```http
POST /api/books
```

### Headers

```http
Content-Type: application/json
```

### Request Body

```json
{
  "title": "Dune",
  "author": "Frank Herbert"
}
```

### Success Response

**Status Code:** `201 Created`

```json
{
  "id": 4,
  "title": "Dune",
  "author": "Frank Herbert"
}
```

---

## ❌ Error Response

If required fields are missing:

**Status Code:** `400 Bad Request`

```json
{
  "message": "Title and author are required"
}
```

---

#  API Testing

You can test the API using:

- Postman
- Bruno
- Insomnia
- Thunder Client (VS Code)

Make sure the server is running before sending requests.

---

#  Example cURL Requests

## Get All Books

```bash
curl http://localhost:5000/api/books
```

## Add a New Book

```bash
curl -X POST http://localhost:5000/api/books \
-H "Content-Type: application/json" \
-d "{\"title\":\"Dune\",\"author\":\"Frank Herbert\"}"
```

---

# 🎯 Learning Goals

This project is great for understanding:

- Express server setup
- REST API fundamentals
- Route handling
- Middleware basics
- JSON parsing
- HTTP methods (`GET`, `POST`)
- Status codes & validation

---

# 🔮 Future Improvements

- Add MongoDB or PostgreSQL support
- Implement Update & Delete endpoints
- Add authentication & authorization
- Use environment variables
- Add unit tests
- Dockerize the application

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---


# 👨‍💻 Author

Developed by **Ravikant Mahi**

GitHub:  
https://github.com/ravikantmahi
