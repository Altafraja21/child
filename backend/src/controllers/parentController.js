const dashboardRepository = require('../repositories/dashboardRepository');

exports.getDashboard = async (req, res, next) => {
  try {
    const data = await dashboardRepository.getParentDashboard(req.user.sub);
    return res.json(data);
  } catch (error) {
    return next(error);
  }
};
