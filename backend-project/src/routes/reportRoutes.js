const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { departmentSummary, departmentDetails } = require('../controllers/reportController');

const router = express.Router();

router.use(requireAuth);

router.get('/departments', departmentSummary);
router.get('/departments/:department', departmentDetails);

module.exports = router;

