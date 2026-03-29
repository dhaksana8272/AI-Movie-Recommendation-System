from backend.app.services.trending_service import get_trending_movies

movies = get_trending_movies()

for m in movies:
    print(m["title"], m["avg_rating"])