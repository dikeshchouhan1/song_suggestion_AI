import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            marginTop: 'auto',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            background: 'rgba(10, 10, 10, 0.8)',
            backdropFilter: 'blur(10px)'
        }}>
            <div className="container" style={{ padding: 'var(--space-2xl) var(--space-md)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-xl)', marginBottom: 'var(--space-xl)' }}>
                    <div>
                        <h3 className="gradient-text" style={{ fontSize: '1.2rem', marginBottom: 'var(--space-md)' }}>SongPulse AI</h3>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                            Amplifying music discovery with the power of Artificial Intelligence.
                        </p>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: 'var(--space-md)' }}>Product</h4>
                        <ul style={{ listStyle: 'none', color: 'var(--color-text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                            <li>Trending</li>
                            <li>Visual Match</li>
                            <li>Pricing</li>
                        </ul>
                    </div>
                </div>
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    paddingTop: 'var(--space-md)',
                    textAlign: 'center',
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.8rem'
                }}>
                    <p>&copy; {new Date().getFullYear()} SongPulse AI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
