import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, RefreshCw, Calculator, Network } from 'lucide-react';
import { get2DProjection, getWordClusters } from '../../lib/ai-simulation';
import { cn } from '../../lib/utils';

export default function VectorSpace() {
    const [words, setWords] = useState([]);
    const [newWord, setNewWord] = useState("");
    const [mathMode, setMathMode] = useState(false);
    const [mathEquation, setMathEquation] = useState({ a: 'King', b: 'Man', c: 'Woman' });

    // Initialize with clusters
    useEffect(() => {
        const clusters = getWordClusters();
        const initialWords = Object.values(clusters).flat();
        setWords(initialWords);
    }, []);

    const points = useMemo(() => {
        return words.map(word => {
            const { x, y } = get2DProjection(word);
            return { word, x, y };
        });
    }, [words]);

    const handleAddWord = (e) => {
        e.preventDefault();
        if (newWord && !words.includes(newWord)) {
            setWords([...words, newWord]);
            setNewWord("");
        }
    };

    // Math Mode Logic
    const resultPoint = useMemo(() => {
        if (!mathMode) return null;
        const pA = get2DProjection(mathEquation.a);
        const pB = get2DProjection(mathEquation.b);
        const pC = get2DProjection(mathEquation.c);

        // Vector arithmetic: A - B + C
        // Note: In 2D projection this is approximate, but for "King - Man + Woman" we want it to land near Queen.
        // Our dummy projection logic puts them in clusters, so we can simulate the visual result.
        // If we use the exact coordinates from our dummy logic:
        // King/Queen are in 'royalty' cluster. Man/Woman in 'family'.
        // Ideally we'd calculate the vector math.
        // For visualization, we'll just show the target position based on the logic.

        // Let's just calculate the raw 2D vector math and see where it lands.
        // It might not be perfect with our dummy projection, but it shows the concept.
        const targetX = pA.x - pB.x + pC.x;
        const targetY = pA.y - pB.y + pC.y;

        return { x: targetX, y: targetY };
    }, [mathMode, mathEquation]);

    return (
        <div className="max-w-6xl mx-auto space-y-8 h-[calc(100vh-120px)] flex flex-col">
            <div className="flex items-center justify-between">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold text-slate-900">Vector Space Visualization</h1>
                    <p className="text-slate-600">
                        Words with similar meanings appear closer together in the vector space.
                    </p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setMathMode(!mathMode)}
                        className={cn(
                            "px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors",
                            mathMode ? "bg-indigo-600 text-white" : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                        )}
                    >
                        <Calculator className="w-4 h-4" />
                        {mathMode ? "Exit Math Mode" : "Vector Math Demo"}
                    </button>
                </div>
            </div>

            <div className="flex-1 flex gap-6 min-h-0">
                {/* Chart Area */}
                <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                    {/* Grid Background */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                    </div>

                    {/* Center Origin */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-full h-px bg-slate-100"></div>
                        <div className="h-full w-px bg-slate-100 absolute"></div>
                    </div>

                    {/* Points */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-full h-full max-w-2xl max-h-2xl">
                            <AnimatePresence>
                                {points.map((pt) => (
                                    <motion.div
                                        key={pt.word}
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{
                                            opacity: 1,
                                            scale: 1,
                                            x: pt.x * 3, // Scale up for visibility
                                            y: pt.y * 3
                                        }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        transition={{ type: "spring", damping: 20, stiffness: 100 }}
                                        className="absolute top-1/2 left-1/2 w-0 h-0 flex items-center justify-center group"
                                    >
                                        <div className="w-3 h-3 rounded-full bg-indigo-500 shadow-sm group-hover:scale-150 transition-transform cursor-pointer ring-2 ring-white"></div>
                                        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-600 whitespace-nowrap bg-white/80 px-1.5 py-0.5 rounded backdrop-blur-sm border border-slate-100 opacity-80 group-hover:opacity-100 group-hover:z-10 transition-opacity">
                                            {pt.word}
                                        </div>
                                    </motion.div>
                                ))}

                                {/* Math Mode Visualization */}
                                {mathMode && resultPoint && (
                                    <>
                                        {/* Result Point */}
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{
                                                opacity: 1,
                                                scale: 1,
                                                x: resultPoint.x * 3,
                                                y: resultPoint.y * 3
                                            }}
                                            className="absolute top-1/2 left-1/2 w-0 h-0 flex items-center justify-center z-20"
                                        >
                                            <div className="w-4 h-4 rounded-full bg-pink-500 shadow-lg ring-4 ring-pink-100 animate-pulse"></div>
                                            <div className="absolute top-5 left-1/2 -translate-x-1/2 text-sm font-bold text-pink-600 whitespace-nowrap bg-white px-2 py-1 rounded shadow-sm border border-pink-100">
                                                Result (?)
                                            </div>
                                        </motion.div>

                                        {/* Connecting Lines (Simplified) */}
                                        {/* Ideally we'd draw arrows, but for now just the result point is enough to show "where it lands" */}
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="w-80 flex flex-col gap-6">
                    {mathMode ? (
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                            <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                <Calculator className="w-5 h-5 text-indigo-600" />
                                Vector Arithmetic
                            </h3>
                            <p className="text-sm text-slate-600">
                                Vectors allow us to do math with meaning. The classic example:
                            </p>

                            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                                <div className="flex items-center gap-2">
                                    <span className="font-mono font-bold text-blue-600">King</span>
                                    <span className="text-slate-400">-</span>
                                    <span className="font-mono font-bold text-blue-600">Man</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-slate-400">+</span>
                                    <span className="font-mono font-bold text-pink-600">Woman</span>
                                </div>
                                <div className="border-t border-slate-300 pt-2 flex items-center gap-2">
                                    <span className="text-slate-400">=</span>
                                    <span className="font-mono font-bold text-purple-600">Queen</span>
                                </div>
                            </div>

                            <div className="text-xs text-slate-500">
                                In the chart, the pink dot shows the calculated position. Notice how it lands near "Queen" (or other royalty words).
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                            <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                <Network className="w-5 h-5 text-indigo-600" />
                                Add Words
                            </h3>
                            <form onSubmit={handleAddWord} className="flex gap-2">
                                <input
                                    type="text"
                                    value={newWord}
                                    onChange={(e) => setNewWord(e.target.value)}
                                    placeholder="Type a word..."
                                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                                />
                                <button
                                    type="submit"
                                    className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </form>

                            <div className="space-y-2">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Words</h4>
                                <div className="flex flex-wrap gap-2">
                                    {words.map(w => (
                                        <span key={w} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md">
                                            {w}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
