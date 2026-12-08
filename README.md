
# 📚 StoryNest – A MERN Stack Blogging Platform

StoryNest is a full-stack blogging platform developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It provides users with a platform to explore and read blogs, while authors can create, manage, and publish their own content.

The platform also includes an admin dashboard for managing blogs and maintaining content quality through role-based access control.

## ✨ Features

### 👤 User Features
- Browse and explore published blogs.
- Read blog posts across different categories.
- User authentication and secure login.
- Easy navigation through a user-friendly interface.

### ✍️ Author Features
- Create and publish blog posts.
- Save blogs as drafts.
- Manage and update existing blog posts.
- Organize content into multiple categories.

### 🔐 Admin Features
- Dedicated admin dashboard.
- Manage blog posts and content.
- Monitor and manage comments.
- Restricted access to administrative operations.

### 🛡️ Security
- JWT-based authentication.
- Role-Based Access Control (RBAC).
- Protected routes and APIs.
- Secure authorization for different user roles.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Tailwind CSS | UI styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JWT | Authentication |
| Axios | API communication |

## 📂 Project Structure

```text
StoryNest/
│
├── client/                 # React frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
│   └── package.json
│
├── server/                 # Node.js backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/prerna-k0/StoryNest.git
cd StoryNest
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Replace the placeholder values with your actual configuration.

**Important:** Never upload your `.env` file or expose database credentials and secret keys on GitHub.

### 5. Run the Application

Start the backend:

```bash
cd server
npm run server
```

Start the frontend in a separate terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔄 Application Workflow

1. Users visit the platform and explore available blogs.
2. Users can register and log in to access authenticated features.
3. Authors can create new blog posts and save them as drafts.
4. Published blogs become available for readers.
5. Administrators can manage blog content and comments through the admin dashboard.
6. JWT authentication and RBAC protect restricted operations.

## 🎯 Project Objectives

- Develop a responsive and user-friendly blogging platform.
- Implement secure authentication and authorization.
- Understand and implement RESTful API architecture.
- Manage application data using MongoDB and Mongoose.
- Build reusable frontend components using React.
- Implement separate functionalities for readers, authors, and administrators.

## 🚀 Future Enhancements

- Like and bookmark functionality.
- Search and advanced filtering.
- User profile management.
- Blog recommendations.
- Rich text editor improvements.
- Social sharing functionality.

## 👩‍💻 Developer

**Prerna Khatri**

B.Tech – Computer Science and Engineering

GitHub: [@prerna-k0](https://github.com/prerna-k0)

---

⭐ If you find StoryNest interesting, consider giving the repository a star!
