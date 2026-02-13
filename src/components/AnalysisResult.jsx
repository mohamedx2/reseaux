import React, { useState } from 'react';

const AnalysisResult = ({ result }) => {
    const { breakdown, probability, segments } = result;
    const [copied, setCopied] = useState(false);

    const getProbabilityColor = (p) => {
        if (p > 70) return '#ff4d4d';
        if (p > 40) return '#ffcc00';
        return '#4CAF50';
    };

    const copyToClipboard = () => {
        const report = `RAPPORT DE VÉRACITÉ\nProbabilité IA: ${probability}%\nStructure: ${breakdown.structure}%\nVariabilité: ${breakdown.variability}%`;
        navigator.clipboard.writeText(report);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="main-input-area" style={{ marginTop: '3rem', opacity: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem' }}>Analyse de Crédibilité</h2>
                <button className="btn-secondary" onClick={copyToClipboard} style={{ fontSize: '0.8rem' }}>
                    {copied ? 'Copié !' : 'Copier le Rapport'}
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
                <div style={{ textAlign: 'center', padding: '2rem', background: 'rgba(0,0,0,0.2)', borderRadius: '16px' }}>
                    <p style={{ color: 'var(--text-dim)', fontWeight: '500' }}>Confiance Linguistique</p>
                    <div style={{ fontSize: '4.5rem', fontWeight: '900', color: getProbabilityColor(probability) }}>
                        {probability}%
                    </div>
                    <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Impact IA détecté</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {Object.entries(breakdown).map(([key, value]) => (
                        <div key={key}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem', color: 'var(--text-dim)' }}>
                                <span style={{ textTransform: 'capitalize' }}>ID: {key}</span>
                                <span>{value}%</span>
                            </div>
                            <div style={{ width: '100%', background: 'rgba(255,255,255,0.05)', height: '4px', borderRadius: '2px' }}>
                                <div
                                    style={{
                                        width: `${value}%`,
                                        background: 'var(--accent-color)',
                                        height: '100%',
                                        borderRadius: '2px',
                                        transition: 'width 1.5s cubic-bezier(0.22, 1, 0.36, 1)'
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {segments.length > 0 && (
                <div style={{ marginTop: '3rem' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-dim)' }}>Segments Anomaliques</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {segments.map((s, i) => (
                            <div
                                key={i}
                                className={s.severity === 'high' ? 'highlight-high' : 'highlight-med'}
                                style={{ padding: '1.2rem', borderRadius: '12px' }}
                            >
                                <p style={{ fontSize: '1.05rem', color: '#fff' }}>"{s.text}"</p>
                                <p style={{ fontSize: '0.8rem', marginTop: '0.6rem', color: 'var(--text-dim)' }}>
                                    Signaux: {s.reason}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AnalysisResult;
