def explain_recommendation(user_id, recommended_movies):

    explanations = []

    for movie in recommended_movies:

        explanation = {
            "movie": movie["title"],
            "reason": f"Recommended based on similar users and your viewing patterns"
        }

        explanations.append(explanation)

    return explanations