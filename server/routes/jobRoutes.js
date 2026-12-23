const express = require('express');
const router = express.Router();

const {
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob
} = require('../controllers/jobController');

const { protect, restrictTo } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getJobs);
router.get('/:id', getJobById);

// Protected & RBAC-restricted routes
router.post('/', protect, restrictTo('recruiter', 'admin'), createJob);
router.put('/:id', protect, restrictTo('recruiter', 'admin'), updateJob);
router.delete('/:id', protect, restrictTo('recruiter', 'admin'), deleteJob);

module.exports = router;
