import { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { CyberLoader } from '../loader/CyberLoader';
import html2pdf from 'html2pdf.js';
import './style.css';

export function Reports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedReportId, setSelectedReportId] = useState(null);
    const [reportDetails, setReportDetails] = useState(null);
    const [loadingDetails, setLoadingDetails] = useState(false);
    const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            setLoading(true);
            const data = await api.getReports();
            setReports(data);
        } catch (err) {
            setError(err.message || 'Failed to fetch reports');
        } finally {
            setLoading(false);
        }
    };

    const handleSelectReport = async (id) => {
        setSelectedReportId(id);
        setReportDetails(null);
        try {
            setLoadingDetails(true);
            const data = await api.getReportById(id);
            setReportDetails(data);
        } catch (err) {
            alert('Failed to load report details');
        } finally {
            setLoadingDetails(false);
        }
    };

    const handleDownloadPdf = async () => {
        if (!reportDetails?.reportHtml) return;
        setIsDownloadingPdf(true);
        try {
            const opt = {
                margin:       0, // The HTML already has padding: 20mm built-in
                filename:     `Security_Report_${reportDetails._id}.pdf`,
                image:        { type: 'jpeg', quality: 1 },
                html2canvas:  { scale: 2, useCORS: true, windowWidth: 1024 }, // Maintain high quality
                jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
                pagebreak:    { mode: 'css' } // Rely completely on the report's built-in CSS break-after rules
            };
            
            // Pass the original raw HTML string to preserve the <head>, <style>, and <body> tags
            await html2pdf().set(opt).from(reportDetails.reportHtml).save();
        } catch (error) {
            console.error('Failed to generate PDF', error);
            alert('Failed to generate PDF');
        } finally {
            setIsDownloadingPdf(false);
        }
    };

    const handleDeleteReport = async (e, id) => {
        e.stopPropagation();
        if (!window.confirm('Are you sure you want to delete this report? This action cannot be undone.')) {
            return;
        }
        
        try {
            await api.deleteReport(id);
            setReports(prev => prev.filter(report => report._id !== id));
            if (selectedReportId === id) {
                closeDetails();
            }
        } catch (err) {
            alert(err.message || 'Failed to delete report');
        }
    };

    const closeDetails = () => {
        setSelectedReportId(null);
        setReportDetails(null);
    };

    return (
        <div className="reports-container">
            {!selectedReportId ? (
                <div className="reports-list-view">
                    <div className="reports-header">
                        <h2>Your Security Reports</h2>
                        <button onClick={fetchReports} className="refresh-btn">Refresh</button>
                    </div>
                    
                    {loading ? (
                        <div className="loading">Loading reports...</div>
                    ) : error ? (
                        <div className="error">{error}</div>
                    ) : reports.length === 0 ? (
                        <div className="empty-state">
                            <p>No reports found. Start a scan to generate one.</p>
                        </div>
                    ) : (
                        <div className="reports-grid">
                            {reports.map(report => (
                                <div key={report._id} className="report-card" onClick={() => handleSelectReport(report._id)}>
                                    <div className="report-url">{report.url}</div>
                                    <div className="report-meta">
                                        <span className={`status-badge ${report.status}`}>
                                            {report.status}
                                        </span>
                                        <span className="date">
                                            {new Date(report.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <button 
                                        className="delete-report-btn" 
                                        onClick={(e) => handleDeleteReport(e, report._id)}
                                        title="Delete Report"
                                    >
                                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="report-detail-view">
                    <div className="detail-header">
                        <button onClick={closeDetails} className="back-btn">
                            &larr; Back to Reports
                        </button>
                        {reportDetails?.reportHtml && (
                            <button 
                                onClick={handleDownloadPdf} 
                                className="download-pdf-btn"
                                disabled={isDownloadingPdf}
                            >
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ verticalAlign: 'middle', marginRight: '5px' }}>
                                    <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
                                </svg>
                                {isDownloadingPdf ? 'Generating...' : 'Download PDF'}
                            </button>
                        )}
                        <div className="detail-meta">
                            <h3>{reportDetails?.url || 'Loading...'}</h3>
                            {reportDetails && (
                                <span className={`status-badge ${reportDetails.status}`}>
                                    {reportDetails.status}
                                </span>
                            )}
                            {reportDetails && (
                                <button 
                                    className="delete-report-btn-detail" 
                                    onClick={(e) => handleDeleteReport(e, reportDetails._id)}
                                    title="Delete Report"
                                    style={{ marginLeft: '10px', background: 'none', border: 'none', color: '#ff4d4f', cursor: 'pointer' }}
                                >
                                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                                    </svg>
                                </button>
                            )}
                        </div>
                    </div>
                    
                    <div className="detail-content">
                        {loadingDetails || reportDetails?.status === 'pending' ? (
                            <CyberLoader text={reportDetails?.status === 'pending' ? "SCANNING TARGET IN PROGRESS..." : "FETCHING REPORT DATA..."} />
                        ) : reportDetails?.reportHtml ? (
                            <iframe 
                                title="Security Report"
                                srcDoc={reportDetails.reportHtml}
                                className="report-iframe"
                                sandbox="allow-scripts allow-same-origin"
                            />
                        ) : (
                            <div className="empty-state">
                                No HTML report available for this scan.
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
