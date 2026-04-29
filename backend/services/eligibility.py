def check_eligibility(user, schemes):
    eligible_schemes = []

    for scheme in schemes:
        # Min age check
        user_age = user.get("age", "all")
        if user_age != "all" and isinstance(user_age, (int, float)):
            if user_age < scheme.get("min_age", 0):
                continue

            # Max age check (for senior citizen / youth schemes)
            if user_age > scheme.get("max_age", 999):
                continue

        # Income check
        user_income = user.get("income", "all")
        if user_income != "all" and isinstance(user_income, (int, float)):
            if user_income > scheme.get("max_income", float('inf')):
                continue

        # Occupation check
        if scheme["occupation"] != "all" and user["occupation"] != scheme["occupation"]:
            continue

        # Category check
        if scheme["category"] != "all" and user["category"] != scheme["category"]:
            continue

        # State check
        if scheme["state"] != "all" and user["state"] != scheme["state"]:
            continue

        # Gender check (only if scheme specifies a gender requirement)
        scheme_gender = scheme.get("gender", "all")
        if scheme_gender != "all" and user.get("gender", "all") != scheme_gender:
            continue

        # Disability check (only if scheme requires disability)
        scheme_disability = scheme.get("disability", "all")
        if scheme_disability != "all" and user.get("disability", "none") == "none":
            continue

        eligible_schemes.append(scheme)

    return eligible_schemes