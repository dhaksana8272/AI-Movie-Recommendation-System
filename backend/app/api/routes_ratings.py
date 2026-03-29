from fastapi import APIRouter
import pandas as pd

from app.schemas.rating_schema import RatingInput

router = APIRouter(prefix="/ratings", tags=["Ratings"])

DATA_PATH = "C:\\Users\\SMART\\MOVIES-DEEPLEARNING\\data\\ratings.csv"


@router.post("/add")
def add_rating(rating: RatingInput):

    df = pd.read_csv(DATA_PATH)

    new_row = {
        "userId": rating.userId,
        "movieId": rating.movieId,
        "rating": rating.rating,
        "timestamp": 0
    }

    df = df._append(new_row, ignore_index=True)

    df.to_csv(DATA_PATH, index=False)

    return {"message": "Rating added successfully"}