import React, { useState, useEffect } from 'react';
import './App.css';
import { translations } from './translations';
import { shortcutsData } from './shortcutsData';

function App() {
  const [shortcuts, setShortcuts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'fr';
  });
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [viewMode, setViewMode] = useState('list'); // 'list', 'favorites', 'training'
  const [trainingIndex, setTrainingIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [shortcutOfDay, setShortcutOfDay] = useState(null);

  const t = translations[language];

  useEffect(() => {
    fetchShortcuts();
    calculateShortcutOfDay();
  }, [language]);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    document.body.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const calculateShortcutOfDay = () => {
    const allShortcuts = [];
    shortcutsData[language].forEach(cat => {
      cat.shortcuts.forEach(s => {
        allShortcuts.push({ ...s, category: cat.category, icon: cat.icon });
      });
    });
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const index = dayOfYear % allShortcuts.length;
    setShortcutOfDay(allShortcuts[index]);
  };

  const fetchShortcuts = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/shortcuts');
      const data = await response.json();
      setShortcuts(data);
      setLoading(false);
    } catch (error) {
      setShortcuts(shortcutsData[language]);
      setLoading(false);
    }
  };

  const toggleFavorite = (keys) => {
    setFavorites(prev => 
      prev.includes(keys) 
        ? prev.filter(k => k !== keys)
        : [...prev, keys]
    );
  };

  const isFavorite = (keys) => favorites.includes(keys);

  const handlePrint = () => {
    window.print();
  };

  const filteredShortcuts = shortcuts.filter(category => {
    if (selectedCategory && category.id !== selectedCategory) return false;
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      return category.shortcuts.some(s => 
        s.keys.toLowerCase().includes(search) ||
        s.description.toLowerCase().includes(search)
      );
    }
    return true;
  });

  const getFavoriteShortcuts = () => {
    const favs = [];
    shortcuts.forEach(cat => {
      const favShortcuts = cat.shortcuts.filter(s => isFavorite(s.keys));
      if (favShortcuts.length > 0) {
        favs.push({ ...cat, shortcuts: favShortcuts });
      }
    });
    return favs;
  };

  const getAllShortcutsFlat = () => {
    const all = [];
    shortcuts.forEach(cat => {
      cat.shortcuts.forEach(s => {
        all.push({ ...s, category: cat.category, icon: cat.icon });
      });
    });
    return all;
  };

  const trainingShortcuts = getAllShortcutsFlat();
  const currentTrainingCard = trainingShortcuts[trainingIndex];

  const nextCard = () => {
    setShowAnswer(false);
    setTrainingIndex((trainingIndex + 1) % trainingShortcuts.length);
  };

  if (loading) {
    return (
      <div className={`loading ${darkMode ? 'dark-mode' : ''}`}>
        <div className="spinner">⏳</div>
        <h2>{t.loading}</h2>
      </div>
    );
  }

  return (
    <div className={`App ${darkMode ? 'dark-mode' : ''}`}>
      {/* Top Controls */}
      <div className="top-controls no-print">
        <button className="control-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀️' : '🌙'}
          <span className="btn-text">{darkMode ? t.lightMode : t.darkMode}</span>
        </button>
        <button className="control-btn" onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}>
          🌐 <span className="btn-text">{language === 'fr' ? 'EN' : 'FR'}</span>
        </button>
        <button className="control-btn" onClick={handlePrint}>
          🖨️ <span className="btn-text">{t.print}</span>
        </button>
      </div>

      <header className="header">
        <h1 className="title">{t.title}</h1>
        <p className="subtitle">{t.subtitle}</p>
      </header>

      {/* Shortcut of the Day */}
      {shortcutOfDay && viewMode === 'list' && (
        <div className="shortcut-of-day no-print">
          <h3>{t.shortcutOfDay}</h3>
          <div className="sotd-card">
            <div className="sotd-icon">{shortcutOfDay.icon}</div>
            <div className="sotd-content">
              <kbd className="key">{shortcutOfDay.keys}</kbd>
              <p className="sotd-desc">{shortcutOfDay.description}</p>
              <p className="sotd-tip">💡 {shortcutOfDay.tip}</p>
            </div>
          </div>
        </div>
      )}

      {/* View Mode Selector */}
      <div className="view-selector no-print">
        <button 
          className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
          onClick={() => setViewMode('list')}
        >
          📋 {t.allCategories}
        </button>
        <button 
          className={`view-btn ${viewMode === 'favorites' ? 'active' : ''}`}
          onClick={() => setViewMode('favorites')}
        >
          ⭐ {t.favorites} ({favorites.length})
        </button>
        <button 
          className={`view-btn ${viewMode === 'training' ? 'active' : ''}`}
          onClick={() => { setViewMode('training'); setShowAnswer(false); }}
        >
          🏋️ {t.training}
        </button>
      </div>

      {/* Training Mode */}
      {viewMode === 'training' && (
        <div className="training-container">
          <h2 className="training-title">{t.trainingMode}</h2>
          <p className="training-desc">{t.trainingDesc}</p>
          <div className="training-card">
            <div className="training-question">
              <div className="training-icon">{currentTrainingCard.icon}</div>
              <h3>{t.showAnswer}?</h3>
              <kbd className="key large">{currentTrainingCard.keys}</kbd>
            </div>
            {showAnswer && (
              <div className="training-answer">
                <p className="answer-desc">{currentTrainingCard.description}</p>
                <p className="answer-tip">💡 {currentTrainingCard.tip}</p>
              </div>
            )}
            <div className="training-controls">
              {!showAnswer ? (
                <button className="training-btn primary" onClick={() => setShowAnswer(true)}>
                  👁️ {t.showAnswer}
                </button>
              ) : (
                <button className="training-btn success" onClick={nextCard}>
                  ➡️ {t.nextCard}
                </button>
              )}
            </div>
            <div className="training-progress">
              {trainingIndex + 1} / {trainingShortcuts.length}
            </div>
          </div>
          <button className="back-btn" onClick={() => setViewMode('list')}>
            ⬅️ {t.backToList}
          </button>
        </div>
      )}

      {/* Favorites View */}
      {viewMode === 'favorites' && (
        <div className="favorites-container">
          {favorites.length === 0 ? (
            <div className="no-favorites">
              <p>⭐ {t.noFavorites}</p>
            </div>
          ) : (
            <div className="shortcuts-container">
              {getFavoriteShortcuts().map(category => (
                <div key={category.id} className="category-section">
                  <h2 className="category-title">
                    <span className="category-emoji">{category.icon}</span>
                    {category.category}
                  </h2>
                  <div className="shortcuts-grid">
                    {category.shortcuts.map((shortcut, index) => (
                      <div key={index} className="shortcut-card">
                        <button 
                          className={`favorite-btn ${isFavorite(shortcut.keys) ? 'active' : ''}`}
                          onClick={() => toggleFavorite(shortcut.keys)}
                          title={isFavorite(shortcut.keys) ? t.removeFromFavorites : t.addToFavorites}
                        >
                          {isFavorite(shortcut.keys) ? '⭐' : '☆'}
                        </button>
                        <div className="shortcut-keys">
                          <kbd className="key">{shortcut.keys}</kbd>
                        </div>
                        <div className="shortcut-description">
                          {shortcut.description}
                        </div>
                        {shortcut.tip && (
                          <div className="shortcut-tip">
                            <span className="tip-icon">💡</span>
                            <span className="tip-text">{shortcut.tip}</span>
                          </div>
                        )}
                        {shortcut.gif && (
                          <div className="shortcut-gif">
                            <img src={shortcut.gif} alt={shortcut.keys} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* List View (Search + Categories) */}
      {viewMode === 'list' && (
        <>
          <div className="search-container no-print">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="categories-container no-print">
            <button
              className={`category-btn ${!selectedCategory ? 'active' : ''}`}
              onClick={() => setSelectedCategory(null)}
            >
              <span className="category-icon">📋</span>
              <span className="category-text">{t.allCategories}</span>
            </button>
            {shortcuts.map(category => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-text">{category.category}</span>
              </button>
            ))}
          </div>

          <div className="shortcuts-container">
            {filteredShortcuts.map(category => (
              <div key={category.id} className="category-section">
                <h2 className="category-title">
                  <span className="category-emoji">{category.icon}</span>
                  {category.category}
                </h2>
                <div className="shortcuts-grid">
                  {category.shortcuts.map((shortcut, index) => (
                    <div key={index} className="shortcut-card">
                      <button 
                        className={`favorite-btn no-print ${isFavorite(shortcut.keys) ? 'active' : ''}`}
                        onClick={() => toggleFavorite(shortcut.keys)}
                        title={isFavorite(shortcut.keys) ? t.removeFromFavorites : t.addToFavorites}
                      >
                        {isFavorite(shortcut.keys) ? '⭐' : '☆'}
                      </button>
                      <div className="shortcut-keys">
                        <kbd className="key">{shortcut.keys}</kbd>
                      </div>
                      <div className="shortcut-description">
                        {shortcut.description}
                      </div>
                      {shortcut.tip && (
                        <div className="shortcut-tip">
                          <span className="tip-icon">💡</span>
                          <span className="tip-text">{shortcut.tip}</span>
                        </div>
                      )}
                      {shortcut.gif && (
                        <div className="shortcut-gif no-print">
                          <img src={shortcut.gif} alt={shortcut.keys} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <footer className="footer">
        <p>{t.footerTip}</p>
        <p>{t.footerCompat}</p>
      </footer>
    </div>
  );
}

export default App;
