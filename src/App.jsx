import React, { useState } from 'react';
import { analyzeText } from './utils/analyzer';
import AnalysisResult from './components/AnalysisResult';
import './index.scss';

function App() {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleVerify = () => {
        if (!text.trim() || text.length < 50) {
            alert("Veuillez saisir au moins 50 caractères pour une analyse précise.");
            return;
        }
        setIsAnalyzing(true);

        setTimeout(() => {
            const analysis = analyzeText(text);
            setResult(analysis);
            setIsAnalyzing(false);

            // Scroll to results
            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth'
            });
        }, 1200);
    };

    const handleClear = () => {
        setText('');
        setResult(null);
    };

    return (
        <div className="app-container">
            <header>
                <h1>Le Vérificateur de Vérité</h1>
                <p>Détection linguistique de haute précision pour le milieu professionnel.</p>
            </header>

            <main className="main-input-area">
                <textarea
                    placeholder="Collez votre texte ici (articles, e-mails, dissertations)..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <div className="controls">
                    <span className="char-count">
                        {text.length} caractères | {text.split(/\s+/).filter(Boolean).length} mots
                    </span>
                    <div className="btn-group">
                        <button className="btn-secondary" onClick={handleClear}>Effacer</button>
                        <button
                            className="btn-primary"
                            onClick={handleVerify}
                            disabled={isAnalyzing}
                        >
                            {isAnalyzing ? 'Analyse intelligente...' : 'Vérifier la fiabilité'}
                        </button>
                    </div>
                </div>
            </main>

            {result && <AnalysisResult result={result} />}

            <footer style={{ marginTop: '4rem', padding: '2rem', textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
                &copy; 2026 Le Vérificateur de Vérité - Système de Signalement Linguistique Avancé
            </footer>
        </div>
    );
}

export default App;
