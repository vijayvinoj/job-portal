import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function MyApplications() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    const fetchApplications = async () => {
        try {
            const res = await API.get('/applications');
            setApplications(res.data.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch applications');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await API.put(`/applications/${id}`, { status: newStatus });
            fetchApplications();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update status');
        }
    };

    if (loading) return <div className="loading-state">Loading applications...</div>;

    return (
        <div className="container">
            <div className="page-header">
                <h2>{user?.role === 'candidate' ? 'My Job Applications' : 'Applicant Submissions'}</h2>
                <p>Track and manage application statuses in real-time.</p>
            </div>

            {error && <div className="alert error">{error}</div>}

            {applications.length === 0 ? (
                <div className="empty-state">No applications found.</div>
            ) : (
                <div className="applications-list">
                    {applications.map((app) => (
                        <div key={app._id} className="application-card">
                            <div className="app-main-info">
                                <h3>{app.job?.title || 'Job Position'}</h3>
                                <p className="company-name">🏢 {app.job?.company || 'Company'}</p>
                                {user?.role !== 'candidate' && (
                                    <p className="candidate-info">
                                        👤 <strong>Candidate:</strong> {app.candidate?.name} ({app.candidate?.email})
                                    </p>
                                )}
                                <p className="resume-link">
                                    📄 <strong>Resume:</strong> <a href={app.resume} target="_blank" rel="noopener noreferrer">{app.resume}</a>
                                </p>
                                {app.coverLetter && (
                                    <p className="cover-letter">
                                        💬 <strong>Cover Letter:</strong> {app.coverLetter}
                                    </p>
                                )}
                            </div>
                            <div className="app-status-section">
                                <span className={`status-badge ${app.status}`}>
                                    {app.status.toUpperCase()}
                                </span>
                                {(user?.role === 'recruiter' || user?.role === 'admin') && (
                                    <div className="status-actions">
                                        <select
                                            value={app.status}
                                            onChange={(e) => handleStatusUpdate(app._id, e.target.value)}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="reviewed">Reviewed</option>
                                            <option value="accepted">Accepted</option>
                                            <option value="rejected">Rejected</option>
                                        </select>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
