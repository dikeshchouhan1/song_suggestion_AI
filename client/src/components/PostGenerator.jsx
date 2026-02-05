import React, { useState } from 'react';

const PostGenerator = ({ song, onBack }) => {
    const [platform, setPlatform] = useState('Instagram');
    const [tone, setTone] = useState('Hype');
    const [generatedPost, setGeneratedPost] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = () => {
        setIsGenerating(true);
        // Simulate AI generation delay
        setTimeout(() => {
            const hashtags = `#${song.artist.replace(/\s/g, '')} #${song.title.replace(/\s/g, '')} #NewMusic #Trending`;
            let content = '';

            if (platform === 'Twitter') {
                content = `Just listened to ${song.title} by ${song.artist} and WOW 🤯 This beat is insane! Definitely going to be on repeat all week. 🔥 ${hashtags}`;
            } else if (platform === 'Instagram') {
                content = `🎵 Song of the day: ${song.title} - ${song.artist}\n\nFeeling the vibes on this one! Who else is obsessed with this track? 🙋‍♂️✨\n\n${hashtags}`;
            } else {
                content = `POV: You found your new favorite song 🎧\n${song.title} by ${song.artist} matches the energy perfectly! Do the dance challenge now! 💃🕺\n${hashtags}`;
            }

            setGeneratedPost(content);
            setIsGenerating(false);
        }, 1500);
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', animation: 'fadeIn 0.5s' }}>
            <button
                onClick={onBack}
                style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-md)', fontSize: '0.9rem' }}
            >
                ← Back to Trends
            </button>

            <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                <img
                    src={song.albumArt}
                    alt={song.title}
                    style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                />
                <div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-xs)' }}>Generate Post</h2>
                    <p style={{ color: 'var(--color-text-accent)' }}>{song.title} - {song.artist}</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.9rem' }}>Platform</label>
                    <select
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                        style={{
                            width: '100%',
                            padding: 'var(--space-sm)',
                            borderRadius: 'var(--radius-sm)',
                            background: 'var(--color-bg-primary)',
                            color: 'var(--color-text-primary)',
                            border: '1px solid var(--color-border)'
                        }}
                    >
                        <option>Instagram</option>
                        <option>Twitter</option>
                        <option>TikTok</option>
                    </select>
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.9rem' }}>Tone</label>
                    <select
                        value={tone}
                        onChange={(e) => setTone(e.target.value)}
                        style={{
                            width: '100%',
                            padding: 'var(--space-sm)',
                            borderRadius: 'var(--radius-sm)',
                            background: 'var(--color-bg-primary)',
                            color: 'var(--color-text-primary)',
                            border: '1px solid var(--color-border)'
                        }}
                    >
                        <option>Hype</option>
                        <option>Emotional</option>
                        <option>Professional</option>
                    </select>
                </div>
            </div>

            <button
                className="btn-primary"
                onClick={handleGenerate}
                disabled={isGenerating}
                style={{ width: '100%', marginBottom: 'var(--space-lg)', opacity: isGenerating ? 0.7 : 1 }}
            >
                {isGenerating ? 'Synthesizing...' : 'Generate Magic ✨'}
            </button>

            {generatedPost && (
                <div style={{ animation: 'slideIn 0.3s ease-out' }}>
                    <h4 style={{ marginBottom: 'var(--space-sm)', color: 'var(--color-text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Preview</h4>

                    <div className="glass-panel" style={{
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                        {/* Fake Social Header */}
                        <div style={{
                            padding: 'var(--space-md)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-sm)',
                            borderBottom: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888, #8a3ab9)' }}></div>
                            <div>
                                <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>your_awesome_brand</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>Sponsored</div>
                            </div>
                            <div style={{ marginLeft: 'auto', color: 'var(--color-text-secondary)' }}>•••</div>
                        </div>

                        {/* Image Placeholder or Actual Image */}
                        <div style={{ aspectRatio: '1/1', background: '#000', position: 'relative' }}>
                            <img
                                src={song.albumArt}
                                alt="Post visual"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }}
                            />
                            {/* Overlay tag */}
                            <div style={{
                                position: 'absolute',
                                bottom: '15px',
                                left: '15px',
                                background: 'rgba(0,0,0,0.7)',
                                backdropFilter: 'blur(5px)',
                                padding: '5px 10px',
                                borderRadius: 'var(--radius-full)',
                                fontSize: '0.8rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px'
                            }}>
                                🎵 {song.title} • {song.artist}
                            </div>
                        </div>

                        {/* Actions */}
                        <div style={{ padding: 'var(--space-md)', paddingBottom: 'var(--space-sm)' }}>
                            <div style={{ display: 'flex', gap: 'var(--space-md)', fontSize: '1.2rem', marginBottom: 'var(--space-sm)' }}>
                                <span>❤️</span> <span>💬</span> <span>🚀</span>
                                <span style={{ marginLeft: 'auto' }}>🔖</span>
                            </div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: 'var(--space-xs)' }}>1,234 likes</div>
                            <div style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
                                <span style={{ fontWeight: 'bold', marginRight: '5px' }}>your_awesome_brand</span>
                                <span style={{ whiteSpace: 'pre-line' }}>{generatedPost}</span>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: 'var(--space-md)', display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                            className="btn-primary"
                            onClick={() => navigator.clipboard.writeText(generatedPost)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px 20px',
                                fontSize: '0.9rem'
                            }}
                        >
                            <span>Copy Caption</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PostGenerator;
