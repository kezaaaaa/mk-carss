const express = require('express');
const { getAll } = require('../controllers/postController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.use(requireAuth);
router.get('/', getAll);

module.exports = router;
