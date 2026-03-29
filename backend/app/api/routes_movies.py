from fastapi import APIRouter
import pandas as pd

from app.utils.search import search_movies
from app.utils.genre_filter import filter_by_genre

router = APIRouter(prefix="/movies", tags=["Movies"])

movies_df = pd.read_csv("C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\data\\movies.csv")


@router.get("/all")
def get_movies():

    return movies_df.head(50).to_dict(orient="records")


@router.get("/search")
def search(query: str):

    return search_movies(query)


@router.get("/genre/{genre}")
def genre_movies(genre: str):

    return filter_by_genre(genre)