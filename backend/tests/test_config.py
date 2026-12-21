import pytest
from pydantic import ValidationError

from app.core.config import BACKEND_DIR, Settings


def test_settings_read_environment_variables(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("APP_NAME", "Test API")
    monkeypatch.setenv("ENVIRONMENT", "production")
    monkeypatch.setenv("CORS_ORIGINS", '["https://one.test", "https://two.test"]')

    settings = Settings(_env_file=None)

    assert settings.app_name == "Test API"
    assert settings.environment == "production"
    assert settings.cors_origins == ["https://one.test", "https://two.test"]


def test_settings_reject_unknown_environment(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("ENVIRONMENT", "prodution")

    with pytest.raises(ValidationError):
        Settings(_env_file=None)


def test_env_example_lists_every_setting() -> None:
    lines = (BACKEND_DIR / ".env.example").read_text(encoding="utf-8").splitlines()
    documented = {line.split("=")[0].lower() for line in lines if line and line[0] != "#"}

    assert documented == set(Settings.model_fields)
