from groq import Groq
import os
import json
import re

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def clean_number(value):
    """
    Convert strings like '2 lakh', '₹1,50,000', '200000' → int
    """
    if value in ["all", None, ""]:
        return 0

    value = str(value).lower().replace(",", "").replace("₹", "").strip()

    # Handle lakh / crore
    if "lakh" in value:
        num = re.findall(r'\d+', value)
        return int(num[0]) * 100000 if num else 0

    if "crore" in value:
        num = re.findall(r'\d+', value)
        return int(num[0]) * 10000000 if num else 0

    # Normal number
    digits = ''.join(filter(str.isdigit, value))
    return int(digits) if digits else 0


def extract_user_data(message):
    prompt = f"""
    Extract user details from the following text and return ONLY valid JSON.

    Rules:
    - No explanation
    - No markdown
    - Only JSON output

    Fields:
    - age (number)
    - income (number)
    - occupation (string)
    - state (string)
    - category (string)

    If missing, use "all".

    Text:
    "{message}"
    """

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0
        )

        content = response.choices[0].message.content.strip()

        # 🔥 Remove markdown if LLM still acts dumb
        match = re.search(r'```(?:json)?(.*?)```', content, re.DOTALL)
        if match:
            content = match.group(1).strip()

        parsed = json.loads(content)

        # 🔥 Clean + enforce types
        parsed["age"] = clean_number(parsed.get("age", 25))
        parsed["income"] = clean_number(parsed.get("income", 200000))

        parsed["occupation"] = str(parsed.get("occupation", "all")).lower()
        parsed["state"] = str(parsed.get("state", "all")).lower()
        parsed["category"] = str(parsed.get("category", "all")).lower()

        return parsed

    except Exception as e:
        print("❌ Parser Error:", e)
        print("Raw LLM output:", content if 'content' in locals() else "No content")

        # 🔥 Safe fallback (never crash your app)
        return {
            "age": 25,
            "income": 200000,
            "occupation": "all",
            "state": "all",
            "category": "all"
        }