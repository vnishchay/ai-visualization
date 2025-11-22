import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Database, Hash, Layers } from 'lucide-react';
import { tokenize, getEmbedding, getFeatureExplanation } from '../../lib/ai-simulation';
import { VectorArray } from '../ui/VectorArray';
import { cn } from '../../lib/utils';

export default function TextToVector() {
    const [input, setInput] = useState("Artificial Intelligence is amazing");
    const [tokens, setTokens] = useState([]);
    const [selectedToken, setSelectedToken] = useState(null);

    useEffect(() => {
        const newTokens = tokenize(input);
        setTokens(newTokens);
        if (newTokens.length > 0 && !selectedToken) {
            setSelectedToken(newTokens[0]);
        } else if (newTokens.length > 0 && selectedToken) {
            // Keep selection if possible, or select first
            const exists = newTokens.find(t => t.id === selectedToken.id);
            if (!exists) setSelectedToken(newTokens[0]);
        }
    }, [input]);

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold text-slate-900">Text to Vector Transformation</h1>
                <p className="text-slate-600 text-lg">
                    Computers can't understand words directly. They need to convert text into numbers.
                    This process happens in two main steps: <span className="font-semibold text-indigo-600">Tokenization</span> and <span className="font-semibold text-indigo-600">Embedding</span>.
                </p>
            </div>

            {/* Step 1: Input */}
            <div className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                    Enter a sentence to analyze:
                </label>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="w-full text-xl p-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="Type something here..."
                />
            </div>

            {/* Step 2: Tokenization */}
            <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-indigo-600 font-semibold">
                        <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">1</div>
                        <h2>Tokenization</h2>
                    </div>
                    <p className="text-slate-600 text-sm">
                        The sentence is broken down into smaller units called "tokens". Each token is assigned a unique ID from the model's vocabulary.
                    </p>

                    <div className="flex flex-wrap gap-2 p-4 bg-slate-50 rounded-xl border border-slate-200 min-h-[100px]">
                        <AnimatePresence>
                            {tokens.map((token) => (
                                <motion.button
                                    key={`${token.id}-${token.index}`}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    onClick={() => setSelectedToken(token)}
                                    className={cn(
                                        "px-3 py-2 rounded-lg border transition-all flex flex-col items-center min-w-[80px]",
                                        selectedToken?.index === token.index
                                            ? "bg-indigo-600 border-indigo-600 text-white shadow-md ring-2 ring-indigo-200"
                                            : "bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"
                                    )}
                                >
                                    <span className="font-medium text-lg">{token.text}</span>
                                    <span className={cn(
                                        "text-xs font-mono mt-1",
                                        selectedToken?.index === token.index ? "text-indigo-200" : "text-slate-400"
                                    )}>
                                        ID: {token.id}
                                    </span>
                                </motion.button>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Step 3: Embedding */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-purple-600 font-semibold">
                        <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">2</div>
                        <h2>Embedding Lookup</h2>
                    </div>
                    <p className="text-slate-600 text-sm">
                        The ID is used to look up a "vector" in a massive table. This vector represents the meaning of the word in a multi-dimensional space.
                    </p>

                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm h-full relative overflow-hidden">
                        {selectedToken ? (
                            <div className="space-y-6 relative z-10">
                                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                    <div>
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Selected Token</span>
                                        <h3 className="text-2xl font-bold text-slate-900">{selectedToken.text}</h3>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Vocabulary ID</span>
                                        <div className="font-mono text-xl text-slate-600">#{selectedToken.id}</div>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-slate-700">Vector Representation (8 dimensions)</span>
                                        <span className="text-xs text-slate-400">Values between -1 and 1</span>
                                    </div>
                                    <VectorArray
                                        vector={getEmbedding(selectedToken.id)}
                                        labels={Array.from({ length: 8 }, (_, i) => getFeatureExplanation(i))}
                                        showLabels={true}
                                    />
                                </div>

                                <div className="bg-blue-50 rounded-lg p-4 text-sm text-blue-800">
                                    <p>
                                        <strong>What do these numbers mean?</strong><br />
                                        Each number represents a "feature" or characteristic of the word learned by reading billions of sentences. For example, one dimension might capture "gender", another "plurality", etc.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400">
                                <Layers className="w-12 h-12 mb-2 opacity-20" />
                                <p>Select a token to see its embedding</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
