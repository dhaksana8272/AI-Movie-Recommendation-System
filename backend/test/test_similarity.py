from backend.app.services.similarity_engine import get_similar_movies

movies = get_similar_movies(1)

for m in movies:
    print(m["title"])