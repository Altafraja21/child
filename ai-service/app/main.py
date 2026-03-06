from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="Parental Monitoring AI Service", version="1.0.0")


class ActivityPayload(BaseModel):
    screen_time: int = Field(ge=0)
    app_usage: int = Field(ge=0)
    time_of_day: int = Field(ge=0)


class RiskResponse(BaseModel):
    risk_score: int
    alerts: list[str]


def score(payload: ActivityPayload) -> RiskResponse:
    score_val = min(100, round(payload.screen_time / 60 + payload.app_usage * 4 + payload.time_of_day / 45))
    alerts: list[str] = []
    if payload.screen_time > 6 * 3600:
        alerts.append("Excessive screen time detected")
    if payload.time_of_day > 1800:
        alerts.append("Late-night usage pattern detected")
    if payload.app_usage > 60:
        alerts.append("Unusual app switching behavior")
    return RiskResponse(risk_score=score_val, alerts=alerts)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/analyze_activity", response_model=RiskResponse)
def analyze_activity(payload: ActivityPayload) -> RiskResponse:
    return score(payload)


@app.post("/risk_score", response_model=RiskResponse)
def risk_score(payload: ActivityPayload) -> RiskResponse:
    return score(payload)
