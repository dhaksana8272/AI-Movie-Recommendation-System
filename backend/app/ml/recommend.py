import numpy as np
import pickle
import pandas as pd
from tensorflow.keras.models import load_model

MODEL_PATH = "C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\model_store\\recommender_model.h5"
DATA_PATH = "C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\data\\movies.csv"

# model = load_model(MODEL_PATH)
model = load_model(MODEL_PATH, compile=False)

with open("C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\model_store\\user_encoder.pkl", "rb") as f:
    user_encoder = pickle.load(f)

with open("C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\model_store\\movie_encoder.pkl", "rb") as f:
    movie_encoder = pickle.load(f)

movies_df = pd.read_csv(DATA_PATH)


def recommend_movies(user_id, top_n=10):
    if user_id not in user_encoder.classes_:
        from app.services.trending_service import get_trending_movies
        return get_trending_movies()

    if user_id not in user_encoder.classes_:
        return []

    user_encoded = user_encoder.transform([user_id])[0]

    movie_ids = movie_encoder.classes_
    movie_encoded = movie_encoder.transform(movie_ids)

    user_array = np.full(len(movie_encoded), user_encoded)

    predictions = model.predict([user_array, movie_encoded], verbose=0)

    top_indices = np.argsort(predictions.flatten())[-top_n:]

    recommended_movie_ids = movie_ids[top_indices]

    results = movies_df[movies_df["movieId"].isin(recommended_movie_ids)]

    return results.to_dict(orient="records")
    