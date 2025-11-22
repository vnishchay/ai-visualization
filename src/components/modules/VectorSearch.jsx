import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Database, ArrowRight, FileText, CheckCircle } from 'lucide-react';
import { getDocumentVector, cosineSimilarity } from '../../lib/ai-simulation';
import { VectorArray } from '../ui/VectorArray';
import { cn } from '../../lib/utils';

const INITIAL_DOCS = [
    { id: 1, title: "Machine Learning Basics", content: "Machine learning is a subset of artificial intelligence." },
    { id: 2, title: "Neural Networks", content: "Neural networks are inspired by the human brain structure." },
    { id: 3, title: "Cooking Recipes", content: "To make a cake, you need flour, sugar, and eggs." },
    { id: 4, title: "History of Rome", content: "The Roman Empire was one of the largest empires in history." },
    { id: 5, title: "Deep Learning", content: "Deep learning uses multi-layered neural networks for AI." },
];

export default function VectorSearch() {
    const [query, setQuery] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [results, setResults] = useState(INITIAL_DOCS);

    // Pre-calculate doc vectors
    const docVectors = useMemo(() => {
        return INITIAL_DOCS.map(doc => ({
            ...doc,
            vector: getDocumentVector(doc.content)
        }));
    }, []);

    const queryVector = useMemo(() => {
        if (!query) return null;
        return getDocumentVector(query);
    }, [query]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!query) return;

        setIsSearching(true);

        // Simulate network delay and calculation time
        setTimeout(() => {
            const scoredDocs = docVectors.map(doc => ({
                ...doc,
                score: cosineSimilarity(queryVector, doc.vector)
            }));

            // Sort by score descending
            scoredDocs.sort((a, b) => b.score - a.score);

            setResults(scoredDocs);
            setIsSearching(false);
        }, 800);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-12">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold text-slate-900">Vector Search (RAG)</h1>
                <p className="text-slate-600 text-lg">
                    How do AI systems find relevant information? They don't just match keywords.
                    They compare the <span className="font-semibold text-indigo-600">meaning</span> (vector) of your query with the meaning of documents in a database.
                </p>
            </div>

            <div className="grid md:grid-cols-12 gap-8">
                {/* Left: Search Interface */}
                <div className="md:col-span-5 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <Search className="w-5 h-5 text-indigo-600" />
                            Query
                        </h3>
                        <form onSubmit={handleSearch} className="space-y-4">
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="e.g., 'How do computers learn?'"
                                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            />
                            <button
                                type="submit"
                                disabled={!query || isSearching}
                                className="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                            >
                                {isSearching ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Calculating Similarity...
                                    </>
                                ) : (
                                    <>
                                        <Search className="w-4 h-4" />
                                        Search Database
                                    </>
                                )}
                            </button>
                        </form>

                        {queryVector && (
                            <div className="mt-6 pt-6 border-t border-slate-100">
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Query Vector</div>
                                <VectorArray vector={queryVector} />
                            </div>
                        )}
                    </div>

                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 text-sm text-blue-800">
                        <h4 className="font-bold mb-2 flex items-center gap-2">
                            <Database className="w-4 h-4" />
                            How it works
                        </h4>
                        <p>
                            1. Your query is converted into a vector.<br />
                            2. The system calculates the <strong>Cosine Similarity</strong> (angle) between your query vector and every document vector.<br />
                            3. Documents with the highest similarity score are returned.
                        </p>
                    </div>
                </div>

                {/* Right: Results */}
                <div className="md:col-span-7 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-slate-900 flex items-center gap-2">
                            <Database className="w-5 h-5 text-indigo-600" />
                            Knowledge Base
                        </h3>
                        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                            {results.length} Documents
                        </span>
                    </div>

                    <div className="space-y-3">
                        <AnimatePresence mode="popLayout">
                            {results.map((doc, index) => (
                                <motion.div
                                    layout
                                    key={doc.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                    className={cn(
                                        "p-4 rounded-xl border transition-all relative overflow-hidden",
                                        doc.score !== undefined && index === 0
                                            ? "bg-emerald-50 border-emerald-200 ring-1 ring-emerald-500/20"
                                            : "bg-white border-slate-200 hover:border-indigo-200"
                                    )}
                                >
                                    <div className="flex justify-between items-start gap-4 relative z-10">
                                        <div className="flex-1">
                                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                                <FileText className="w-4 h-4 text-slate-400" />
                                                {doc.title}
                                            </h4>
                                            <p className="text-slate-600 text-sm mt-1">{doc.content}</p>
                                        </div>

                                        {doc.score !== undefined && (
                                            <div className="flex flex-col items-end">
                                                <div className={cn(
                                                    "text-lg font-bold font-mono",
                                                    doc.score > 0.8 ? "text-emerald-600" :
                                                        doc.score > 0.5 ? "text-indigo-600" : "text-slate-400"
                                                )}>
                                                    {(doc.score * 100).toFixed(1)}%
                                                </div>
                                                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Match</div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Visual bar for score */}
                                    {doc.score !== undefined && (
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${Math.max(0, doc.score * 100)}%` }}
                                            className={cn(
                                                "absolute bottom-0 left-0 h-1",
                                                doc.score > 0.8 ? "bg-emerald-500" :
                                                    doc.score > 0.5 ? "bg-indigo-500" : "bg-slate-300"
                                            )}
                                        />
                                    )}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}
