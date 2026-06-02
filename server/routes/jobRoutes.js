const express = require('express');
const router = express.Router();

const { createJob } = require('../controllers/jobController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

//post with bouncer fn before the controller.

router.post('/', protect, restrictTo('recruiter', 'admin'), createJob);



module.exports = router;                  
