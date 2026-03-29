import pandas as pd

movies_df = pd.read_csv("C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\data\\movies.csv")


def search_movies(query: str):

    results = movies_df[movies_df["title"].str.contains(query, case=False, na=False)]

    return results.head(20).to_dict(orient="records")