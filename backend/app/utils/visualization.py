import pandas as pd
import matplotlib.pyplot as plt

DATA_PATH = "C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\data\\ratings.csv"


def user_activity_plot(user_id):

    df = pd.read_csv(DATA_PATH)

    user_data = df[df["userId"] == user_id]

    if user_data.empty:
        return "No data for this user"

    movie_counts = user_data["movieId"].value_counts().head(10)

    plt.figure()
    movie_counts.plot(kind="bar")
    plt.title(f"User {user_id} Activity")
    plt.xlabel("Movie ID")
    plt.ylabel("Ratings Count")

    file_path = f"user_{user_id}_activity.png"
    plt.savefig(file_path)
    plt.close()

    return file_path