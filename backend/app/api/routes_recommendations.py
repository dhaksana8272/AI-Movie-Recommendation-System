# from fastapi import APIRouter

# from app.ml.recommend import recommend_movies
# from app.services.similarity_engine import get_similar_movies
# from app.services.trending_service import get_trending_movies

# router = APIRouter(prefix="/recommend", tags=["Recommendations"])


# @router.get("/{user_id}")
# def get_recommendations(user_id: int):

#     return recommend_movies(user_id)


# @router.get("/similar/{movie_id}")
# def similar_movies(movie_id: int):

#     return get_similar_movies(movie_id)


# @router.get("/trending")
# def trending():

#     return get_trending_movies()


from fastapi import APIRouter

from app.ml.recommend import recommend_movies
from app.services.similarity_engine import get_similar_movies
from app.services.trending_service import get_trending_movies
from app.services.mood_recommender import recommend_by_mood
from app.utils.explain_ai import explain_recommendation
from app.utils.visualization import user_activity_plot

router = APIRouter(prefix="/recommend", tags=["Recommendations"])


# ✅ FIXED ROUTES FIRST

@router.get("/trending")
def trending():
    return get_trending_movies()


@router.get("/similar/{movie_id}")
def similar_movies(movie_id: int):
    return get_similar_movies(movie_id)


# ✅ DYNAMIC ROUTE LAST

@router.get("/{user_id}")
def get_recommendations(user_id: int):
    return recommend_movies(user_id)

@router.get("/mood/{mood}")
def mood_recommend(mood: str):
    return recommend_by_mood(mood)


@router.get("/explain/{user_id}")
def explain(user_id: int):
    recs = recommend_movies(user_id)
    return explain_recommendation(user_id, recs)

@router.get("/visualize/{user_id}")
def visualize(user_id: int):
    return {"image": user_activity_plot(user_id)}