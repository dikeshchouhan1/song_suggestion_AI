import React, { useState } from 'react';
import { analyzeImage, getSongsForMood } from '../services/visionService';

const ImageSongSuggester = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [suggestedSongs, setSuggestedSongs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setAnalysis(null);
            setSuggestedSongs([]);
        }
    };

    const handleAnalyze = async () => {
        if (!selectedImage) return;

        setLoading(true);
        try {
            const result = await analyzeImage(selectedImage);
            setAnalysis(result);
            const songs = getSongsForMood(result.mood);
            setSuggestedSongs(songs);
        } catch (error) {
            console.error("Analysis failed", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
                <h2 className="gradient-text" style={{ fontSize: '2.5rem' }}>Visual Vibe Matcher 📸</h2>
                <p style={{ color: 'var(--color-text-secondary)' }}>Upload a photo. We'll find the perfect soundtrack.</p>
            </div>

            <div className="card" style={{ marginBottom: 'var(--space-2xl)' }}>
                <div
                    style={{
                        border: '2px dashed var(--color-border)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--space-xl)',
                        textAlign: 'center',
                        cursor: 'pointer',
                        background: 'var(--color-bg-secondary)',
                        marginBottom: 'var(--space-lg)'
                    }}
                    onClick={() => document.getElementById('file-upload').click()}
                >
                    {previewUrl ? (
                        <img
                            src={previewUrl}
                            alt="Preview"
                            style={{ maxHeight: '300px', maxWidth: '100%', borderRadius: 'var(--radius-md)' }}
                        />
                    ) : (
                        <div>
                            <span className="floating" style={{ fontSize: '3rem', display: 'block', marginBottom: 'var(--space-sm)' }}>📁</span>
                            <p>Click to upload or drag & drop an image</p>
                        </div>
                    )}
                    <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        style={{ display: 'none' }}
                    />
                </div>

                {selectedImage && !loading && !analysis && (
                    <button
                        className="btn-primary"
                        style={{ width: '100%' }}
                        onClick={handleAnalyze}
                    >
                        Analyze Image 🔍
                    </button>
                )}

                {loading && (
                    <div style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
                        <p>🤖 AI is scanning emotions, objects, and scenery...</p>
                    </div>
                )}
            </div>

            {analysis && (
                <div style={{ animation: 'fadeIn 0.5s' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: 'var(--space-md)',
                        marginBottom: 'var(--space-xl)'
                    }}>
                        <div className="card" style={{ background: 'rgba(124, 58, 237, 0.1)', borderColor: 'var(--color-accent-primary)' }}>
                            <h4 style={{ color: 'var(--color-accent-primary)' }}>Mood Detected</h4>
                            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{analysis.mood}</p>
                        </div>
                        <div className="card">
                            <h4>Scene Identifiers</h4>
                            <p>{analysis.scene}</p>
                        </div>
                        <div className="card">
                            <h4>Objects Found</h4>
                            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginTop: '5px' }}>
                                {analysis.objects.map((obj, i) => (
                                    <span key={i} style={{
                                        background: 'var(--color-bg-secondary)',
                                        padding: '2px 8px',
                                        borderRadius: 'var(--radius-full)',
                                        fontSize: '0.8rem'
                                    }}>
                                        {obj}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <h3 style={{ marginBottom: 'var(--space-md)' }}>Recommended Songs 🎵 ({suggestedSongs.length})</h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
                        gap: 'var(--space-md)'
                    }}>
                        {suggestedSongs.map(song => (
                            <div key={song.id} className="card shine-effect" style={{ display: 'flex', alignItems: 'flex-start', padding: 'var(--space-md)' }}>
                                <img src={song.cover} alt={song.title} style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-sm)', marginRight: 'var(--space-md)' }} />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{song.title}</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-sm)' }}>{song.artist}</p>

                                    {song.reason && (
                                        <div style={{
                                            background: 'rgba(124, 58, 237, 0.1)',
                                            padding: '8px 12px',
                                            borderRadius: 'var(--radius-md)',
                                            fontSize: '0.9rem',
                                            borderLeft: '2px solid var(--color-accent-primary)'
                                        }}>
                                            <span style={{ fontWeight: 'bold', color: 'var(--color-accent-primary)' }}>AI Match: </span>
                                            {song.reason}
                                        </div>
                                    )}
                                </div>
                                <button
                                    className="btn-primary"
                                    style={{
                                        fontSize: '0.8rem',
                                        padding: '5px 15px',
                                        marginLeft: 'var(--space-md)',
                                        alignSelf: 'center'
                                    }}
                                >
                                    Play
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImageSongSuggester;
