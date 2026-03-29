from fastapi import FastAPI
from app.api.routes_auth import router as auth_router
from app.api.routes_movies import router as movies_router
from app.api.routes_recommendations import router as rec_router
from app.api.routes_ratings import router as rating_router

from fastapi.middleware.cors import CORSMiddleware




app = FastAPI(title="Deep Learning Movie Recommendation API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(movies_router)
app.include_router(rec_router)
app.include_router(rating_router)

@app.get("/")
def root():
    return {"message": "Movie Recommendation API Running"}