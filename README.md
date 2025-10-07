# 🚀 VaultX – Secure Cloud-Native File Management System

VaultX is a **secure, scalable, and cloud-native file management system** built for modern teams.  
It enables users to **upload, organize, share, and version files** with **RBAC (Role-Based Access Control)**, **AWS S3 storage**, **JWT authentication**, **Redis caching**, and **audit logging**.

![Screenshot](/frontend/Docs/Screenshot.png)

## ✨ Features

- 🔐 **Secure Authentication** – JWT-based user auth with role-based access (Admin, User)
- ☁️ **AWS S3 Integration** – Store and retrieve files securely with pre-signed URLs
- ⚡ **Redis Caching** – Speed up file retrieval and user sessions
- 🧠 **Audit Logging** – Tracks uploads, downloads, and sharing activity
- 👥 **RBAC** – Restrict access and manage roles for better security
- 🖥️ **Modern UI** – Built with React.js + Bootstrap for a smooth user experience
- 📦 **Microservice Ready** – Organized backend using Express.js architecture

---

## 🧩 Tech Stack

### Frontend:
- React.js
- Bootstrap 5
- Axios
- React Router

### Backend:
- Node.js + Express
- MongoDB + Mongoose
- AWS SDK (S3)
- Redis
- JWT Authentication
- BullMQ (Job Queue)
- Winston Logger



## ⚙️ Project Structure
```bash
VaultX/
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── services/
│ ├── utils/
│ ├── jobs/
│ ├── workers/
│ ├── app.js
│ └── package.json
│
├── frontend/
│ ├── src/
│ ├── public/
│ ├── package.json
│ └── README.md
│
├── LICENSE
└── README.md

```
## 👨‍💻 Author

**Narender Dhariwal**
- 💼 Aspiring Full Stack Developer (MERN)
- 🎓 Final Year Engineering Student
- 🔗 [LinkedIn](https://linkedin.com/in/narender-dhariwal=053a162259)
- 🧑‍💻 [GitHub](https://github.com/NarenderDhariwal10)


## 🤝 Contributing

- Contributions are welcome!
- Fork the repo
- Create your branch (feature/awesome-feature)
- Commit your changes
- Push to branch
- Create a Pull Request 🎉

## 📜 License
This project is licensed under the MIT License – see the LICENSE file for details.
