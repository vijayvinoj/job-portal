const Job = require('../models/Job');

// @desc    Get all jobs
// @route   GET /api/job
// @access  Public
const getJobs = async (req, res) => {
    try {
        const { keyword, company } = req.query;
        let query = {};

        if (keyword) {
            query.title = { $regex: keyword, $options: 'i' };
        }
        if (company) {
            query.company = { $regex: company, $options: 'i' };
        }

        const jobs = await Job.find(query).populate('recruiterId', 'name email');
        res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while fetching jobs' });
    }
};

// @desc    Get single job by ID
// @route   GET /api/job/:id
// @access  Public
const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate('recruiterId', 'name email');

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        res.status(200).json({
            success: true,
            data: job
        });
    } catch (error) {
        console.error(error);
        if (error.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Job not found' });
        }
        res.status(500).json({ message: 'Server error while fetching job' });
    }
};

// @desc    Create a new job
// @route   POST /api/job
// @access  Private (Recruiter, Admin)
const createJob = async (req, res) => {
    try {
        const { title, company, description, skills } = req.body;

        if (!title || !company || !description) {
            return res.status(400).json({ message: 'Please provide title, company name, and description' });
        }

        const job = await Job.create({
            title,
            company,
            description,
            skills,
            recruiterId: req.user._id
        });

        res.status(201).json({
            success: true,
            data: job,
            message: 'Job created successfully.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during job creation' });
    }
};

// @desc    Update a job
// @route   PUT /api/job/:id
// @access  Private (Owner Recruiter, Admin)
const updateJob = async (req, res) => {
    try {
        let job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Check ownership or admin role
        if (job.recruiterId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Forbidden: You are not authorized to update this job' });
        }

        job = await Job.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: job,
            message: 'Job updated successfully.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while updating job' });
    }
};

// @desc    Delete a job
// @route   DELETE /api/job/:id
// @access  Private (Owner Recruiter, Admin)
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Check ownership or admin role
        if (job.recruiterId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Forbidden: You are not authorized to delete this job' });
        }

        await job.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Job deleted successfully.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while deleting job' });
    }
};

module.exports = {
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob
};
