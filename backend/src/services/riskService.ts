import { prisma } from '../config/prisma';
import { requestRiskScore } from './aiService';

export async function calculateAndPersistRisk(childId: string) {
  const usage = await prisma.appUsage.findMany({
    where: { childId, capturedAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } }
  });

  const screenTime = usage.reduce((acc, item) => acc + item.durationSeconds, 0);
  const lateNight = usage
    .filter((item) => {
      const hour = item.capturedAt.getHours();
      return hour >= 0 && hour <= 5;
    })
    .reduce((acc, item) => acc + item.durationSeconds, 0);

  const ai = await requestRiskScore({
    screen_time: screenTime,
    app_usage: usage.length,
    time_of_day: lateNight
  });

  const entry = await prisma.riskScore.create({
    data: {
      childId,
      score: ai.risk_score,
      reason: ai.alerts.join('; ') || 'No elevated risk detected'
    }
  });

  return { entry, ai };
}
