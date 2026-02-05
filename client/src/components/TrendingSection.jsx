import React, { useEffect, useState } from 'react';
import { fetchTrendingSongs } from '../services/musicData';

const TrendingSection = ({ onSelectSong }) => {
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchTrendingSongs();
                setSongs(data);
            } catch (error) {
                console.error("Failed to load trending songs", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) {
        return <div style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>Loading trends...</div>;
    }

    return (
        <section>
            <div style={{ marginBottom: 'var(--space-2xl)' }}>
                <div className="hero-panel" style={{
                    padding: 'var(--space-2xl)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-xl)',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div style={{ zIndex: 1, flex: 1 }}>
                        <span style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            padding: '4px 12px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            marginBottom: 'var(--space-md)',
                            display: 'inline-block',
                            backdropFilter: 'blur(4px)'
                        }}>
                            Project Overview
                        </span>
                        <h1 className="gradient-text" style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: 'var(--space-md)', fontWeight: 800, display: 'block' }}>
                            SongPulse AI
                        </h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-lg)', maxWidth: '600px' }}>
                            An intelligent music discovery platform that leverages AI to suggest trending songs and match tracks to your visual mood. Perfect for content creators looking for the next viral hit.
                        </p>
                        <button className="btn-primary" style={{ padding: '14px 36px', fontSize: '1.1rem' }}>
                            Start Exploring 🚀
                        </button>
                    </div>
                    <div style={{ zIndex: 1 }} className="floating">
                        <img
                            src="https://placehold.co/500x500/1e1e1e/7C3AED?text=SongPulse+AI"
                            alt="SongPulse AI"
                            style={{
                                width: '300px',
                                height: '300px',
                                borderRadius: 'var(--radius-lg)',
                                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
                                transform: 'rotate(6deg) scale(1.05)'
                            }}
                        />
                    </div>
                </div>
            </div>

            <div style={{ marginBottom: 'var(--space-lg)' }}>
                <h2 className="gradient-text" style={{ fontSize: '2rem', marginBottom: 'var(--space-xs)' }}>Trending Now</h2>
                <p className="floating" style={{ color: 'var(--color-text-secondary)', display: 'inline-block' }}>Based on global streams and viral growth.</p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: 'var(--space-lg)'
            }}>
                {songs.map((song, index) => (
                    <div
                        key={song.id}
                        className="card shine-effect"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div style={{
                            aspectRatio: '1/1',
                            backgroundColor: '#333',
                            borderRadius: 'var(--radius-md)',
                            marginBottom: 'var(--space-md)',
                            overflow: 'hidden'
                        }}>
                            <img
                                src={song.albumArt}
                                alt={song.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                onError={(e) => { e.target.src = 'https://placehold.co/400x400/2a2a2a/FFF?text=Music'; }}
                            />
                        </div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: 'var(--space-xs)' }}>{song.title}</h3>
                        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-md)' }}>{song.artist}</p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: 'var(--space-lg)', color: 'var(--color-text-secondary)' }}>
                            <span>▶ {song.stats.streams}</span>
                            <span style={{ color: 'var(--color-success)' }}>{song.stats.growth}</span>
                        </div>

                        <button
                            className="btn-primary"
                            style={{ width: '100%' }}
                            onClick={() => onSelectSong(song)}
                        >
                            Create Post ✨
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrendingSection;
