import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const LoginModal = () => {
    const { isLoginOpen, closeLogin, login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    if (!isLoginOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate login delay
        setTimeout(() => {
            login({ email });
            setIsLoading(false);
        }, 1500);
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            animation: 'fadeIn 0.3s ease-out'
        }} onClick={closeLogin}>
            <div
                className="glass-panel"
                style={{
                    padding: 'var(--space-2xl)',
                    borderRadius: 'var(--radius-lg)',
                    width: '90%',
                    maxWidth: '400px',
                    position: 'relative',
                    animation: 'slideIn 0.3s ease-out'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={closeLogin}
                    style={{ position: 'absolute', top: '15px', right: '15px', color: 'var(--color-text-secondary)', fontSize: '1.2rem' }}
                >
                    ✕
                </button>

                <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
                    <h2 className="gradient-text" style={{ fontSize: '2rem', marginBottom: 'var(--space-sm)' }}>Welcome Back</h2>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Log in to save your favorite vibes.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 'var(--space-lg)' }}>
                        <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: 'var(--radius-sm)',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: 'white',
                                outline: 'none'
                            }}
                            placeholder="music@lover.com"
                        />
                    </div>

                    <div style={{ marginBottom: 'var(--space-xl)' }}>
                        <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: 'var(--radius-sm)',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: 'white',
                                outline: 'none'
                            }}
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        style={{ width: '100%' }}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Authenticating...' : 'Log In'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginModal;
