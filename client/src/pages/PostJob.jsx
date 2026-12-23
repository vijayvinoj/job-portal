import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function PostJob() {
    const [title, setTitle] = useState('');
    const [company, setCompany] = useState('');
    const [description, setDescription] = useState('');
    const [skillsInput, setSkillsInput] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        const skills = skillsInput ? skillsInput.split(',').map(s => s.trim()).filter(Boolean) : [];

        try {
            await API.post('/job', { title, company, description, skills });
            setSuccess('Job posted successfully! Redirecting...');
            setTimeout(() => navigate('/'), 1500);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to post job');
        }
    };

    return (
        <div className="form-page-container">
            <div className="form-page-card">
                <h2>Post a New Job</h2>
                <p className="auth-subtitle">Find top tier talent for your organization</p>
                {error && <div className="alert error">{error}</div>}
                {success && <div className="alert success">{success}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Job Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            placeholder="e.g. Senior Full Stack Engineer"
                        />
                    </div>
                    <div className="form-group">
                        <label>Company Name</label>
                        <input
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            required
                            placeholder="e.g. Acme Corp"
                        />
                    </div>
                    <div className="form-group">
                        <label>Job Description</label>
                        <textarea
                            rows="6"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            placeholder="Describe responsibilities, requirements, and benefits..."
                        ></textarea>
                    </div>
                    <div className="form-group">
                        <label>Required Skills (comma separated)</label>
                        <input
                            type="text"
                            value={skillsInput}
                            onChange={(e) => setSkillsInput(e.target.value)}
                            placeholder="React, Node.js, MongoDB, TypeScript"
                        />
                    </div>
                    <button type="submit" className="btn-primary">Post Job</button>
                </form>
            </div>
        </div>
    );
}
