import json
import urllib.request

payload = {
    "age": 28,
    "income": 150000,
    "occupation": "farmer",
    "category": "all",
    "state": "all",
    "gender": "male",
    "disability": "none"
}

req = urllib.request.Request(
    "http://127.0.0.1:8000/analyze", 
    data=json.dumps(payload).encode('utf-8'),
    headers={'Content-Type': 'application/json'}
)

try:
    with urllib.request.urlopen(req) as response:
        print("Status:", response.status)
        print("Body:", response.read().decode('utf-8'))
except Exception as e:
    print("Error:", e)
