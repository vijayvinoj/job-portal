const express = require('express');
const router = express.Router();

const {
    applyJob,
    getApplications,
    updateApplicationStatus
} = require('../controllers/applicationController');

const { protect, restrictTo } = require('../middleware/authMiddleware');

router.post('/', protect, restrictTo('candidate', 'admin'), applyJob);
router.get('/', protect, getApplications);
router.put('/:id', protect, restrictTo('recruiter', 'admin'), updateApplicationStatus);

module.exports = router;
