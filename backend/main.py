import os
from database import engine, contacts
from dotenv import load_dotenv

# 1. Load environment variables first so Groq can find GROQ_API_KEY
load_dotenv()

from fastapi import FastAPI
import json

from services.eligibility import check_eligibility
from services.matcher import rank_schemes
from fastapi.middleware.cors import CORSMiddleware
from services.explanation import generate_explanation
from services.parser import extract_user_data

# 2. Define `app` BEFORE any @app decorators
app = FastAPI()

@app.post("/contact")
def save_contact(data: dict):
    with engine.begin() as conn:
        conn.execute(
            contacts.insert().values(
                name=data.get("name"),
                phone=data.get("phone")
            )
        )
    return {"message": "Contact saved successfully"}

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Government Scheme Analyzer API is running"}


@app.post("/analyze")
def analyze(user: dict):
    # Load schemes dynamically
    with open("../data/schemes.json", encoding="utf-8") as f:
        schemes = json.load(f)

    filtered = check_eligibility(user, schemes)
    ranked = rank_schemes(user, filtered)
    ranked = [(s, sc) for s, sc in ranked if sc > 0.05]

    result = [
        {
            "name": scheme["name"],
            "benefit": scheme["benefit"],
            "score": round(score, 2),
            "reason": generate_explanation(user, scheme),
            "link": scheme.get("link", "")
        }
        for scheme, score in ranked
    ]
    return {"results": result}


# 3. Define the /schemes endpoint
@app.get("/schemes")
def get_schemes():
    with open("../data/schemes.json", encoding="utf-8") as f:
        schemes = json.load(f)
    return {"schemes": schemes}


# 4. Define the /chat endpoint after app is created
@app.post("/chat")
def chat(data: dict):
    message = data.get("message", "")

    # 🧠 LLM parsing
    user = extract_user_data(message)

    # 4. Load schemes dynamically (was missing in your snippet)
    with open("../data/schemes.json", encoding="utf-8") as f:
        schemes = json.load(f)

    # Pipeline
    filtered = check_eligibility(user, schemes)
    ranked = rank_schemes(user, filtered)
    
    # Matching the threshold from analyze
    ranked = [(s, sc) for s, sc in ranked if sc > 0.05]

    result = [
        {
            "name": scheme["name"],
            "benefit": scheme["benefit"],
            "score": round(score, 2),
            "reason": generate_explanation(user, scheme), # Added reason back so UI works
            "link": scheme.get("link", "")
        }
        for scheme, score in ranked
    ]

    return {
        "parsed_user": user,
        "results": result
    }