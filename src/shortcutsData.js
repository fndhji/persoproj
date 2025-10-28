export const shortcutsData = {
  fr: [
    {
      id: 1,
      category: 'Général',
      icon: '⚙️',
      shortcuts: [
        { keys: 'Ctrl + C', description: 'Copier le texte ou fichier sélectionné', tip: 'Très utile pour dupliquer du texte !', gif: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXowMTIzNDU2Nzg5MGFiY2QmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/3o7btPCcdNniyf0ArS/giphy.gif' },
        { keys: 'Ctrl + V', description: 'Coller le contenu copié', tip: 'À utiliser après Ctrl + C' },
        { keys: 'Ctrl + X', description: 'Couper le texte ou fichier sélectionné', tip: 'Comme copier, mais supprime l\'original' },
        { keys: 'Ctrl + Z', description: 'Annuler la dernière action', tip: 'En cas d\'erreur, utilisez ceci !' },
        { keys: 'Ctrl + Y', description: 'Rétablir l\'action annulée', tip: 'L\'opposé de Ctrl + Z' },
        { keys: 'Ctrl + A', description: 'Tout sélectionner', tip: 'Sélectionne tout le texte d\'un coup' },
        { keys: 'Ctrl + S', description: 'Enregistrer le document', tip: 'Sauvegardez souvent votre travail !' },
        { keys: 'Ctrl + P', description: 'Imprimer le document', tip: 'Ouvre la fenêtre d\'impression' },
        { keys: 'Alt + F4', description: 'Fermer la fenêtre active', tip: 'Attention : ferme l\'application !' },
        { keys: 'F2', description: 'Renommer le fichier sélectionné', tip: 'Très rapide pour renommer' },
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
        { keys: 'Win + I', description: 'Ouvrir les Paramètres', tip: 'Configuration de Windows' },
        { keys: 'Win + Tab', description: 'Ouvrir la Vue des tâches', tip: 'Voir toutes les fenêtres ouvertes' },
        { keys: 'Alt + Tab', description: 'Basculer entre les applications', tip: 'Changez rapidement de fenêtre' },
        { keys: 'Win + Flèche', description: 'Ancrer la fenêtre (gauche/droite/haut/bas)', tip: 'Organisez vos fenêtres facilement' },
        { keys: 'Win + M', description: 'Réduire toutes les fenêtres', tip: 'Pour voir le bureau rapidement' },
        { keys: 'Win + X', description: 'Menu rapide Windows', tip: 'Accès aux outils système' },
      ]
    },
    {
      id: 3,
      category: 'Navigateur Web',
      icon: '🌐',
      shortcuts: [
        { keys: 'Ctrl + T', description: 'Ouvrir un nouvel onglet', tip: 'Pour naviguer sur plusieurs sites' },
        { keys: 'Ctrl + W', description: 'Fermer l\'onglet actuel', tip: 'Attention à ne pas fermer le mauvais !' },
        { keys: 'Ctrl + Tab', description: 'Passer à l\'onglet suivant', tip: 'Naviguez entre vos onglets' },
        { keys: 'Ctrl + Shift + T', description: 'Rouvrir l\'onglet fermé', tip: 'Si vous avez fermé par erreur' },
        { keys: 'Ctrl + L', description: 'Sélectionner la barre d\'adresse', tip: 'Pour taper une nouvelle adresse' },
        { keys: 'Ctrl + D', description: 'Ajouter aux favoris', tip: 'Marquez vos sites préférés' },
        { keys: 'F5', description: 'Actualiser la page', tip: 'Recharge la page web' },
        { keys: 'Ctrl + F', description: 'Rechercher dans la page', tip: 'Trouvez un mot sur la page' },
        { keys: 'Ctrl + +', description: 'Zoomer (agrandir)', tip: 'Pour mieux voir le texte' },
        { keys: 'Ctrl + -', description: 'Dézoomer (réduire)', tip: 'Pour voir plus de contenu' },
      ]
    },
    {
      id: 4,
      category: 'Texte & Édition',
      icon: '📝',
      shortcuts: [
        { keys: 'Ctrl + B', description: 'Mettre en gras', tip: 'Rend le texte plus épais' },
        { keys: 'Ctrl + I', description: 'Mettre en italique', tip: 'Incline le texte' },
        { keys: 'Ctrl + U', description: 'Souligner le texte', tip: 'Ajoute une ligne sous le texte' },
        { keys: 'Ctrl + Flèche', description: 'Déplacer le curseur mot par mot', tip: 'Plus rapide que lettre par lettre' },
        { keys: 'Shift + Flèche', description: 'Sélectionner le texte', tip: 'Sélection précise caractère par caractère' },
        { keys: 'Ctrl + Shift + Flèche', description: 'Sélectionner mot par mot', tip: 'Sélection rapide par mots' },
        { keys: 'Home', description: 'Aller au début de la ligne', tip: 'Retour au début instantané' },
        { keys: 'End', description: 'Aller à la fin de la ligne', tip: 'Saut à la fin de ligne' },
        { keys: 'Ctrl + Home', description: 'Aller au début du document', tip: 'Retour au tout début' },
        { keys: 'Ctrl + End', description: 'Aller à la fin du document', tip: 'Saut à la toute fin' },
      ]
    },
    {
      id: 5,
      category: 'Capture & Accessibilité',
      icon: '📸',
      shortcuts: [
        { keys: 'Win + Shift + S', description: 'Outil de capture d\'écran', tip: 'Capturez une partie de l\'écran' },
        { keys: 'Impr écran', description: 'Capturer tout l\'écran', tip: 'Copie l\'écran entier' },
        { keys: 'Alt + Impr écran', description: 'Capturer la fenêtre active', tip: 'Seulement la fenêtre en cours' },
        { keys: 'Win + +', description: 'Ouvrir la loupe (zoom)', tip: 'Agrandit tout l\'écran' },
        { keys: 'Win + U', description: 'Ouvrir les options d\'accessibilité', tip: 'Pour personnes avec difficultés visuelles' },
        { keys: 'Win + Ctrl + Entrée', description: 'Activer/désactiver le narrateur', tip: 'L\'ordinateur lit le texte à voix haute' },
        { keys: 'Win + H', description: 'Dicter du texte (reconnaissance vocale)', tip: 'Parlez, l\'ordinateur écrit !' },
        { keys: 'Win + V', description: 'Historique du presse-papiers', tip: 'Voir tout ce que vous avez copié' },
      ]
    }
  ],
  en: [
    {
      id: 1,
      category: 'General',
      icon: '⚙️',
      shortcuts: [
        { keys: 'Ctrl + C', description: 'Copy selected text or file', tip: 'Very useful for duplicating text!' },
        { keys: 'Ctrl + V', description: 'Paste copied content', tip: 'Use after Ctrl + C' },
        { keys: 'Ctrl + X', description: 'Cut selected text or file', tip: 'Like copy, but removes the original' },
        { keys: 'Ctrl + Z', description: 'Undo last action', tip: 'Use this in case of error!' },
        { keys: 'Ctrl + Y', description: 'Redo undone action', tip: 'The opposite of Ctrl + Z' },
        { keys: 'Ctrl + A', description: 'Select all', tip: 'Selects all text at once' },
        { keys: 'Ctrl + S', description: 'Save document', tip: 'Save your work often!' },
        { keys: 'Ctrl + P', description: 'Print document', tip: 'Opens print window' },
        { keys: 'Alt + F4', description: 'Close active window', tip: 'Warning: closes the application!' },
        { keys: 'F2', description: 'Rename selected file', tip: 'Very fast for renaming' },
      ]
    },
    {
      id: 2,
      category: 'Windows Navigation',
      icon: '🪟',
      shortcuts: [
        { keys: 'Win', description: 'Open Start Menu', tip: 'The key with Windows logo' },
        { keys: 'Win + E', description: 'Open File Explorer', tip: 'Quick access to your documents' },
        { keys: 'Win + D', description: 'Show/hide Desktop', tip: 'Useful to see your icons' },
        { keys: 'Win + L', description: 'Lock computer', tip: 'Secure your PC when you leave' },
        { keys: 'Win + I', description: 'Open Settings', tip: 'Windows configuration' },
        { keys: 'Win + Tab', description: 'Open Task View', tip: 'See all open windows' },
        { keys: 'Alt + Tab', description: 'Switch between applications', tip: 'Change windows quickly' },
        { keys: 'Win + Arrow', description: 'Snap window (left/right/up/down)', tip: 'Organize your windows easily' },
        { keys: 'Win + M', description: 'Minimize all windows', tip: 'To see desktop quickly' },
        { keys: 'Win + X', description: 'Quick Windows menu', tip: 'Access to system tools' },
      ]
    },
    {
      id: 3,
      category: 'Web Browser',
      icon: '🌐',
      shortcuts: [
        { keys: 'Ctrl + T', description: 'Open new tab', tip: 'To browse multiple sites' },
        { keys: 'Ctrl + W', description: 'Close current tab', tip: 'Be careful not to close the wrong one!' },
        { keys: 'Ctrl + Tab', description: 'Go to next tab', tip: 'Navigate between your tabs' },
        { keys: 'Ctrl + Shift + T', description: 'Reopen closed tab', tip: 'If you closed by mistake' },
        { keys: 'Ctrl + L', description: 'Select address bar', tip: 'To type a new address' },
        { keys: 'Ctrl + D', description: 'Add to favorites', tip: 'Mark your favorite sites' },
        { keys: 'F5', description: 'Refresh page', tip: 'Reload the web page' },
        { keys: 'Ctrl + F', description: 'Search in page', tip: 'Find a word on the page' },
        { keys: 'Ctrl + +', description: 'Zoom in', tip: 'To see text better' },
        { keys: 'Ctrl + -', description: 'Zoom out', tip: 'To see more content' },
      ]
    },
    {
      id: 4,
      category: 'Text & Editing',
      icon: '📝',
      shortcuts: [
        { keys: 'Ctrl + B', description: 'Bold text', tip: 'Makes text thicker' },
        { keys: 'Ctrl + I', description: 'Italic text', tip: 'Slants the text' },
        { keys: 'Ctrl + U', description: 'Underline text', tip: 'Adds line under text' },
        { keys: 'Ctrl + Arrow', description: 'Move cursor word by word', tip: 'Faster than letter by letter' },
        { keys: 'Shift + Arrow', description: 'Select text', tip: 'Precise character-by-character selection' },
        { keys: 'Ctrl + Shift + Arrow', description: 'Select word by word', tip: 'Fast selection by words' },
        { keys: 'Home', description: 'Go to line start', tip: 'Instant return to beginning' },
        { keys: 'End', description: 'Go to line end', tip: 'Jump to line end' },
        { keys: 'Ctrl + Home', description: 'Go to document start', tip: 'Return to very beginning' },
        { keys: 'Ctrl + End', description: 'Go to document end', tip: 'Jump to very end' },
      ]
    },
    {
      id: 5,
      category: 'Capture & Accessibility',
      icon: '📸',
      shortcuts: [
        { keys: 'Win + Shift + S', description: 'Screenshot tool', tip: 'Capture part of the screen' },
        { keys: 'Print Screen', description: 'Capture entire screen', tip: 'Copies the whole screen' },
        { keys: 'Alt + Print Screen', description: 'Capture active window', tip: 'Only current window' },
        { keys: 'Win + +', description: 'Open magnifier (zoom)', tip: 'Magnifies entire screen' },
        { keys: 'Win + U', description: 'Open accessibility options', tip: 'For people with visual difficulties' },
        { keys: 'Win + Ctrl + Enter', description: 'Enable/disable narrator', tip: 'Computer reads text aloud' },
        { keys: 'Win + H', description: 'Dictate text (speech recognition)', tip: 'Speak, computer writes!' },
        { keys: 'Win + V', description: 'Clipboard history', tip: 'See everything you copied' },
      ]
    }
  ]
};
