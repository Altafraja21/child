import { env } from '../config/env';

type RiskInput = {
  screen_time: number;
  app_usage: number;
  time_of_day: number;
};

export async function requestRiskScore(input: RiskInput): Promise<{ risk_score: number; alerts: string[] }> {
  const response = await fetch(`${env.AI_SERVICE_URL}/risk_score`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input)
  });

  if (!response.ok) return { risk_score: 0, alerts: [] };
  return (await response.json()) as { risk_score: number; alerts: string[] };
}
