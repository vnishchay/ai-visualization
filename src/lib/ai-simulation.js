// Deterministic simulation of AI concepts

// Simple hash function to generate consistent "random" numbers for a string
const stringHash = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
};

// Simulate tokenization (splitting by space/punctuation for simplicity, but showing "subwords" logic)
export const tokenize = (text) => {
    if (!text) return [];
    // Simple split by space, but we could make it look like BPE by splitting some common words
    // For educational purposes, word-level is often clearer, but we can show IDs.
    return text.trim().split(/\s+/).map((word, index) => ({
        id: stringHash(word) % 10000, // Simulate a vocab size of 10000
        text: word,
        index: index
    }));
};

// Simulate getting an embedding vector (dimension 8 for visualization)
export const getEmbedding = (tokenId, dimension = 8) => {
    const vector = [];
    // Use the tokenId to seed the vector generation so it's consistent
    let seed = tokenId;
    for (let i = 0; i < dimension; i++) {
        // Linear Congruential Generator for pseudo-random numbers based on seed
        seed = (seed * 9301 + 49297) % 233280;
        const val = (seed / 233280.0) * 2 - 1; // Range -1 to 1
        vector.push(parseFloat(val.toFixed(3)));
    }
    return vector;
};

// Explainable features (simplification)
export const getFeatureExplanation = (index) => {
    const features = [
        "Gender (Masculine <-> Feminine)",
        "Plurality (Singular <-> Plural)",
        "Abstractness (Concrete <-> Abstract)",
        "Sentiment (Negative <-> Positive)",
        "Tense (Past <-> Future)",
        "Formalism (Casual <-> Formal)",
        "Intensity (Weak <-> Strong)",
        "Domain (General <-> Technical)"
    ];
    return features[index] || `Feature ${index + 1}`;
};

// Simulate 2D projection (PCA/t-SNE) for visualization
// We'll pre-define some interesting clusters for educational purposes
const WORD_CLUSTERS = {
    royalty: ['king', 'queen', 'prince', 'princess', 'monarch'],
    family: ['man', 'woman', 'father', 'mother', 'boy', 'girl'],
    tech: ['computer', 'keyboard', 'screen', 'code', 'data', 'ai'],
    food: ['apple', 'banana', 'cherry', 'bread', 'cheese']
};

export const get2DProjection = (word) => {
    const lower = word.toLowerCase();
    let x = 0, y = 0;

    // Check if word belongs to a cluster
    let found = false;
    Object.entries(WORD_CLUSTERS).forEach(([key, words], clusterIdx) => {
        if (words.includes(lower)) {
            // Position clusters in different quadrants/areas
            const angle = (clusterIdx / Object.keys(WORD_CLUSTERS).length) * Math.PI * 2;
            const radius = 30 + (stringHash(lower) % 20); // Spread within cluster

            x = Math.cos(angle) * radius + (stringHash(lower) % 10 - 5);
            y = Math.sin(angle) * radius + (stringHash(lower) % 10 - 5);
            found = true;
        }
    });

    if (!found) {
        // Random position for other words
        const h = stringHash(lower);
        x = (h % 160) - 80;
        y = ((h >> 8) % 160) - 80;
    }

    return { x, y };
};

export const getWordClusters = () => WORD_CLUSTERS;

// Calculate Cosine Similarity between two vectors
export const cosineSimilarity = (vecA, vecB) => {
    if (!vecA || !vecB || vecA.length !== vecB.length) return 0;

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
    }

    if (normA === 0 || normB === 0) return 0;

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

// Generate a document vector (average of word vectors for simplicity)
export const getDocumentVector = (text) => {
    const tokens = tokenize(text);
    if (tokens.length === 0) return Array(8).fill(0);

    const sumVector = Array(8).fill(0);
    tokens.forEach(token => {
        const vec = getEmbedding(token.id);
        for (let i = 0; i < 8; i++) sumVector[i] += vec[i];
    });

    // Normalize
    return sumVector.map(val => val / tokens.length);
};
