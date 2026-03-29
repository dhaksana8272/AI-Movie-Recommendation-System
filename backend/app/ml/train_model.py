from backend.app.ml.preprocess import preprocess_data
from backend.app.ml.model_architecture import build_model
import numpy as np
import pickle

MODEL_PATH = "model_store/recommender_model.h5"


def train():

    X, y, user_encoder, movie_encoder = preprocess_data()

    num_users = len(user_encoder.classes_)
    num_movies = len(movie_encoder.classes_)

    model = build_model(num_users, num_movies)

    model.fit(
        [X[:, 0], X[:, 1]],
        y,
        epochs=5,
        batch_size=64,
        validation_split=0.1
    )

    model.save(MODEL_PATH)

    print("Model trained and saved!")


if __name__ == "__main__":
    train()