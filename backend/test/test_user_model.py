from backend.app.core.database import engine
from backend.app.models.user_model import Base

print("Creating tables...")

Base.metadata.create_all(bind=engine)

print("Tables created successfully")