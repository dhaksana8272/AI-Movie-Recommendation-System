import pandas as pd

movies_df = pd.read_csv("C:\\Users\\SMART\\\MOVIES-DEEPLEARNING\\\data\\movies.csv")

MOOD_GENRE_MAP = {
    "happy": ["Comedy", "Animation"],
    "sad": ["Drama"],
    "excited": ["Action", "Adventure"],
    "romantic": ["Romance"],
    "relax": ["Animation", "Fantasy"]
}


def recommend_by_mood(mood: str, top_n=10):

    mood = mood.lower()

    if mood not in MOOD_GENRE_MAP:
        return []

    genres = MOOD_GENRE_MAP[mood]

    results = movies_df[
        movies_df["genres"].str.contains("|".join(genres), case=False, na=False)
    ]

    return results.head(top_n).to_dict(orient="records")