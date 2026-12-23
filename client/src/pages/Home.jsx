import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Home() {
    const [jobs, setJobs] = useState([]);
    const [keyword, setKeyword] = useState('');
    const [companyFilter, setCompanyFilter] = useState('');
    const [loading, setLoading] = useState(true);
    const [selectedJob, setSelectedJob] = useState(null);
    const [resume, setResume] = useState('');
    const [coverLetter, setCoverLetter] = useState('');
    const [applyError, setApplyError] = useState('');
    const [applySuccess, setApplySuccess] = useState('');
    const { user } = useAuth();

    const fetchJobs = async () => {
        try {
            const params = {};
            if (keyword) params.keyword = keyword;
            if (companyFilter) params.company = companyFilter;

            const res = await API.get('/job', { params });
            setJobs(res.data.data);
        } catch (err) {
            console.error('Failed to fetch jobs', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, [keyword, companyFilter]);

    const handleApply = async (e) => {
        e.preventDefault();
        setApplyError('');
        setApplySuccess('');
        try {
            await API.post('/applications', {
                jobId: selectedJob._id,
                resume,
                coverLetter
            });
            setApplySuccess('Application submitted successfully!');
            setTimeout(() => {
                setSelectedJob(null);
                setResume('');
                setCoverLetter('');
                setApplySuccess('');
            }, 1500);
        } catch (err) {
            setApplyError(err.response?.data?.message || 'Failed to apply');
        }
    };

    const handleDeleteJob = async (jobId) => {
        if (!window.confirm('Are you sure you want to delete this job?')) return;
        try {
            await API.delete(`/job/${jobId}`);
            fetchJobs();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete job');
        }
    };

    return (
        <div className="container">
            <div className="hero-section">
                <h1>Find Your Dream Career</h1>
                <p>Explore exciting roles from top companies worldwide.</p>
                <div className="search-bar-container">
                    <input
                        type="text"
                        placeholder="Search by job title or keyword..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Filter by company..."
                        value={companyFilter}
                        onChange={(e) => setCompanyFilter(e.target.value)}
                    />
                </div>
            </div>

            {loading ? (
                <div className="loading-state">Loading jobs...</div>
            ) : jobs.length === 0 ? (
                <div className="empty-state">No jobs found matching your criteria.</div>
            ) : (
                <div className="jobs-grid">
                    {jobs.map((job) => (
                        <div key={job._id} className="job-card">
                            <h3>{job.title}</h3>
                            <p className="company">🏢 {job.company}</p>
                            <p className="description">{job.description.substring(0, 120)}...</p>
                            {job.skills && job.skills.length > 0 && (
                                <div className="skills-tags">
                                    {job.skills.map((skill, index) => (
                                        <span key={index} className="skill-tag">{skill}</span>
                                    ))}
                                </div>
                            )}
                            <div className="job-card-actions">
                                {user?.role === 'candidate' && (
                                    <button
                                        onClick={() => setSelectedJob(job)}
                                        className="btn-primary-sm"
                                    >
                                        Apply Now
                                    </button>
                                )}
                                {user && (user.role === 'admin' || user._id === job.recruiterId?._id) && (
                                    <button
                                        onClick={() => handleDeleteJob(job._id)}
                                        className="btn-danger-sm"
                                    >
                                        Delete
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedJob && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Apply for {selectedJob.title}</h3>
                        <p className="modal-company">{selectedJob.company}</p>
                        {applyError && <div className="alert error">{applyError}</div>}
                        {applySuccess && <div className="alert success">{applySuccess}</div>}
                        <form onSubmit={handleApply}>
                            <div className="form-group">
                                <label>Resume Link / Portfolio URL</label>
                                <input
                                    type="url"
                                    value={resume}
                                    onChange={(e) => setResume(e.target.value)}
                                    required
                                    placeholder="https://linkedin.com/in/my-resume"
                                />
                            </div>
                            <div className="form-group">
                                <label>Cover Letter (Optional)</label>
                                <textarea
                                    rows="4"
                                    value={coverLetter}
                                    onChange={(e) => setCoverLetter(e.target.value)}
                                    placeholder="Why are you a great fit for this role?"
                                ></textarea>
                            </div>
                            <div className="modal-actions">
                                <button type="submit" className="btn-primary">Submit Application</button>
                                <button
                                    type="button"
                                    onClick={() => setSelectedJob(null)}
                                    className="btn-secondary"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
