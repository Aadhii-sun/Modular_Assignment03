const express = require('express');
const {
  getActivities,
  getActivity,
  createActivity,
  updateActivity,
  completeActivity,
  deleteActivity,
  getActivityStats
} = require('../controllers/activityController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(authenticateToken);

// Activity routes
router.get('/', getActivities);
router.get('/stats', getActivityStats);
router.get('/:id', getActivity);
router.post('/', createActivity);
router.put('/:id', updateActivity);
router.put('/:id/complete', completeActivity);
router.delete('/:id', deleteActivity);

module.exports = router;
