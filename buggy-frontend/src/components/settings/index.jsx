import { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { CyberLoader } from '../loader/CyberLoader';
import './style.css';

export function Settings() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await api.getUserProfile();
                setUser(data);
            } catch (err) {
                setError(err.message || 'Failed to load profile data');
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <CyberLoader text="LOADING PROFILE..." />;

    if (error) {
        return (
            <div className="settings-container">
                <div className="settings-error">{error}</div>
            </div>
        );
    }

    return (
        <div className="settings-container">
            <div className="settings-header">
                <h2>Account Settings</h2>
                <p>Manage your profile and account preferences</p>
            </div>
            
            <div className="settings-card">
                <div className="profile-section">
                    <div className="avatar">
                        {user?.username?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div className="profile-info">
                        <h3>{user?.username || 'Unknown User'}</h3>
                        <span className="badge">Security Analyst</span>
                    </div>
                </div>

                <div className="details-grid">
                    <div className="detail-item">
                        <label>Username</label>
                        <div className="value">{user?.username}</div>
                    </div>
                    
                    <div className="detail-item">
                        <label>Email Address</label>
                        <div className="value">{user?.email}</div>
                    </div>

                    <div className="detail-item">
                        <label>Account Created</label>
                        <div className="value">
                            {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            }) : 'N/A'}
                        </div>
                    </div>

                    <div className="detail-item">
                        <label>Account ID</label>
                        <div className="value id-value">{user?._id}</div>
                    </div>
                </div>
            </div>
            
            <div className="settings-footer">
                <p>Need help? Contact buggy-support@example.com</p>
            </div>
        </div>
    );
}
