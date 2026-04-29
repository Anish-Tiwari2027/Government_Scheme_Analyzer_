def generate_explanation(user, scheme):
    reasons = []

    if user["income"] <= scheme["max_income"]:
        reasons.append("your income is within the required limit")

    if scheme["occupation"] == "all" or user["occupation"] == scheme["occupation"]:
        reasons.append("your occupation matches the scheme criteria")

    if scheme["category"] == "all" or user["category"] == scheme["category"]:
        reasons.append("your category is eligible")

    if scheme["state"] == "all" or user["state"] == scheme["state"]:
        reasons.append("the scheme is available in your state")

    return "You are eligible because " + ", ".join(reasons) + "."