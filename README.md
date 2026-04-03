
# 🎵 Music Web App Backend (Node.js + Express + MongoDB)

## 📌 Overview
This project is a backend system for a Spotify-like music application. It supports authentication, role-based access control, music upload, and album management.


## 🚀 Features

- 🔐 JWT Authentication (Login / Signup)
- 👤 Role-Based Access (User & Artist)
- 🎵 Music Upload (Only Artist)
- 📀 Album Creation (Only Artist)
- 📄 Get All Albums & Music APIs
- 🔍 Populate data (Artist & Music details)
- 🍪 Cookie-based authentication

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (JSON Web Token)
- Multer (for file upload)


## 📂 Project Structure


```
src/
│
├── controllers/
│ ├── auth.controller.js
│ └── music.controller.js
│
├── db/
│ └── db.js
│
├── middlewares/
│ └── auth.middleware.js
│
├── models/
│ ├── user.model.js
│ ├── music.model.js
│ └── album.model.js
│
├── routes/
│ ├── auth.routes.js
│ └── music.routes.js
│
├── services/
│ └── storage.service.js
│
└── app.js

.env
.gitignore
package.json
README.md
```

## 🔐 Authentication Flow

1. User logs in → JWT token is generated
2. Token is stored in cookies
3. For each request:
   - Token is verified
   - Role is checked (user / artist)
4. Access is granted based on role


## 👥 Roles

- **User**
  - Can view music and albums

- **Artist**
  - Can upload music
  - Can create albums


## 🎵 Music Upload Flow

1. Artist sends POST request with music file
2. Multer handles file upload
3. File is stored (e.g., ImageKit / local storage)
4. Music metadata is saved in MongoDB


## 📀 Album Creation Flow

1. Artist sends:
   - Title
   - Array of music IDs
2. Backend:
   - Verifies artist role
   - Stores album with references to music and artist
3. Data is linked using MongoDB ObjectId


## 🔄 Database Relations

- User ↔ Music → One-to-Many
- User ↔ Album → One-to-Many
- Album ↔ Music → Many-to-Many (via references)


## 📡 API Endpoints

### 🎵 Music

- `POST /api/music/upload` → Upload music (Artist only)
- `GET /api/music/albums` → Get all albums
- `GET /api/music/albums/:albumId` → Get album by ID

---

## 🧠 Key Concepts Used

- JWT Authentication
- Role-based Authorization
- Middleware in Express
- File Upload using Multer
- MongoDB Population (`populate`)
- Schema Design with References

---

## ⚙️ Setup Instructions
### 1. Clone the repo
```
git clone https://github.com/YOUR_USERNAME Music-App-Backend.git
cd Music-App-Backend
```

### 2. Install dependencies
```
npm install
```
---

### 3. Create `.env` file

```env
PORT=3000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

### 4. Run the server
```
npm run dev
```
## 🧪 Testing

Use Postman to test APIs:

* Add JWT token in cookies or Authorization header
* Test protected routes

## ⚠️ Important Notes

* `.env` file is not included for security
* Only artists can upload music and create albums
* Token must be valid for protected routes


## 💡 Author

Sukanya
BTech ECE | Aspiring Software Developer
