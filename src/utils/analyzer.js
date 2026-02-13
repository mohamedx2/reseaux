/**
 * Core analysis logic for Le Vérificateur de Vérité.
 */

export const analyzeText = (text) => {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = text.split(/\s+/).filter(w => w.trim().length > 0);

    if (sentences.length === 0) return null;

    // 1. Sentence Structure Consistency
    const sentenceLengths = sentences.map(s => s.trim().split(/\s+/).length);
    const avgLength = sentenceLengths.reduce((a, b) => a + b, 0) / sentenceLengths.length;
    const variance = sentenceLengths.reduce((a, b) => a + Math.pow(b - avgLength, 2), 0) / sentenceLengths.length;
    // Lower variance means more uniform structure (typical of AI)
    const structureScore = Math.max(0, 100 - (variance * 2));

    // 2. Vocabulary Genericness
    const aiConnectors = [
        "moreover", "furthermore", "in conclusion", "it is important to note",
        "on the other hand", "to summarize", "consequently", "specifically",
        "additionally", "nevertheless", "in light of", "essential to consider",
        "it's important to note", "first and foremost", "at the same time",
        "in addition to", "as a result", "taking into account"
    ];

    let connectorMatches = 0;
    const lowerText = text.toLowerCase();
    aiConnectors.forEach(phrase => {
        // Count occurrences of the phrase
        const regex = new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
        const matches = lowerText.match(regex);
        if (matches) connectorMatches += matches.length;
    });

    const genericnessScore = Math.min(100, (connectorMatches / words.length) * 2000);

    // 3. Structural Predictability
    // Check for repeated openers
    const openers = sentences.map(s => s.trim().split(/\s+/)[0]?.toLowerCase());
    const openerCounts = {};
    openers.forEach(o => {
        if (o) openerCounts[o] = (openerCounts[o] || 0) + 1;
    });
    const repeatedOpeners = Object.values(openerCounts).filter(c => c > 1).length;
    const predictabilityScore = Math.min(100, (repeatedOpeners / sentences.length) * 200);

    // 4. Emotional / Human Variability
    // Human text tends to be chaotic, using more unique words and varied punctuation
    const uniqueWords = new Set(words.map(w => w.toLowerCase())).size;
    const variabilityScore = (uniqueWords / words.length) * 100;

    // Suspicious Segments detection
    const suspiciousSegments = [];
    sentences.forEach(s => {
        let triggered = [];
        const lowerS = s.toLowerCase();
        aiConnectors.forEach(c => {
            if (lowerS.includes(c)) triggered.push(`Terme suspect: "${c}"`);
        });

        if (triggered.length > 0) {
            suspiciousSegments.push({
                text: s.trim(),
                reason: triggered.join(", "),
                severity: triggered.length > 1 ? 'high' : 'medium'
            });
        }
    });

    // Calculate Global probability - weight it more towards connectors and structure
    const aiProbability = (structureScore * 0.2) + (genericnessScore * 0.5) + (predictabilityScore * 0.3);

    return {
        breakdown: {
            structure: Math.round(structureScore),
            genericness: Math.round(genericnessScore),
            predictability: Math.round(predictabilityScore),
            variability: Math.round(variabilityScore)
        },
        probability: Math.round(Math.min(99, aiProbability)),
        segments: suspiciousSegments
    };
};
