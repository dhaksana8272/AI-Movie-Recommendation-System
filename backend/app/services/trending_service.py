import pandas as pd

ratings_df = pd.read_csv("C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\data\\ratings.csv")
movies_df = pd.read_csv("C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\data\\movies.csv")


def get_trending_movies(top_n=10):

    movie_stats = ratings_df.groupby("movieId").agg({
        "rating": ["mean", "count"]
    })

    movie_stats.columns = ["avg_rating", "rating_count"]

    trending = movie_stats.sort_values(
        by=["rating_count", "avg_rating"],
        ascending=False
    ).head(top_n)

    trending = trending.reset_index()

    result = pd.merge(trending, movies_df, on="movieId")

    return result.to_dict(orient="records")