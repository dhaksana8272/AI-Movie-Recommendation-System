from backend.app.services.mood_recommender import recommend_by_mood

movies = recommend_by_mood("happy")

for m in movies:
    print(m["title"])