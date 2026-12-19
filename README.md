# MergeMind AI – Intelligent Code Review & Bug Prevention Agent

**AI-powered code review with persistent team memory.**

MergeMind AI is an intelligent code review system that analyzes source code, identifies potential issues, and uses historical developer-verified fixes to improve future code reviews.

## 🚀 Key Features

- **AI Code Review:** Analyze source code using Groq LLM.
- **Bug Detection:** Identify potential bugs and runtime issues.
- **Security Analysis:** Highlight possible security vulnerabilities.
- **Performance Review:** Identify potential performance concerns.
- **GitHub Integration:** Fetch and review files from public GitHub repositories.
- **Persistent Team Memory:** Use Hindsight to retrieve relevant historical knowledge.
- **Verified Learning:** Store developer-confirmed bug fixes for future reference.
- **Review History:** Save and retrieve previous reviews using SQLite.
- **Interactive Dashboard:** Manage code reviews and team memory through a React interface.

## 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios

### Backend
- Python
- FastAPI
- SQLAlchemy
- SQLite

### AI & Memory
- Groq LLM – `openai/gpt-oss-120b`
- Hindsight – Persistent team memory

### Integration
- GitHub API
- REST API

## 🏗️ Project Architecture

```text
                 MERGEMIND AI
                       |
          +------------+------------+
          |                         |
      React Frontend           FastAPI Backend
          |                         |
          |             +-----------+-----------+
          |             |           |           |
          |          Groq AI    Hindsight    GitHub API
          |             |        Memory         |
          |             |           |           |
          |             +-----------+-----------+
          |                         |
          |                    SQLite Database
          |                    Review History
          |
      Dashboard
          |
    +-----+------+-------------+
    |            |             |
 Overview    Code Review   Previous Bugs
                              |
                         Team Memory
```

## 📂 Project Structure

```text
MergeMind-AI/
│
├── backend/
│   ├── main.py
│   ├── review_engine.py
│   ├── memory.py
│   ├── github_service.py
│   ├── prompts.py
│   ├── schemas.py
│   ├── database.py
│   ├── models.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── index.html
│
├── .env.example
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/gajabhinkarharika193456-web/MergeMind-AI.git

cd MergeMind-AI
```

### 2. Backend Setup

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r backend/requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

Add the following variables:

```env
GROQ_API_KEY=your_groq_api_key
HINDSIGHT_API_KEY=your_hindsight_api_key
HINDSIGHT_BASE_URL=your_hindsight_base_url
HINDSIGHT_BANK_ID=mergemind-team
GITHUB_TOKEN=your_github_token_if_needed
```

Never upload your actual `.env` file or API keys to GitHub.

### 4. Start the Backend

From the project root:

```bash
uvicorn main:app --reload --app-dir backend
```

Backend URL:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🔄 How It Works

1. Developer submits source code or a public GitHub repository.
2. Backend receives the review request.
3. Hindsight retrieves relevant historical team knowledge.
4. Groq LLM analyzes the submitted code.
5. The system returns a structured code review.
6. Review results are stored in SQLite.
7. Developers verify suggested fixes.
8. Developer-confirmed fixes can be stored in Hindsight.
9. Future reviews can retrieve relevant verified knowledge.

## 🎯 Project Objective

The main objective of MergeMind AI is to support developers by combining AI-powered code analysis with persistent team knowledge.

Instead of treating every code review as an isolated task, the system aims to reuse relevant historical, developer-verified fixes.

## 🔐 Security Considerations

- API credentials are stored in environment variables.
- Submitted source code is analyzed without executing it.
- Only developer-verified fixes should be added to persistent team memory.
- GitHub repository review currently supports public repositories.

## 👩‍💻 Developed By

**Gajabhinkar Harika**

B.Tech – Artificial Intelligence and Machine Learning

GitHub: [gajabhinkarharika193456-web](https://github.com/gajabhinkarharika193456-web)

Project Repository: [MergeMind AI](https://github.com/gajabhinkarharika193456-web/MergeMind-AI)

---

*MergeMind AI – Making Code Reviews Smarter Through Team Learning.*
