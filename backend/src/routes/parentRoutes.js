const router = require('express').Router();
const parentController = require('../controllers/parentController');
const auth = require('../middlewares/authMiddleware');

router.get('/dashboard', auth, parentController.getDashboard);

module.exports = router;
