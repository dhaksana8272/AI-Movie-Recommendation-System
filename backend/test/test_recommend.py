from backend.app.ml.recommend import recommend_movies

results = recommend_movies(user_id=1)

for movie in results:
    print(movie)