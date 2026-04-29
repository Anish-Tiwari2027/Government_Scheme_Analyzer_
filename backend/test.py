import json
import sys
sys.path.append('.')
from services.eligibility import check_eligibility
from services.matcher import rank_schemes

with open('../data/schemes.json') as f:
    schemes = json.load(f)

user = {
    "age": 28,
    "income": 150000,
    "occupation": "farmer",
    "category": "all",
    "state": "all",
    "gender": "male",
    "disability": "none"
}

filtered = check_eligibility(user, schemes)
print(f"Filtered count: {len(filtered)}")
for s in filtered:
    print(" -", s["name"])

ranked = rank_schemes(user, filtered)
print("\nRanked:")
for s, sc in ranked:
    print(f" - {s['name']}: {sc}")