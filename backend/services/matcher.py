def rank_schemes(user, schemes):
    """
    Point-based scoring out of 100:
      - Occupation  30 pts  (exact=30, generic 'all'=15)
      - Category    20 pts  (exact=20, generic 'all'=10)
      - State       10 pts  (exact=10, generic 'all'=5)
      - Gender      10 pts  (exact=10, generic 'all'=5)
      - Disability  10 pts  (exact=10, generic 'all'=5)
      - Income      20 pts  (8pt base for qualifying + up to 12pt proximity bonus)
    Final score = total_points / 100  (so 0.0 to 1.0)
    """
    scored = []

    for scheme in schemes:
        points = 0.0

        # --- Occupation (30 pts) ---
        if scheme["occupation"] == "all":
            points += 15          # generic — half credit
        elif user["occupation"] == scheme["occupation"]:
            points += 30          # exact match — full credit

        # --- Category (20 pts) ---
        if scheme["category"] == "all":
            points += 10          # generic — half credit
        elif user["category"] == scheme["category"]:
            points += 20          # exact match — full credit

        # --- State (10 pts) ---
        if scheme["state"] == "all":
            points += 5           # generic — half credit
        elif user["state"] == scheme["state"]:
            points += 10          # exact match — full credit

        # --- Gender (10 pts) ---
        scheme_gender = scheme.get("gender", "all")
        if scheme_gender == "all":
            points += 5           # generic — half credit
        elif user.get("gender", "all") == scheme_gender:
            points += 10          # exact match — full credit

        # --- Disability (10 pts) ---
        scheme_disability = scheme.get("disability", "all")
        if scheme_disability == "all":
            points += 5           # generic — half credit
        elif user.get("disability", "none") != "none":
            points += 10          # user has a disability and scheme targets disabled

        # --- Income proximity (20 pts) ---
        # 8pt guaranteed base for qualifying, up to 12pt bonus for low income
        if scheme["max_income"] > 0:
            ratio = user["income"] / scheme["max_income"]   # 0..1
            income_pts = 8 + 12 * max(0.0, 1.0 - ratio)
        else:
            income_pts = 8
        points += income_pts

        scored.append((scheme, round(points / 100, 4)))

    # Sort best first
    scored.sort(key=lambda x: x[1], reverse=True)
    return scored