from pydantic import BaseModel


class RatingInput(BaseModel):

    userId: int
    movieId: int
    rating: float