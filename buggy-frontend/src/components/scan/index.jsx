import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import './style.css'

export function Scan() {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });
    const navigate = useNavigate();

    const handleStartScan = async () => {
        if (!url) {
            setMessage({ text: 'Please enter a URL to scan.', type: 'error' });
            return;
        }

        try {
            setLoading(true);
            setMessage({ text: '', type: '' });
            const data = await api.startScan(url);
            setMessage({ 
                text: `Scan started successfully! Redirecting to reports...`, 
                type: 'success' 
            });
            setUrl(''); // clear input
            
            setTimeout(() => {
                navigate('/reports');
            }, 1000);
        } catch (error) {
            setMessage({ text: error.message || 'Failed to start scan.', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="scan">
            <div className='header-section'>Scan Here your websites, servers, networks, and APIs generate audit-ready reports...</div>
            <div className="scan-section">
                <div className="txt">Run a free scan</div>
                <input 
                    type="url" 
                    className='url-box' 
                    placeholder='https://example.com' 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    disabled={loading}
                />
                <button 
                    className='start-scan' 
                    onClick={handleStartScan}
                    disabled={loading}
                    style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                    <svg viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                    {loading ? 'Starting...' : 'Start Scan'}
                </button>
                
                {message.text && (
                    <div style={{
                        marginTop: '15px', 
                        padding: '10px 15px', 
                        borderRadius: '8px',
                        background: message.type === 'error' ? 'rgba(233, 69, 96, 0.2)' : 'rgba(67, 206, 162, 0.2)',
                        color: message.type === 'error' ? '#ff8a9c' : '#43cea2',
                        border: `1px solid ${message.type === 'error' ? '#e94560' : '#43cea2'}`
                    }}>
                        {message.text}
                    </div>
                )}

                <div className="footer-section">A light scan with the Buggy Security Scanner runs passive security tests to detect up to 10 types of web app issues: outdated server software, insecure HTTP headers, weak cookie and server settings, and more.</div>
            </div>
            <div className="end"></div>
        </div>
    )
}