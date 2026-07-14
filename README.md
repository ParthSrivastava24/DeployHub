# 🚀 DeployHub

A Full Stack Deployment Management Dashboard built with **FastAPI, React, SQLite, Docker, Docker Compose and GitHub Actions CI**.

---

## 📌 Features

- 📊 Live Deployment Dashboard
- 🚀 Deploy New Versions
- 📜 Deployment History
- 🔍 Search Projects
- 🗄️ SQLite Database
- ⚡ FastAPI REST API
- ⚛️ React Frontend
- 🐳 Dockerized Backend & Frontend
- 🐳 Docker Compose
- 🔄 GitHub Actions CI Pipeline

---

# 🏗️ Architecture

```
                User
                  │
                  ▼
         React Frontend
                  │
            REST API Calls
                  │
                  ▼
          FastAPI Backend
                  │
            SQLAlchemy ORM
                  │
                  ▼
           SQLite Database
```

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- Axios

## Backend

- Python
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic

## DevOps

- Docker
- Docker Compose
- Git
- GitHub
- GitHub Actions

---

# 📂 Project Structure

```
DeployHub
│
├── backend
│   ├── routes
│   ├── main.py
│   ├── database.py
│   ├── db_models.py
│   ├── models.py
│   ├── requirements.txt
│
├── frontend
│   ├── src
│   ├── package.json
│
├── docker-compose.yml
│
├── .github
│   └── workflows
│       └── deployhub.yml
│
└── README.md
```

---

# 🚀 Run Locally

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# 🐳 Run Using Docker

```bash
docker compose up --build
```

---

# 📡 API Endpoints

| Method | Endpoint | Description |
|----------|----------|-------------|
| GET | / | Home |
| GET | /projects | List Projects |
| GET | /dashboard | Dashboard Stats |
| GET | /deployments | Deployment History |
| POST | /deploy | Deploy Project |

---

# 🔄 CI Pipeline

GitHub Actions automatically:

- Installs Python dependencies
- Installs Node dependencies
- Builds React
- Builds Docker Images

Every push to the **main** branch triggers the workflow.

---

# 🎯 Future Improvements

- User Authentication
- Kubernetes Deployment
- AWS Deployment
- Monitoring with Prometheus
- Grafana Dashboard
- PostgreSQL Support

---

# 👨‍💻 Author

**Parth Srivastava**

B.Tech CSE (Data Science)

Cloud | DevOps | AI Engineering