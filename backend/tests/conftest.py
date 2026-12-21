import pytest
from fastapi.testclient import TestClient

from app.core.config import Settings
from app.main import create_app

ALLOWED_ORIGIN = "http://frontend.test"


@pytest.fixture
def client() -> TestClient:
    # _env_file=None keeps a developer's own .env from changing test results.
    settings = Settings(_env_file=None, environment="test", cors_origins=[ALLOWED_ORIGIN])
    return TestClient(create_app(settings))
