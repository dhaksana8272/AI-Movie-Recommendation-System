import os
from dotenv import load_dotenv

load_dotenv()

class Settings:

    PROJECT_NAME = "Deep Learning Recommendation System"

    MYSQL_HOST = "localhost"
    MYSQL_PORT = 3306
    MYSQL_USER = "root"
    MYSQL_PASSWORD = "Root@123"
    MYSQL_DB = "movie_recommender"

    DATABASE_URL = f"mysql+pymysql://root:Root%40123@localhost:3306/movie_recommender"

    SECRET_KEY = "supersecretkey"
    ALGORITHM = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES = 60


settings = Settings()