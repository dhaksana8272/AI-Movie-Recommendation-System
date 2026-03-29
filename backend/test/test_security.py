from backend.app.core.security import hash_password, verify_password, create_access_token

password = "test123"

hashed = hash_password(password)

print("Hashed:", hashed)

print("Verify:", verify_password("test123", hashed))

token = create_access_token({"user_id": 1})

print("JWT Token:", token)