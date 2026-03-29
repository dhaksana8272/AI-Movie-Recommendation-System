import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import CountVectorizer

movies_df = pd.read_csv("C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\data\\movies.csv")

vectorizer = CountVectorizer(tokenizer=lambda x: x.split("|"))
genre_matrix = vectorizer.fit_transform(movies_df["genres"])

similarity = cosine_similarity(genre_matrix)


def get_similar_movies(movie_id, top_n=10):

    if movie_id not in movies_df["movieId"].values:
        return []

    idx = movies_df[movies_df["movieId"] == movie_id].index[0]

    scores = list(enumerate(similarity[idx]))
    scores = sorted(scores, key=lambda x: x[1], reverse=True)[1:top_n+1]

    movie_indices = [i[0] for i in scores]

    return movies_df.iloc[movie_indices].to_dict(orient="records")