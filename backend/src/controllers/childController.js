const { v4: uuid } = require('uuid');
const childRepository = require('../repositories/childRepository');
const { calculateRisk } = require('../services/riskService');
const { emitEvent } = require('../events/socket');
const redis = require('../db/redis');

exports.registerDevice = async (req, res, next) => {
  try {
    const { childId, deviceName, platform } = req.body;
    const result = await childRepository.registerDevice({ deviceId: uuid(), childId, deviceName, platform });
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

exports.postLocation = async (req, res, next) => {
  try {
    const { childId, latitude, longitude, recordedAt } = req.body;
    const result = await childRepository.saveLocation({ id: uuid(), childId, latitude, longitude, recordedAt });
    await redis.set(`child:${childId}:latestLocation`, JSON.stringify(result.rows[0]), 'EX', 300);
    emitEvent('location_update', result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

exports.postAppUsage = async (req, res, next) => {
  try {
    const { childId, appPackage, durationSeconds, capturedAt } = req.body;
    const result = await childRepository.saveAppUsage({ id: uuid(), childId, appPackage, durationSeconds, capturedAt });
    const risk = await calculateRisk(childId);
    emitEvent('screen_time_update', { childId, durationSeconds, capturedAt });

    if (risk.score > 70) {
      const alert = { childId, type: 'risk', message: risk.reason, severity: 'high', createdAt: new Date().toISOString() };
      emitEvent('alert_created', alert);
    }

    res.status(201).json({ usage: result.rows[0], risk });
  } catch (error) {
    next(error);
  }
};

exports.getChildActivity = async (req, res, next) => {
  try {
    const result = await childRepository.getActivityByChildId(req.params.id);
    res.json({ activity: result.rows });
  } catch (error) {
    next(error);
  }
};
