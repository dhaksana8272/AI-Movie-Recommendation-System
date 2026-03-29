import pandas as pd

movies_df = pd.read_csv("C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\data\\movies.csv")


def filter_by_genre(genre: str):

    results = movies_df[movies_df["genres"].str.contains(genre, case=False, na=False)]

    return results.head(20).to_dict(orient="records")