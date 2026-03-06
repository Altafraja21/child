from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    response = client.get('/health')
    assert response.status_code == 200
    assert response.json()['status'] == 'ok'


def test_risk_score():
    response = client.post('/risk_score', json={
        'screen_time': 30000,
        'app_usage': 80,
        'time_of_day': 2400
    })
    data = response.json()
    assert response.status_code == 200
    assert data['risk_score'] >= 70
    assert len(data['alerts']) > 0
