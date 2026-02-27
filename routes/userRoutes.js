const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { getUsers, getProfile } = require('../controllers/userController');

router.get('/profile', authMiddleware, getProfile);
router.get('/', authMiddleware, roleMiddleware('admin'), getUsers);

module.exports = router;