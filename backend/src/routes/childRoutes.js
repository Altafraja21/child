const router = require('express').Router();
const childController = require('../controllers/childController');
const auth = require('../middlewares/authMiddleware');

router.post('/register-device', auth, childController.registerDevice);
router.post('/location', auth, childController.postLocation);
router.post('/app-usage', auth, childController.postAppUsage);
router.get('/:id/activity', auth, childController.getChildActivity);

module.exports = router;
