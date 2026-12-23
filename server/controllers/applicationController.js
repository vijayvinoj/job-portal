const Application = require('../models/Application');
const Job = require('../models/Job');

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private (Candidate)
const applyJob = async (req, res) => {
    try {
        const { jobId, resume, coverLetter } = req.body;

        if (!jobId || !resume) {
            return res.status(400).json({ message: 'Please provide jobId and resume' });
        }

        // Check if job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({
            job: jobId,
            candidate: req.user._id
        });

        if (existingApplication) {
            return res.status(400).json({ message: 'You have already applied for this job' });
        }

        const application = await Application.create({
            job: jobId,
            candidate: req.user._id,
            resume,
            coverLetter
        });

        res.status(201).json({
            success: true,
            data: application,
            message: 'Application submitted successfully.'
        });
    } catch (error) {
        console.error(error);
        if (error.code === 11000) {
            return res.status(400).json({ message: 'You have already applied for this job' });
        }
        res.status(500).json({ message: 'Server error while submitting application' });
    }
};

// @desc    Get applications (role-based)
// @route   GET /api/applications
// @access  Private
const getApplications = async (req, res) => {
    try {
        let query = {};

        if (req.user.role === 'candidate') {
            query.candidate = req.user._id;
        } else if (req.user.role === 'recruiter') {
            // Find all jobs posted by this recruiter
            const recruiterJobs = await Job.find({ recruiterId: req.user._id }).select('_id');
            const jobIds = recruiterJobs.map(job => job._id);
            query.job = { $in: jobIds };
        } else if (req.user.role === 'admin') {
            // Admin sees all applications
            query = {};
        }

        const applications = await Application.find(query)
            .populate('job', 'title company')
            .populate('candidate', 'name email');

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while fetching applications' });
    }
};

// @desc    Update application status
// @route   PUT /api/applications/:id
// @access  Private (Job Owner Recruiter, Admin)
const updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'reviewed', 'accepted', 'rejected'];

        if (!status || !validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Please provide a valid status (pending, reviewed, accepted, rejected)' });
        }

        const application = await Application.findById(req.params.id).populate('job');

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        // Check if recruiter owns the job or is admin
        if (req.user.role !== 'admin' && application.job.recruiterId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Forbidden: You are not authorized to update this application' });
        }

        application.status = status;
        await application.save();

        res.status(200).json({
            success: true,
            data: application,
            message: 'Application status updated successfully.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while updating application status' });
    }
};

module.exports = {
    applyJob,
    getApplications,
    updateApplicationStatus
};
