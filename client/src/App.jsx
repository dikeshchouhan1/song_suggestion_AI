import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import TrendingSection from './components/TrendingSection';
import PostGenerator from './components/PostGenerator';
import ImageSongSuggester from './components/ImageSongSuggester';
import LoginModal from './components/LoginModal';

function App() {
  const [selectedSong, setSelectedSong] = useState(null);
  const [view, setView] = useState('trending'); // 'trending', 'image-match'

  const handleNavigate = (newView) => {
    setView(newView);
    setSelectedSong(null);
  };

  return (
    <div className="app-container">
      <Header onNavigate={handleNavigate} />
      <main className="container" style={{ minHeight: '80vh', paddingBottom: 'var(--space-2xl)' }}>
        {selectedSong ? (
          <PostGenerator
            song={selectedSong}
            onBack={() => setSelectedSong(null)}
          />
        ) : (
          <>
            {view === 'trending' && <TrendingSection onSelectSong={setSelectedSong} />}
            {view === 'image-match' && <ImageSongSuggester />}
          </>
        )}
      </main>
      <Footer />
      <LoginModal />
    </div>
  );
}

export default App;
