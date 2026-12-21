from fastapi.testclient import TestClient

from tests.conftest import ALLOWED_ORIGIN


def test_health_returns_ok(client: TestClient) -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_cors_allows_configured_origin(client: TestClient) -> None:
    response = client.get("/health", headers={"Origin": ALLOWED_ORIGIN})

    assert response.headers["access-control-allow-origin"] == ALLOWED_ORIGIN


def test_cors_does_not_allow_unknown_origin(client: TestClient) -> None:
    response = client.get("/health", headers={"Origin": "http://unknown.test"})

    assert "access-control-allow-origin" not in response.headers
