const express = require('express');
const {
  getCases,
  getCase,
  createCase,
  updateCase,
  resolveCase,
  deleteCase,
  getCaseStats
} = require('../controllers/caseController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(authenticateToken);

// Case routes
router.get('/', getCases);
router.get('/stats', getCaseStats);
router.get('/:id', getCase);
router.post('/', createCase);
router.put('/:id', updateCase);
router.put('/:id/resolve', resolveCase);
router.delete('/:id', deleteCase);

module.exports = router;
