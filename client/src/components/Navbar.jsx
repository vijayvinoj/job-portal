import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <Link to="/">🚀 JobPortal</Link>
            </div>
            <div className="nav-links">
                <Link to="/">Browse Jobs</Link>
                {user ? (
                    <>
                        {(user.role === 'recruiter' || user.role === 'admin') && (
                            <Link to="/post-job" className="nav-btn-highlight">Post Job</Link>
                        )}
                        <Link to="/applications">
                            {user.role === 'candidate' ? 'My Applications' : 'Manage Applicants'}
                        </Link>
                        <div className="user-info">
                            <span className="user-name">{user.name}</span>
                            <span className={`role-badge ${user.role}`}>{user.role}</span>
                        </div>
                        <button onClick={handleLogout} className="btn-logout">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn-login">Login</Link>
                        <Link to="/register" className="btn-register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}
