
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Derara AI Portfolio API"
    app_env: str = "development"
    api_version: str = "1.0.0"

    # Groq cloud AI configuration
    groq_api_key: str
    groq_model: str = "openai/gpt-oss-120b"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
