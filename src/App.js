import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [shortcuts, setShortcuts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Charger les raccourcis depuis l'API ou utiliser des données par défaut
    fetchShortcuts();
  }, []);

  const fetchShortcuts = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/shortcuts');
      const data = await response.json();
      setShortcuts(data);
      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
      // Utiliser des données par défaut si l'API n'est pas disponible
      setShortcuts(getDefaultShortcuts());
      setLoading(false);
    }
  };

  const getDefaultShortcuts = () => {
    return [
      {
        id: 1,
        category: 'Général',
        icon: '⚙️',
        shortcuts: [
          { keys: 'Ctrl + C', description: 'Copier le texte ou fichier sélectionné', tip: 'Très utile pour dupliquer du texte !' },
          { keys: 'Ctrl + V', description: 'Coller le contenu copié', tip: 'À utiliser après Ctrl + C' },
          { keys: 'Ctrl + X', description: 'Couper le texte ou fichier sélectionné', tip: 'Comme copier, mais supprime l\'original' },
          { keys: 'Ctrl + Z', description: 'Annuler la dernière action', tip: 'En cas d\'erreur, utilisez ceci !' },
          { keys: 'Ctrl + A', description: 'Tout sélectionner', tip: 'Sélectionne tout le texte d\'un coup' },
          { keys: 'Ctrl + S', description: 'Enregistrer le document', tip: 'Sauvegardez souvent votre travail !' },
        ]
      },
      {
        id: 2,
        category: 'Navigation Windows',
        icon: '🪟',
        shortcuts: [
          { keys: 'Win', description: 'Ouvrir le Menu Démarrer', tip: 'La touche avec le logo Windows' },
          { keys: 'Win + E', description: 'Ouvrir l\'Explorateur de fichiers', tip: 'Accès rapide à vos documents' },
          { keys: 'Win + D', description: 'Afficher/masquer le Bureau', tip: 'Pratique pour voir vos icônes' },
          { keys: 'Win + L', description: 'Verrouiller l\'ordinateur', tip: 'Sécurisez votre PC quand vous partez' },
        ]
      },
      {
        id: 3,
        category: 'Navigateur Web',
        icon: '🌐',
        shortcuts: [
          { keys: 'Ctrl + T', description: 'Ouvrir un nouvel onglet', tip: 'Pour naviguer sur plusieurs sites' },
          { keys: 'Ctrl + W', description: 'Fermer l\'onglet actuel', tip: 'Attention à ne pas fermer le mauvais !' },
          { keys: 'F5', description: 'Actualiser la page', tip: 'Recharge la page web' },
        ]
      }
    ];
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

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner">⏳</div>
        <h2>Chargement...</h2>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="header">
        <h1 className="title">📚 Guide des Raccourcis Windows</h1>
        <p className="subtitle">Apprenez facilement les raccourcis clavier pour gagner du temps !</p>
      </header>

      <div className="search-container">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Rechercher un raccourci (ex: copier, ctrl+c)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="categories-container">
        <button
          className={`category-btn ${!selectedCategory ? 'active' : ''}`}
          onClick={() => setSelectedCategory(null)}
        >
          <span className="category-icon">📋</span>
          <span className="category-text">Tout voir</span>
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
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <footer className="footer">
        <p>✨ Astuce : Pratiquez ces raccourcis régulièrement pour les mémoriser !</p>
        <p>💻 Compatible avec Windows 10 et Windows 11</p>
      </footer>
    </div>
  );
}

export default App;
