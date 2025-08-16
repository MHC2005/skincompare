import os

class Settings:
    FLASK_ENV = os.getenv("FLASK_ENV", "development")
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:5173")
    DEFAULT_CURRENCY = os.getenv("DEFAULT_CURRENCY", "USD")
    MARKETS_ENABLED = [s.strip() for s in os.getenv("MARKETS_ENABLED", "mock_a,mock_b,mock_c").split(",")]

settings = Settings()
