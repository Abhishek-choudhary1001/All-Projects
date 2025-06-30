# CMS API

## Overview
This is a **Content Management System (CMS) API** built using **Node.js, Express.js, MongoDB, Multer, and Cloudinary**. It follows the **MVC pattern** and supports **role-based authentication** (Admin, Editor, Subscriber). Users can create, update, and manage posts, with image uploads handled via **Multer and Cloudinary**.

---

## Features
- ✅ User authentication (JWT-based)
- ✅ Role-based access control (Admin, Editor, Subscriber)
- ✅ CRUD operations for posts
- ✅ Image upload with **Multer** and **Cloudinary**
- ✅ Follows **MVC architecture**

---

## Installation

### 1⃣ Clone the Repository
```sh
git clone https://github.com/your-repo/cms-api.git
cd cms-api
```

### 2⃣ Install Dependencies
```sh
npm install
```

### 3⃣ Setup Environment Variables
Create a `.env` file in the root directory and add:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 4⃣ Start the Server
```sh
npm start
```
The API will run on `http://localhost:5000`.

---

## API Endpoints

### 1⃣ User Authentication
| Endpoint           | Method | Description            | Access   |
|-------------------|--------|------------------------|----------|
| `/api/auth/signup` | POST   | Register a new user    | Public   |
| `/api/auth/login`  | POST   | Login and get a token  | Public   |

#### 📝 Signup Request Example:
```json
{
  "name": "chandrakanta",
  "email": "chandrakanta@gmail.com",
  "password": "password123",
  "role": "editor"
}
```

### 2⃣ Posts Management
| Endpoint          | Method | Description                  | Access        |
|------------------|--------|------------------------------|--------------|
| `/api/posts`     | GET    | Get all posts                | Public       |
| `/api/posts/:id` | GET    | Get a single post            | Public       |
| `/api/posts`     | POST   | Create a post (with image)   | Admin, Editor |
| `/api/posts/:id` | PUT    | Update a post                | Admin, Editor |
| `/api/posts/:id` | DELETE | Delete a post                | Admin        |

#### 📝 Create Post (Form-Data in Postman):
- `title` = `"My First Post"` (Type: Text)
- `content` = `"This is my first post."` (Type: Text)
- `image` = `[Choose File]` (Type: File)

---

## Role-Based Access Control
| Role        | Permissions                 |
|------------|----------------------------|
| **Admin**   | Full access (CRUD on posts) |
| **Editor**  | Can create and update posts |
| **Subscriber** | Read-only access          |

---

## Testing with Postman
1. **Signup/Login** to get a JWT token.
2. Add **Authorization: Bearer `your_token_here`** in Postman.
3. Test CRUD operations for posts with correct roles.
4. Upload images using **multipart/form-data**.

---

## Project Structure
```
/cms-api
👉 /controllers      # Business logic for API endpoints
👉 /models           # Mongoose models for MongoDB
👉 /routes           # API routes for users and posts
👉 /middlewares      # Middleware (Auth, Multer)
👉 /config           # Configuration files (Cloudinary)
👉 index.js         # Main server file
👉 .env              # Environment variables
👉 package.json      # Dependencies
```

---

