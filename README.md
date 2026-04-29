# 🏛️ Government Scheme Analyzer System

An AI-powered web application that helps citizens discover and understand the government schemes they are eligible for. Built with a robust **FastAPI backend** and a beautiful, modern **React frontend** utilizing glassmorphism aesthetics.

## ✨ Features

- **🧠 AI Chat Matchmaking**: Uses NLP to extract user details from unstructured text and match them with government schemes using the Groq API.
- **📄 Manual Form Entry**: Fast and responsive manual entry form for users to input their demographics (age, income, category, occupation).
- **🎯 Smart Scoring Algorithm**: Ranks matched schemes using a hybrid approach combining rule-based filtering with **TF-IDF Vectorization** and **Cosine Similarity** to calculate precise eligibility confidence scores. It also provides plain English reasoning for why a user qualifies.
- **🌐 34+ Official Schemes Indexed**: Comprehensive database of schemes including PM Kisan, Ayushman Bharat, PM Jan Dhan Yojana, MGNREGA, and many more.
- **🔗 Direct Official Links**: Automatically provides direct application links to the official government portals for all matched schemes.
- **📞 Help & Support Pipeline**: Integrated SQLite database system to capture user contact requests for further assistance.
- **✨ Premium UI**: Fully custom CSS styling featuring dark mode gradients, glassmorphism cards, micro-animations, and dynamic progress bars.

## 🛠️ Technology Stack

- **Frontend**: React.js, React Router DOM v6+, Vanilla CSS (Glassmorphism & Flexbox/Grid)
- **Backend**: Python 3, FastAPI, Uvicorn, SQLAlchemy (SQLite)
- **AI/NLP**: Groq API for unstructured text extraction, TF-IDF (Scikit-learn) & Cosine Similarity for semantic scheme matching
- **Core Libraries**: Pydantic, Scikit-learn, Pandas, NumPy

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- Python 3.8+

### 1. Backend Setup
Navigate to the `backend/` directory:
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
```
Create a `.env` file in the `backend/` directory and add your Groq API key:
```
GROQ_API_KEY=your_api_key_here
```
Run the FastAPI server:
```bash
uvicorn main:app --reload
```

### 2. Frontend Setup
Navigate to the `frontend/` directory:
```bash
cd frontend
npm install
npm start
```
The React app will open in your browser at `http://localhost:3000`.

## 📂 Project Structure
- `/backend`: FastAPI application, routing, AI matchmaking logic, database integration.
- `/frontend`: React application containing pages (`Home.jsx`, `Schemes.jsx`, `GetMoreHelp.jsx`).
- `/data`: JSON database (`schemes.json`) of government policies and metadata.

## 🤝 Contributing
Feel free to open issues or submit pull requests. Ensure your code aligns with the existing architecture and respects the premium UI design guidelines.
