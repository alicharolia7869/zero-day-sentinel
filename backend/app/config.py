from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    app_name: str = "ZeroDay Sentinel API"
    secret_key: str = "dev-secret-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24
    database_url: str = "sqlite+aiosqlite:///./zeroday_sentinel.db"
    redis_url: str = "redis://localhost:6379/0"
    cors_origins: str = "http://localhost:3000"
    demo_mode: bool = True
    rate_limit: str = "100/minute"
    ml_model_path: str = "models"
    upload_dir: str = "uploads"
    detection_sensitivity: float = 0.65
    alert_threshold: float = 61.0
    default_model: str = "isolation_forest"

    class Config:
        env_file = ".env"
        extra = "ignore"

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",")]


@lru_cache
def get_settings() -> Settings:
    return Settings()
