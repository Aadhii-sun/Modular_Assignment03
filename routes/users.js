const express = require('express');
const {
  getUsers,
  getUser,
  updateUser,
  deactivateUser,
  activateUser,
  deleteUser,
  getUserStats
} = require('../controllers/userController');
const { authenticateToken, authorize } = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(authenticateToken);

// User management routes (Admin/Manager only)
router.get('/', authorize('admin', 'manager'), getUsers);
router.get('/stats', authorize('admin', 'manager'), getUserStats);
router.get('/:id', authorize('admin', 'manager'), getUser);
router.put('/:id', authorize('admin', 'manager'), updateUser);
router.put('/:id/deactivate', authorize('admin'), deactivateUser);
router.put('/:id/activate', authorize('admin'), activateUser);
router.delete('/:id', authorize('admin'), deleteUser);

module.exports = router;
