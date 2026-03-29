import pandas as pd
from sklearn.preprocessing import LabelEncoder
import pickle
import os


DATA_PATH = "C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\data\\ratings.csv"
MODEL_PATH = "model_store/"


def preprocess_data():

    ratings = pd.read_csv(DATA_PATH)

    user_encoder = LabelEncoder()
    movie_encoder = LabelEncoder()

    ratings["user"] = user_encoder.fit_transform(ratings["userId"])
    ratings["movie"] = movie_encoder.fit_transform(ratings["movieId"])

    X = ratings[["user", "movie"]].values
    y = ratings["rating"].values

    # Save encoders
    os.makedirs(MODEL_PATH, exist_ok=True)

    with open(MODEL_PATH + "user_encoder.pkl", "wb") as f:
        pickle.dump(user_encoder, f)

    with open(MODEL_PATH + "movie_encoder.pkl", "wb") as f:
        pickle.dump(movie_encoder, f)

    return X, y, user_encoder, movie_encoder


if __name__ == "__main__":
    X, y, _, _ = preprocess_data()
    print("Preprocessing done:", X.shape)