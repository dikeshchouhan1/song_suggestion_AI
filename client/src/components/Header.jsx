import React from 'react';
import { useAuth } from '../context/AuthContext';

const Header = ({ onNavigate }) => {
    const { user, openLogin, logout } = useAuth();

    return (
        <header className="glass-panel" style={{
            padding: 'var(--space-md) 0',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            marginBottom: 'var(--space-xl)',
            borderBottom: '1px solid rgba(255,255,255,0.05)'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1
                    className="gradient-text floating"
                    style={{ fontSize: '1.5rem', cursor: 'pointer' }}
                    onClick={() => onNavigate('trending')}
                >
                    SongPulse AI
                </h1>
                <nav style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
                    <button
                        onClick={() => onNavigate('trending')}
                        style={{ color: 'var(--color-text-primary)' }}
                    >
                        Trending
                    </button>
                    <button
                        onClick={() => onNavigate('image-match')}
                        style={{ color: 'var(--color-text-accent)' }}
                    >
                        Visual Match 📸
                    </button>

                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                            <img
                                src={user.avatar}
                                alt={user.name}
                                style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid var(--color-accent-primary)' }}
                            />
                            <button
                                onClick={logout}
                                style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={openLogin}
                            className="btn-primary"
                            style={{ padding: '8px 20px', fontSize: '0.9rem' }}
                        >
                            Login
                        </button>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
